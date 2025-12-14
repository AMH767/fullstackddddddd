import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroBg from "@assets/generated_images/minimalist_ceramic_studio_hero_background_with_soft_lighting.png";
import vaseImg from "@assets/generated_images/elegant_ceramic_vase_on_a_pedestal.png";
import platesImg from "@assets/generated_images/set_of_rustic_ceramic_plates.png";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url(${heroBg})`,
          }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>
        
        <div className="container relative z-10 px-4 text-center text-white">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight"
          >
            Timeless Form <br /> & Function
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl max-w-2xl mx-auto mb-10 text-gray-100 font-light"
          >
            Handcrafted ceramics designed to elevate your everyday rituals. 
            Where modern aesthetics meet traditional craftsmanship.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link href="/gallery">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white border-none rounded-full px-8 py-6 text-lg">
                View Collection
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-accent uppercase tracking-widest text-sm font-bold mb-4 block">About the Studio</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">
                Crafted with Soul in Every Curve
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                At DAK Ceramic, we believe that the objects we surround ourselves with should bring joy and beauty to our daily lives. 
                Each piece is thrown, trimmed, and glazed by hand, resulting in unique characteristics that tell the story of its making.
              </p>
              <Button variant="link" className="text-primary p-0 h-auto font-bold text-lg group">
                Read our Story <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] overflow-hidden rounded-sm"
            >
               <img 
                src={vaseImg} 
                alt="Ceramic Process" 
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Preview */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
               <span className="text-accent uppercase tracking-widest text-sm font-bold mb-2 block">Featured Works</span>
               <h2 className="font-serif text-4xl font-bold text-primary">Latest Creations</h2>
            </div>
            <Link href="/gallery">
              <Button variant="outline" className="hidden md:flex border-primary text-primary hover:bg-primary hover:text-white">
                View All Works
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Rustic Plates", image: platesImg, price: "$45.00" },
              { title: "Minimalist Vase", image: vaseImg, price: "$120.00" },
              { title: "Serving Bowl", image: platesImg, price: "$85.00" } // Reusing plates for now as placeholder
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-gray-200">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                <h3 className="font-serif text-xl font-bold text-primary mb-1">{item.title}</h3>
                <p className="text-accent font-medium">{item.price}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
             <Link href="/gallery">
              <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white">
                View All Works
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}