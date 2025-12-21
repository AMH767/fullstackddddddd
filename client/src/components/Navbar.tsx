import { Link, useLocation } from "wouter";
import { Menu, X, Compass } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    if (location !== "/") {
      // If not on home, just navigate to home with hash
      window.location.href = `/${id}`;
      return;
    }
    
    const element = document.querySelector(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/98 shadow-md py-2" : "bg-white/95 py-4"} backdrop-blur-md border-b border-gray-100`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 text-clay-500 font-serif font-bold text-2xl hover:text-clay-700 hover:scale-105 transition-all">
          <Compass className="w-6 h-6" />
          <span>DAK Ceramic</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 mr-12">
          <li>
            <button onClick={() => scrollToSection("#about")} className="text-clay-800 font-medium hover:text-clay-500 transition-colors relative group">
              О студии
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-clay-500 transition-all group-hover:w-full"></span>
            </button>
          </li>
          <li>
            <button onClick={() => scrollToSection("#classes")} className="text-clay-800 font-medium hover:text-clay-500 transition-colors relative group">
              Мастер-классы
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-clay-500 transition-all group-hover:w-full"></span>
            </button>
          </li>
           <li>
            <Link href="/gallery" className={`text-clay-800 font-medium hover:text-clay-500 transition-colors relative group ${location === "/gallery" ? "text-clay-600" : ""}`}>
              Галерея
              <span className={`absolute bottom-0 left-0 h-0.5 bg-clay-500 transition-all ${location === "/gallery" ? "w-full" : "w-0 group-hover:w-full"}`}></span>
            </Link>
          </li>
          <li>
            <Link href="/shop" className={`text-clay-800 font-medium hover:text-clay-500 transition-colors relative group ${location === "/shop" ? "text-clay-600" : ""}`}>
              Лавка
              <span className={`absolute bottom-0 left-0 h-0.5 bg-clay-500 transition-all ${location === "/shop" ? "w-full" : "w-0 group-hover:w-full"}`}></span>
            </Link>
          </li>
          <li>
            <button onClick={() => scrollToSection("#contact")} className="text-clay-800 font-medium hover:text-clay-500 transition-colors relative group">
              Контакты
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-clay-500 transition-all group-hover:w-full"></span>
            </button>
          </li>
        </ul>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-clay-800 hover:text-clay-500 transition-colors p-2">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Menu */}
        <div className={`fixed top-[70px] left-0 w-full h-[calc(100vh-70px)] bg-white/98 backdrop-blur-md flex flex-col items-center justify-start pt-12 gap-8 transition-transform duration-300 md:hidden ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <button onClick={() => scrollToSection("#about")} className="text-xl font-medium text-clay-800 hover:text-clay-500">О студии</button>
          <button onClick={() => scrollToSection("#classes")} className="text-xl font-medium text-clay-800 hover:text-clay-500">Мастер-классы</button>
          <Link href="/gallery" onClick={() => setIsOpen(false)} className="text-xl font-medium text-clay-800 hover:text-clay-500">Галерея</Link>
          <Link href="/shop" onClick={() => setIsOpen(false)} className="text-xl font-medium text-clay-800 hover:text-clay-500">Лавка</Link>
          <button onClick={() => scrollToSection("#contact")} className="text-xl font-medium text-clay-800 hover:text-clay-500">Контакты</button>
        </div>
      </div>
    </nav>
  );
}