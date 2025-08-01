import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Package, MessageSquare } from 'lucide-react';
 
const productOptions = [
  { id: 'carbon5kg', name: 'Carbón x 5 kg (bolsas)', unit: 'bolsas por semana' },
  { id: 'carbon10kg', name: 'Carbón x 10 kg (bolsas)', unit: 'bolsas por semana' },
  { id: 'espino5kg', name: 'Leña de Espinillo (bolsas)', unit: 'bolsas por semana' },
  { id: 'quebracho5kg', name: 'Leña de Quebracho (bolsas)', unit: 'bolsas por semana' },
  { id: 'otro', name: 'Otro (especificar)', unit: '' },
];
 
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    productConsumption: productOptions.map(opt => ({ id: opt.id, quantity: '', unit: opt.unit })),
    message: '',
  });
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
 
  const handleProductConsumptionChange = (id, value) => {
    setFormData(prev => ({
      ...prev,
      productConsumption: prev.productConsumption.map(item =>
        item.id === id ? { ...item, quantity: value } : item
      ),
    }));
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí construirías el cuerpo del correo
    const subject = encodeURIComponent('Consulta de Zona de Entrega - Carbonera.com.ar');
    let body = `Nombre: ${formData.name}\n`;
    body += `Email: ${formData.email}\n`;
    body += `Teléfono: ${formData.phone}\n`;
    body += `Dirección de Entrega: ${formData.address}\n\n`;
    body += `Consumo Habitual Estimado:\n`;
    formData.productConsumption.forEach(item => {
      if (item.quantity) {
        body += `- ${productOptions.find(opt => opt.id === item.id).name}: ${item.quantity} ${item.unit}\n`;
      }
    });
    if (formData.message) {
      body += `\nMensaje Adicional: ${formData.message}\n`;
    }
    const mailtoLink = `mailto:difermoeduardo@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
 
    alert('¡Gracias por tu consulta! Se abrirá tu cliente de correo para enviar el mensaje.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      productConsumption: productOptions.map(opt => ({ id: opt.id, quantity: '', unit: opt.unit })),
      message: '',
    });
  };
 
  return (
    <motion.div
      className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 shadow-xl max-w-3xl mx-auto my-12"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Consulta tu Zona de Entrega</h2>
      <p className="text-gray-600 mb-8 text-center">
        Completa este formulario para que podamos verificar si llegamos a tu ubicación y conocer tus necesidades.
      </p>
 
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Nombre Completo</label>
            <div className="relative">
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="Tu nombre"
                required
              />
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <div className="relative">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="tu@email.com"
                required
              />
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
            <div className="relative">
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="Ej: +54 9 11 1234-5678"
                required
              />
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>
          <div className="md:col-span-2">
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">Dirección de Entrega (lo más exacta posible)</label>
            <div className="relative">
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500 transition-all"
                placeholder="Calle, número, piso, departamento, barrio, localidad, provincia"
                required
              ></textarea>
              <MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
            </div>
          </div>
        </div>
 
        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Package className="mr-2 w-5 h-5 text-blue-600" />
            Consumo Habitual Estimado
          </h3>
          <p className="text-sm text-gray-600 mb-4">Indica qué productos consumes y en qué cantidad aproximada por semana.</p>
          <div className="space-y-3">
            {productOptions.map(option => (
              <div key={option.id} className="flex items-center gap-4">
                <label htmlFor={option.id} className="flex-1 text-gray-700 font-medium">{option.name}</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    id={option.id}
                    name={option.id}
                    value={formData.productConsumption.find(item => item.id === option.id)?.quantity || ''}
                    onChange={(e) => handleProductConsumptionChange(option.id, e.target.value)}
                    className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-center"
                    min="0"
                    placeholder="0"
                  />
                  <span className="text-gray-500 text-sm">{option.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
 
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Mensaje Adicional (opcional)</label>
          <div className="relative">
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500 transition-all"
              placeholder="¿Algún detalle extra que debamos saber?"
            ></textarea>
            <MessageSquare className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
          </div>
        </div>
 
        <motion.button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-purple-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Enviar Consulta
        </motion.button>
      </form>
    </motion.div>
  );
};
 
export default ContactForm;