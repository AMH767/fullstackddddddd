import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useImageModal } from "@/components/ImageModal";
import { useState } from "react";
import { BookOpen, Book, Award, Heart, Send, MapPin, Phone, Clock, Instagram } from "lucide-react";

export default function Home() {
  const { openModal } = useImageModal();
  const [activeTab, setActiveTab] = useState<'masterclass' | 'course'>('masterclass');

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    const botToken = '8090382627:AAFxrnD0w7ofS5-cneVWF-vDuAcacUFSvjQ';
    const chatIds = ['1100747786', '914022105'];
    
    const text = `🎨 Новая заявка в DAK Ceramic Studio! 🏺\n\n👤 Клиент: ${data.name}\n📞 Телефон: ${data.phone}\n📧 Email: ${data.email || 'Не указан'}\n📅 Дата занятия: ${data.date}\n🏆 Тип занятия: ${data.classType}\n✏️ Пожелания: ${data.message || 'Не указаны'}\n\n⏳ Время заявки: ${new Date().toLocaleString()}\n🔔 Срочно связаться!`;

    try {
      const promises = chatIds.map(chatId => 
        fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: chatId, text: text })
        })
      );

      const responses = await Promise.all(promises);
      const results = await Promise.all(responses.map(r => r.json()));
      
      if (results.every((r: any) => r.ok)) {
        alert('Ваша заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.');
        form.reset();
      } else {
        throw new Error('Не все сообщения доставлены');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Произошла ошибка при отправке заявки. Пожалуйста, попробуйте позже.');
    }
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
                onClick={() => openModal('/images/logo.jpg')}
              >
                <img 
                  src="/images/logo.jpg" 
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
                image="/images/rychnaya_lepka.jpg"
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
                prices={["Детский (5ч): 6200 ₽", "Детский (8ч): 9800 ₽", "Взрослый (6ч): 7700 ₽", "Взрослый (12ч): 15500 ₽"]}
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
                description="Последовательно освойте 3 ключевые техники. Каждое занятие заканчивается созданием готового изделия. 2 часа коворкинга в подарок."
                duration="1,5 часа"
                price="8500 руб."
                openModal={openModal}
              />
               <CourseCard 
                title="Гончарный курс базовый уровень"
                image="https://raw.githubusercontent.com/AMH767/api-data/refs/heads/main/kyrs_foto/baz_yroven.jpg"
                program={["1 занятие: Подготовка глины, центровка", "2 занятие: Закрепление навыка", "3 занятие: Закрытые формы", "4 занятие: Закрепление навыка", "5 занятие: Декорирование ангобами"]}
                description="Вы изучите принципы создания ровных форм. 2 часа коворкинга помогут вам отработать нюансы."
                duration="1,5 часа"
                price="11000 руб."
                openModal={openModal}
              />
               <CourseCard 
                title="Арт объект"
                image="https://raw.githubusercontent.com/AMH767/api-data/refs/heads/main/kyrs_foto/art.jpg"
                description="Создайте арт-объект, а не просто вазу. Освойте технику «жгут» и слепите своими руками уникальный акцент для интерьера высотой до 25 см. Финальный штрих — роспись ангобами."
                duration="2,5 часа"
                price="5600 руб."
                openModal={openModal}
              />
               <CourseCard 
                title="Винная пятница с глиной"
                image="https://raw.githubusercontent.com/AMH767/api-data/refs/heads/main/kyrs_foto/vino.jpg"
                description="Мы объединили лучшее: творчество, вино и душевную компанию! Приглашаем вас на мастер-класс, где искусство лепки встречается с радостью дружеской беседы."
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
                  <input type="text" id="name" name="name" required className="form-control" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-gray-700 mb-2 font-medium">Телефон</label>
                  <input type="tel" id="phone" name="phone" required className="form-control" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-700 mb-2 font-medium">Email</label>
                  <input type="email" id="email" name="email" className="form-control" />
                </div>
                <div>
                  <label htmlFor="date" className="block text-gray-700 mb-2 font-medium">Дата занятия</label>
                  <input type="date" id="date" name="date" required className="form-control" />
                </div>
              </div>
              <div>
                <label htmlFor="class-type" className="block text-gray-700 mb-2 font-medium">Тип занятия</label>
                <select id="class-type" name="classType" required className="form-control">
                    <option value="">Выберите тип занятия</option>
                    <option value="Мастер-класс по ручной лепке (1 час)">Мастер-класс по ручной лепке (1 час) - 1700 ₽</option>
                    <option value="Мастер-класс по ручной лепке (1.5 часа)">Мастер-класс по ручной лепке (1.5 часа) - 2300 ₽</option>
                    <option value="Мастер-класс по ручной лепке (2 часа)">Мастер-класс по ручной лепке (2 часа) - 2950 ₽</option>
                    <option value="Гончарный круг (1 час)">Гончарный круг (1 час) - 1800  ₽</option>
                    <option value="Гончарный круг (1.5 часа)">Гончарный круг (1.5 часа) - 2500 ₽</option>
                    <option value="Гончарный круг (2 часа)">Гончарный круг (2 часа) - 3100 ₽</option>
                    <option value="Семейный мастер-класс (2 чел)">Семейный мастер-класс (2 чел) - 4300 ₽</option>
                    <option value="Семейный мастер-класс (3 чел)">Семейный мастер-класс (3 чел) - 6500 ₽</option>
                    <option value="Семейный мастер-класс (4 чел)">Семейный мастер-класс (4 чел) - 8700 ₽</option>
                    <option value="Детский мастер-класс (1 час)">Детский мастер-класс (1 час) - 1500 ₽</option>
                    <option value="Детский мастер-класс (1.5 часа)">Детский мастер-класс (1.5 часа) - 1750 ₽</option>
                    <option value="Свидание в мастерской">Свидание в мастерской - 7500 ₽</option>
                    <option value="Подарочный сертификат">Подарочный сертификат</option>
                    <option value="Абонемент детский (5 занятий)">Абонемент детский (5 занятий) - 6200 ₽</option>
                    <option value="Абонемент детский (8 занятий)">Абонемент детский (8 занятий) - 9800 ₽</option>
                    <option value="Абонемент взрослый (6 часов)">Абонемент взрослый (6 часов) - 7700 ₽</option>
                    <option value="Абонемент взрослый (12 часов)">Абонемент взрослый (12 часов) - 15500 ₽</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-700 mb-2 font-medium">Ваши пожелания</label>
                <textarea id="message" name="message" rows={4} className="form-control"></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-full text-lg">
                <Send className="mr-2 w-5 h-5" /> Отправить заявку
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section bg-clay-100">
        <div className="container mx-auto px-6">
          <h2 className="section-title text-4xl font-bold text-clay-800 text-center">Отзывы</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TestimonialCard 
              image="/testimonials/t5.jpg"
              alt="Работа Анны"
            />
            <TestimonialCard 
              images={[
                "/testimonials/t2.jpg",
                "/testimonials/t3.jpg"
              ]}
              alt="Работа Максима и ребенка"
            />
            <TestimonialCard 
              image="/testimonials/t4.jpg"
              alt="Ваза Елены"
            />
             <TestimonialCard 
              image="/testimonials/t5.jpg"
              alt="Работа Марии"
              text="Прекрасное место для творчества! Мастера очень внимательные и терпеливые."
            />
            <TestimonialCard 
              image="/testimonials/t6.jpg"
              alt="Работа Алексея"
              text="Впервые попробовал гончарный круг - невероятные ощущения! Обязательно вернусь."
            />
            <TestimonialCard 
              image="/testimonials/t2.jpg"
              alt="Работа семьи"
              text="Отлично провели время с детьми! Теперь у нас есть семейный набор посуды."
            />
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
                      <p className="text-clay-200">
                         <a href="tel:+79259194799" className="hover:text-clay-300 transition-colors">
                            +7 (925) 919-47-99
                        </a>
                      </p>
                    </div>
                  </div>
                   <div className="flex items-start">
                    <div className="bg-clay-600 p-3 rounded-full mr-4">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Часы работы</h4>
                      <p className="text-clay-200">ВТ-ВС: 11:00 - 22:00</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  <h4 className="font-medium mb-4">Подпишитесь на нас</h4>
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
            </div>
            <div className="lg:w-1/2 h-[400px] rounded-2xl overflow-hidden shadow-xl">
               <iframe 
                src="https://yandex.ru/map-widget/v1/?um=constructor%3A0f5d7c1c9f2c1c6a0c8d7e3a2a3a9e5f3a1a9e5f3a1a9e5f3a1a9e5f3a1a9e5f&source=constructor" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: '400px' }}
                loading="lazy"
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

function TestimonialCard({ image, images, alt, text }: any) {
  const { openModal } = useImageModal();
  
  return (
    <div className="card bg-white h-auto">
      <div className="p-6">
        <div className="flex space-x-2">
          {images ? (
             images.map((img: string, i: number) => (
                <div key={i} className="h-40 w-1/2 rounded-md overflow-hidden cursor-zoom-in" onClick={() => openModal(img)}>
                   <img src={img} alt={alt} className="w-full h-full object-cover" />
                </div>
             ))
          ) : (
             <div className="h-40 w-full rounded-md overflow-hidden cursor-zoom-in" onClick={() => openModal(image)}>
               <img src={image} alt={alt} className="w-full h-full object-cover" />
             </div>
          )}
        </div>
        {text && <p className="mt-4 text-gray-700 italic">"{text}"</p>}
      </div>
    </div>
  )
}