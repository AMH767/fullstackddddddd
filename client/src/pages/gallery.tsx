import { motion } from "framer-motion";
import vaseImg from "@assets/generated_images/elegant_ceramic_vase_on_a_pedestal.png";
import platesImg from "@assets/generated_images/set_of_rustic_ceramic_plates.png";
import sculptureImg from "@assets/generated_images/modern_artistic_ceramic_sculpture.png";
import bowlsImg from "@assets/generated_images/collection_of_ceramic_bowls.png";

const galleryItems = [
  { id: 1, title: "Midnight Vase", category: "Vases", image: vaseImg, size: "large" },
  { id: 2, title: "Dinner Set No. 4", category: "Tableware", image: platesImg, size: "medium" },
  { id: 3, title: "Abstract Form I", category: "Art", image: sculptureImg, size: "tall" },
  { id: 4, title: "Nesting Bowls", category: "Tableware", image: bowlsImg, size: "medium" },
  { id: 5, title: "Speckled Plate", category: "Tableware", image: platesImg, size: "medium" },
  { id: 6, title: "Golden Accent Piece", category: "Art", image: sculptureImg, size: "large" },
];

export default function Gallery() {
  return (
    <div className="bg-background min-h-screen py-24">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-accent uppercase tracking-widest text-sm font-bold mb-4 block"
          >
            Portfolio
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-serif text-5xl md:text-6xl font-bold text-primary mb-6"
          >
            The Collection
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            A curated selection of our finest work, showcasing the interplay of texture, glaze, and form.
          </motion.p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-[400px]">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-sm bg-secondary/20 cursor-pointer ${
                item.size === "tall" ? "row-span-2" : ""
              } ${item.size === "large" ? "md:col-span-2" : ""}`}
            >
              <img 
                src={item.image} 
                alt={item.title}
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center p-6">
                <span className="text-accent text-sm tracking-widest uppercase mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                  {item.category}
                </span>
                <h3 className="text-white font-serif text-3xl font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-150">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-24 text-center border-t border-border pt-16">
          <h3 className="font-serif text-3xl text-primary mb-6">Interested in a custom piece?</h3>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            We accept a limited number of commissions each season. Contact us to discuss your vision.
          </p>
          <button className="bg-primary text-white px-8 py-4 rounded-full hover:bg-primary/90 transition-colors">
            Start a Project
          </button>
        </div>

      </div>
    </div>
  );
}