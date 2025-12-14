import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useImageModal } from "@/components/ImageModal";
import { useState } from "react";
import { BookOpen, Book, Award, Heart, Send, MapPin, Phone } from "lucide-react";

export default function Home() {
  const { openModal } = useImageModal();
  const [activeTab, setActiveTab] = useState<'masterclass' | 'course'>('masterclass');

  // Form submission handler (mock)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Спасибо за заявку! Мы свяжемся с вами в ближайшее время.");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="hero-content mx-auto">
            <h1 className="animate-in slide-in-from-bottom-8 duration-1000">DAK Ceramic</h1>
            <p className="animate-in slide-in-from-bottom-8 duration-1000 delay-300">
              Здесь глина обретает форму, а душа — воплощение.<br />
              Создавайте уникальные керамические изделия в нашей уютной мастерской.
            </p>
            <div className="hero-buttons animate-in slide-in-from-bottom-8 duration-1000 delay-500">
              <a href="#classes" className="btn btn-primary mr-4 mb-4 md:mb-0">
                Записаться на занятие <span className="ml-2">→</span>
              </a>
              <a href="#about" className="btn btn-secondary">
                <span className="mr-2">ⓘ</span> О студии
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section bg-white">
        <div className="container mx-auto px-6">
          <h2 className="section-title">О нашей студии</h2>
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="w-full lg:w-1/2">
              <div 
                className="bg-clay-200 rounded-xl overflow-hidden shadow-xl h-[300px] lg:h-[500px] cursor-zoom-in"
                onClick={() => openModal('https://raw.githubusercontent.com/AMH767/dataim/refs/heads/main/ph/logo.jpg')}
              >
                <img 
                  src="https://raw.githubusercontent.com/AMH767/dataim/refs/heads/main/ph/logo.jpg" 
                  alt="About Studio" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <div className="max-w-lg mx-auto lg:mx-0">
                <h3 className="text-2xl font-bold text-clay-700 mb-4 font-serif">DAK Ceramic — это пространство творчества</h3>
                <p className="text-lg text-gray-700 mb-6">
                  Мы верим, что работа с глиной — это медитативный процесс, который позволяет соединиться с природными материалами и создать что-то по-настоящему уникальное.
                </p>
                <p className="text-lg text-gray-700 mb-8">
                  Наша философия основана на уважении к традиционным техникам и постоянном поиске новых форм выражения. Мы стремимся создать атмосферу, в которой творчество становится естественным продолжением личности.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-clay-100 p-4 rounded-lg">
                    <Heart className="text-clay-600 w-8 h-8 mb-2" />
                    <h4 className="font-bold text-clay-800">Можно с животными</h4>
                    <p className="text-sm text-gray-600">Мы считаем, что четвероногий друг мощный источник вдохновения</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Classes Section */}
      <section id="classes" className="section bg-white">
        <div className="container mx-auto px-6">
          <div className="flex justify-center items-center gap-4 mb-12 flex-wrap">
            <button 
              onClick={() => setActiveTab('masterclass')}
              className={`btn ${activeTab === 'masterclass' ? 'bg-clay-600 text-white' : 'bg-white text-clay-700 border border-clay-300'}`}
            >
              <BookOpen className="mr-2 w-5 h-5" /> Мастер-классы
            </button>
            <button 
              onClick={() => setActiveTab('course')}
              className={`btn ${activeTab === 'course' ? 'bg-clay-600 text-white' : 'bg-white text-clay-700 border border-clay-300'}`}
            >
              <Book className="mr-2 w-5 h-5" /> Курсы
            </button>
          </div>

          {activeTab === 'masterclass' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <ClassCard 
                title="Мастер-класс по ручной лепке"
                image="https://raw.githubusercontent.com/AMH767/dataim/refs/heads/main/ph/rychnaya_lepka.jpg"
                description="Погружение в мир тактильных ощущений. Создайте посуду или декор и распишите пигментом!"
                prices={["1 час: 1700 ₽", "1.5 часа: 2300 ₽", "2 часа: 2950 ₽"]}
                openModal={openModal}
              />
              <ClassCard 
                title="Мастер-класс за гончарным кругом"
                image="https://raw.githubusercontent.com/AMH767/dataim/refs/heads/main/ph/goncharnih_kryg.jpg"
                description="Медитативный процесс создания керамики. Создайте чашку, миску или вазу и распишите!"
                prices={["1 час: 1800 ₽", "1.5 часа: 2500 ₽", "2 часа: 3100 ₽"]}
                openModal={openModal}
              />
              <ClassCard 
                title="Семейные мастер-классы"
                image="https://raw.githubusercontent.com/AMH767/dataim/refs/heads/main/ph/Semehnih_master_klass.jpg"
                description="Создавайте воспоминания вместе! Гончарный круг и лепка объединят поколения."
                prices={["2 чел (1.5ч): 4300 ₽", "3 чел (1.5ч): 6500 ₽", "4 чел (1.5ч): 8700 ₽"]}
                openModal={openModal}
              />
              <ClassCard 
                title="Подарочные сертификаты"
                image="https://raw.githubusercontent.com/AMH767/dataim/refs/heads/main/ph/podarochnih_sertifikate.jpg"
                description="Подарок, который создается руками. Выберите между гончарным кругом и ручной лепкой."
                prices={["Допустимая сумма от 1700 ₽"]}
                openModal={openModal}
              />
              <ClassCard 
                title="Абонементы"
                image="https://raw.githubusercontent.com/AMH767/dataim/refs/heads/main/ph/Aboniment.jpg"
                description="Системное погружение в керамику с выгодой и гибкостью графика."
                prices={["Детский (5ч): 6200 ₽", "Взрослый (6ч): 7700 ₽", "Взрослый (12ч): 15500 ₽"]}
                openModal={openModal}
              />
              <ClassCard 
                title="Детский мастер-класс"
                image="https://raw.githubusercontent.com/AMH767/dataim/refs/heads/main/ph/detskih_master_klass.jpg"
                description="Глина оживает в детских руках! Развиваем моторику, креативность и художественный вкус."
                prices={["1 час: 1500 ₽", "1.5 часа: 1750 ₽"]}
                openModal={openModal}
              />
              <div className="md:col-span-2 lg:col-span-3">
                 <ClassCard 
                  title="Свидание в мастерской"
                  image="https://raw.githubusercontent.com/AMH767/dataim/refs/heads/main/ph/Svidanie.jpg"
                  description="Создайте первый совместный шедевр из глины - идеальный символ ваших отношений."
                  prices={["2 часа + вино и сладости: 7500 ₽"]}
                  openModal={openModal}
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <CourseCard 
                title="Курс по ручной лепке"
                image="https://raw.githubusercontent.com/AMH767/api-data/refs/heads/main/kyrs_foto/rychno_lepka.jpg"
                program={["Занятие первое: Техника пласт", "Занятие второе: Техника комка", "Занятие третье: Техника жгута"]}
                duration="1,5 часа"
                price="8500 руб."
                openModal={openModal}
              />
               <CourseCard 
                title="Гончарный курс базовый уровень"
                image="https://raw.githubusercontent.com/AMH767/api-data/refs/heads/main/kyrs_foto/baz_yroven.jpg"
                program={["1 занятие: Подготовка глины, центровка", "2 занятие: Закрепление навыка", "3 занятие: Закрытые формы"]}
                duration="1,5 часа"
                price="11000 руб."
                openModal={openModal}
              />
               <CourseCard 
                title="Арт объект"
                image="https://raw.githubusercontent.com/AMH767/api-data/refs/heads/main/kyrs_foto/art.jpg"
                description="Создайте арт-объект, а не просто вазу. Освойте технику «жгут» и слепите своими руками уникальный акцент для интерьера."
                duration="2,5 часа"
                price="5600 руб."
                openModal={openModal}
              />
               <CourseCard 
                title="Винная пятница с глиной"
                image="https://raw.githubusercontent.com/AMH767/api-data/refs/heads/main/kyrs_foto/vino.jpg"
                description="Мы объединили лучшее: творчество, вино и душевную компанию! Приглашаем вас на мастер-класс."
                duration="1,5 часа"
                price="2500 руб."
                openModal={openModal}
              />
            </div>
          )}

          {/* Booking Form */}
          <div className="max-w-4xl mx-auto bg-clay-50 rounded-2xl p-6 md:p-10 shadow-xl border border-clay-200">
            <h3 className="text-2xl font-bold text-clay-800 mb-8 text-center font-serif">Записаться на занятие</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-gray-700 mb-2 font-medium">Ваше имя</label>
                  <input type="text" id="name" required className="form-control" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-gray-700 mb-2 font-medium">Телефон</label>
                  <input type="tel" id="phone" required className="form-control" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-700 mb-2 font-medium">Email</label>
                  <input type="email" id="email" className="form-control" />
                </div>
                <div>
                  <label htmlFor="date" className="block text-gray-700 mb-2 font-medium">Дата занятия</label>
                  <input type="date" id="date" required className="form-control" />
                </div>
              </div>
              <div>
                <label htmlFor="class-type" className="block text-gray-700 mb-2 font-medium">Тип занятия</label>
                <select id="class-type" required className="form-control">
                  <option value="">Выберите тип занятия</option>
                  <option value="Мастер-класс по ручной лепке">Мастер-класс по ручной лепке</option>
                  <option value="Гончарный круг">Гончарный круг</option>
                  <option value="Семейный мастер-класс">Семейный мастер-класс</option>
                  <option value="Свидание в мастерской">Свидание в мастерской</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-700 mb-2 font-medium">Ваши пожелания</label>
                <textarea id="message" rows={4} className="form-control"></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-full text-lg">
                <Send className="mr-2 w-5 h-5" /> Отправить заявку
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section bg-clay-800 text-white">
        <div className="container mx-auto px-6">
          <h2 className="section-title text-white !border-clay-500 after:bg-clay-500">Контакты</h2>
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="lg:w-1/2">
              <div className="bg-clay-700 p-8 rounded-2xl shadow-xl h-full">
                <h3 className="text-2xl font-bold mb-6 font-serif">Свяжитесь с нами</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-clay-600 p-3 rounded-full mr-4">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Адрес</h4>
                      <p className="text-clay-200">бульвар Космонавтов, 13, Красногорск, Московская область, 143408</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-clay-600 p-3 rounded-full mr-4">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Телефон</h4>
                      <p className="text-clay-200">+7 (925) 919-47-99</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 h-[400px] rounded-2xl overflow-hidden shadow-xl">
               <iframe 
                src="https://yandex.ru/map-widget/v1/?um=constructor%3A7a1367468641908076939634e97669d511394c502b0c3606f52a78377770e0a7&amp;source=constructor" 
                width="100%" 
                height="100%" 
                frameBorder="0"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function ClassCard({ title, image, description, prices, openModal }: any) {
  return (
    <div className="card group">
      <div 
        className="h-48 overflow-hidden cursor-zoom-in relative"
        onClick={() => openModal(image)}
      >
        <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-clay-800 mb-2 font-serif group-hover:text-clay-600 transition-colors">{title}</h3>
        <p className="text-gray-600 mb-4 flex-1">{description}</p>
        <div className="space-y-2 mt-auto">
          {prices.map((price: string, idx: number) => (
            <p key={idx} className="text-sm font-medium text-clay-700 bg-clay-50 p-2 rounded">{price}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

function CourseCard({ title, image, description, program, duration, price, openModal }: any) {
  return (
    <div className="card group">
      <div 
        className="h-48 overflow-hidden cursor-zoom-in relative"
        onClick={() => openModal(image)}
      >
        <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-clay-800 mb-2 font-serif group-hover:text-clay-600 transition-colors">{title}</h3>
        <div className="space-y-3 text-sm flex-1">
          {program && (
            <div>
              <p className="font-bold text-clay-700 mb-1">Программа:</p>
              <ul className="list-disc pl-5 text-gray-600 space-y-1">
                {program.map((item: string, i: number) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          )}
          {description && <p className="text-gray-600">{description}</p>}
          <div className="pt-2 border-t border-gray-100 mt-2">
            <p className="text-gray-600"><span className="font-bold">Длительность:</span> {duration}</p>
            <p className="text-gray-600"><span className="font-bold">Стоимость:</span> {price}</p>
          </div>
        </div>
      </div>
    </div>
  );
}