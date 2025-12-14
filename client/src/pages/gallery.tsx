import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useImageModal } from "@/components/ImageModal";
import { useEffect } from "react";

// Using real images from the user's site + placeholders for variety
const galleryImages = [
  { src: "https://raw.githubusercontent.com/AMH767/dataim/refs/heads/main/ph/rychnaya_lepka.jpg", title: "Ручная лепка", category: "Мастер-классы" },
  { src: "https://raw.githubusercontent.com/AMH767/dataim/refs/heads/main/ph/goncharnih_kryg.jpg", title: "Гончарный круг", category: "Процесс" },
  { src: "https://raw.githubusercontent.com/AMH767/api-data/refs/heads/main/kyrs_foto/art.jpg", title: "Арт-керамика", category: "Искусство" },
  { src: "https://raw.githubusercontent.com/AMH767/api-data/refs/heads/main/kyrs_foto/vino.jpg", title: "Винная пятница", category: "Мероприятия" },
  { src: "https://raw.githubusercontent.com/AMH767/dataim/refs/heads/main/ph/detskih_master_klass.jpg", title: "Детское творчество", category: "Дети" },
  { src: "https://raw.githubusercontent.com/AMH767/dataim/refs/heads/main/ph/Svidanie.jpg", title: "Романтика", category: "Пары" },
  { src: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=1000&auto=format&fit=crop", title: "Вазы", category: "Изделия" },
  { src: "https://images.unsplash.com/photo-1565193566173-092e75df4143?q=80&w=1000&auto=format&fit=crop", title: "Текстуры", category: "Детали" },
  { src: "https://images.unsplash.com/photo-1578749556924-4b4fe9fea0eb?q=80&w=1000&auto=format&fit=crop", title: "Глазурь", category: "Процесс" },
];

export default function Gallery() {
  const { openModal } = useImageModal();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-clay-100">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-clay-800 mb-4 animate-in slide-in-from-bottom-4">Галерея работ</h1>
            <p className="text-lg text-clay-600 max-w-2xl mx-auto animate-in slide-in-from-bottom-4 delay-100">
              Вдохновение, воплощенное в глине. Примеры работ наших учеников и мастеров.
            </p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {galleryImages.map((img, idx) => (
              <div 
                key={idx} 
                className="break-inside-avoid relative group rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-zoom-in animate-in fade-in slide-in-from-bottom-8 fill-mode-backwards"
                style={{ animationDelay: `${idx * 100}ms` }}
                onClick={() => openModal(img.src)}
              >
                <img 
                  src={img.src} 
                  alt={img.title} 
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-clay-200 text-sm font-medium uppercase tracking-wider">{img.category}</span>
                  <h3 className="text-white text-xl font-serif font-bold">{img.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}