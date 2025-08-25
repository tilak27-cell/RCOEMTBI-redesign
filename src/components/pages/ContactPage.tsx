import React from 'react';
import { motion } from "framer-motion";
import { ContactSection } from "../ContactSection";

export function ContactPage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-24 pb-16"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h1>
        </div>
        
        <ContactSection />
        
        <div className="mt-16">
          <div className="aspect-w-16 aspect-h-9 rounded-2xl overflow-hidden">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3722.238715890236!2d79.0490973149326!3d21.09803098594691!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c7c1c9d4e8b1%3A0x9f2a5e3d2b5e3d2b5!2sRCOEM%20TBI!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
              width="100%" 
              height="450" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              title="RCOEM TBI Location"
              className="rounded-2xl shadow-xl"
            ></iframe>
          </div>
        </div>
      </div>
    </motion.main>
  );
}
