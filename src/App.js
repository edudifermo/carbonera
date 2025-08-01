import React from 'react';
import HeroSection from './components/HeroSection';
import ContactForm from './components/ContactForm';
import OrderForm from './components/OrderForm';
import { FaWhatsapp } from 'react-icons/fa'; // Importa el icono de WhatsApp
 
export default function App() {
  const whatsappNumber = '+5491170755551'; // Tu número de WhatsApp
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
 
  return (
    <div className="font-sans antialiased bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <HeroSection />
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <ContactForm />
        <OrderForm />
      </div>
      <div className="py-12 text-center bg-gray-800 text-white">
        <p className="text-lg">&copy; {new Date().getFullYear()} Carbonera.com.ar. Todos los derechos reservados.</p>
        <p className="text-sm text-gray-400 mt-2">¡Encendiendo tus momentos, un asado a la vez!</p>
        <div className="mt-4">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-green-500 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:bg-green-600 transform hover:scale-105 transition-all duration-300"
          >
            <FaWhatsapp className="w-6 h-6 mr-2" />
            Contáctanos por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}