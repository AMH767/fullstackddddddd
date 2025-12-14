import { MapPin, Phone, Instagram, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-clay-900 text-white py-12 relative z-10">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
        {/* About */}
        <div>
          <h3 className="text-xl font-serif text-clay-200 mb-6">DAK Ceramic Studio</h3>
          <p className="text-clay-400 mb-4 leading-relaxed">
            Гончарная студия, где каждый может открыть для себя искусство керамики и создать уникальные изделия своими руками.
          </p>
        </div>

        {/* Contacts */}
        <div>
          <h3 className="text-xl font-serif text-clay-200 mb-6">Контакты</h3>
          <div className="space-y-4">
            <p className="flex items-start gap-3 text-clay-400">
              <MapPin className="w-5 h-5 mt-1 shrink-0" />
              <span>бульвар Космонавтов, 13, Красногорск, Московская область</span>
            </p>
            <p className="flex items-center gap-3 text-clay-400">
              <Phone className="w-5 h-5 shrink-0" />
              <span>+7 (925) 919-47-99</span>
            </p>
          </div>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-xl font-serif text-clay-200 mb-6">Мы в соцсетях</h3>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/dakceramic" target="_blank" rel="noopener noreferrer" className="bg-clay-600 hover:bg-clay-500 p-3 rounded-full transition-all text-white hover:-translate-y-1">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://t.me/dakceramic" target="_blank" rel="noopener noreferrer" className="bg-clay-600 hover:bg-clay-500 p-3 rounded-full transition-all text-white hover:-translate-y-1">
              <Send className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 mt-12 pt-8 border-t border-clay-800 text-center text-clay-400 text-sm">
        <p>&copy; {new Date().getFullYear()} DAK Ceramic Studio. Все права защищены.</p>
      </div>
    </footer>
  );
}