import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useImageModal } from "@/components/ImageModal";
import { ShoppingCart, Heart } from "lucide-react";
import { useState } from "react";

interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  image: string;
  description: string;
  inStock: boolean;
}

const products: Product[] = [
  {
    id: 1,
    title: "Полосатая чашка (синие полосы)",
    category: "Посуда",
    price: 2500,
    image: "/products/1_1766320548474.jpg",
    description: "Элегантная керамическая чашка с вертикальными синими полосами. Идеальна для чая или кофе.",
    inStock: true,
  },
  {
    id: 2,
    title: "Текстурированная чашка с узором",
    category: "Посуда",
    price: 2800,
    image: "/products/2_1766320548476.jpg",
    description: "Чашка с тонким текстурированным узором. Включает набор серебристых приборов.",
    inStock: true,
  },
  {
    id: 3,
    title: "Набор горшков с деревянной подставкой",
    category: "Декор",
    price: 4500,
    image: "/products/3_1766320548477.jpg",
    description: "Три керамических горшка на деревянной круглой подставке. Идеален для растений и суккулентов.",
    inStock: true,
  },
  {
    id: 4,
    title: "Керамический сосуд (темный)",
    category: "Вазы",
    price: 3200,
    image: "/products/4_1766320548478.jpg",
    description: "Классическая керамическая ваза с темной глазурью. Универсальный элемент интерьера.",
    inStock: true,
  },
  {
    id: 5,
    title: "Декоративная плитка на подставке",
    category: "Декор",
    price: 1800,
    image: "/products/5_1766320548480.jpg",
    description: "Керамическая плитка с ручной росписью на деревянной подставке. Уникальный предмет интерьера.",
    inStock: true,
  },
  {
    id: 6,
    title: "Полосатая чашка (красные полосы)",
    category: "Посуда",
    price: 2500,
    image: "/products/6_1766320548481.jpg",
    description: "Стильная керамическая чашка с красными вертикальными полосами.",
    inStock: true,
  },
  {
    id: 7,
    title: "Миска с каллиграфией",
    category: "Посуда",
    price: 2200,
    image: "/products/7_1766320548482.jpg",
    description: "Керамическая миска с ручной каллиграфией. Выполнена опытными мастерами.",
    inStock: true,
  },
  {
    id: 8,
    title: "Комплект полосатых чашек",
    category: "Посуда",
    price: 4800,
    image: "/products/8_1766320548483.jpg",
    description: "Набор из двух керамических чашек (синяя и красная полосы). Идеален для пары.",
    inStock: true,
  },
];

export default function Shop() {
  const { openModal } = useImageModal();
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("Все");

  const categories = ["Все", "Посуда", "Вазы", "Декор"];
  
  const filteredProducts = selectedCategory === "Все" 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-clay-100">
      <Navbar />

      <main className="flex-1 pt-24">
        {/* Hero Section */}
        <section className="bg-white py-16 border-b border-clay-200">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl font-serif font-bold text-clay-800 mb-4 animate-in slide-in-from-bottom-4">
              Лавка керамики
            </h1>
            <p className="text-xl text-clay-600 max-w-2xl mx-auto animate-in slide-in-from-bottom-4 delay-100">
              Уникальные, ручной работы изделия из керамики для вашего дома
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="bg-white py-8 sticky top-24 z-40 shadow-sm">
          <div className="container mx-auto px-6">
            <div className="flex flex-wrap gap-4 justify-center">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-6 py-2 rounded-full font-medium transition-all ${
                    selectedCategory === cat
                      ? "bg-clay-600 text-white"
                      : "bg-clay-100 text-clay-700 hover:bg-clay-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product, idx) => (
                <div
                  key={product.id}
                  className="group animate-in fade-in slide-in-from-bottom-4 duration-500"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                    {/* Product Image */}
                    <div
                      className="relative h-64 overflow-hidden cursor-zoom-in bg-gray-100"
                      onClick={() => openModal(product.image)}
                    >
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(product.id);
                          }}
                          className={`p-2 rounded-full transition-all ${
                            favorites.includes(product.id)
                              ? "bg-red-500 text-white"
                              : "bg-white/80 text-clay-600 hover:bg-white"
                          }`}
                        >
                          <Heart className="w-5 h-5" fill={favorites.includes(product.id) ? "currentColor" : "none"} />
                        </button>
                      </div>
                      {!product.inStock && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <span className="text-white font-bold text-lg">Нет в наличии</span>
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="p-6 flex-1 flex flex-col">
                      <span className="text-clay-600 text-sm font-medium uppercase tracking-wider mb-2">
                        {product.category}
                      </span>
                      <h3 className="text-lg font-serif font-bold text-clay-800 mb-2 group-hover:text-clay-600 transition-colors">
                        {product.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-4 flex-1">
                        {product.description}
                      </p>

                      {/* Price and Button */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <span className="text-2xl font-bold text-clay-700">
                          {product.price.toLocaleString('ru-RU')} ₽
                        </span>
                        <button
                          disabled={!product.inStock}
                          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                            product.inStock
                              ? "bg-clay-600 text-white hover:bg-clay-700"
                              : "bg-gray-300 text-gray-500 cursor-not-allowed"
                          }`}
                        >
                          <ShoppingCart className="w-4 h-4" />
                          <span className="hidden sm:inline">Купить</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Info Banner */}
        <section className="bg-clay-800 text-white py-12">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-serif font-bold mb-4">Заказ и доставка</h2>
            <p className="text-clay-200 mb-6 max-w-2xl mx-auto">
              Все изделия созданы вручную мастерами нашей студии. Каждый предмет уникален и может отличаться от фотографии.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-2">Индивидуальный подход</h3>
                <p className="text-clay-200">Возможны предзаказы и доработки по вашим пожеланиям</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Доставка</h3>
                <p className="text-clay-200">Доставляем по всей России и странам СНГ</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Гарантия</h3>
                <p className="text-clay-200">100% гарантия на целостность доставки</p>
              </div>
            </div>
            <button className="mt-8 bg-white text-clay-800 px-8 py-3 rounded-full font-bold hover:bg-clay-100 transition-colors">
              Связаться с нами
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}