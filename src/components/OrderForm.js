import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Mail, PlusCircle, MinusCircle } from 'lucide-react';
 
const productList = [
  { id: 'papel4kg', name: 'Bolsa de Papel x 4kg', price: 1500 },
  { id: 'papel8kg', name: 'Bolsa de Papel x 8kg', price: 2800 },
  { id: 'papel10kg', name: 'Bolsa de Papel x 10kg', price: 3400 },
  { id: 'quebrachoColorado', name: 'Quebracho Colorado (bolsa)', price: 4500 },
  { id: 'espinillo', name: 'Espinillo (bolsa)', price: 3800 },
  { id: 'quebrachoBlanco', name: 'Quebracho Blanco (bolsa)', price: 3200 },
  { id: 'maderitas', name: 'Maderitas en paquetes', price: 800 },
  { id: 'iniciadorFuego', name: 'Iniciador de Fuego', price: 600 },
];
 
const OrderForm = () => {
  const [email, setEmail] = useState('');
  const [quantities, setQuantities] = useState(
    productList.reduce((acc, product) => ({ ...acc, [product.id]: 0 }), {})
  );
 
  const handleQuantityChange = (id, delta) => {
    setQuantities(prev => ({
      ...prev,
      [id]: Math.max(0, prev[id] + delta),
    }));
  };
 
  const calculateTotal = () => {
    return productList.reduce((total, product) => {
      return total + (quantities[product.id] * product.price);
    }, 0);
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedItems = productList.filter(product => quantities[product.id] > 0);
    if (selectedItems.length === 0) {
      alert('Por favor, selecciona al menos un producto para realizar tu pedido.');
      return;
    }
 
    const subject = encodeURIComponent('Nuevo Pedido - Carbonera.com.ar');
    let body = `Email del Cliente: ${email}\n\n`;
    body += `Detalle del Pedido:\n`;
    selectedItems.forEach(product => {
      body += `- ${product.name}: ${quantities[product.id]} unidades ($${product.price * quantities[product.id]})\n`;
    });
    body += `\nTotal Estimado: $${calculateTotal()}\n`;
 
    const mailtoLink = `mailto:difermoeduardo@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
 
    alert('¡Tu pedido ha sido recibido! Se abrirá tu cliente de correo para enviar el mensaje.');
    setEmail('');
    setQuantities(productList.reduce((acc, product) => ({ ...acc, [product.id]: 0 }), {}));
  };
 
  return (
    <motion.div
      className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 shadow-xl max-w-3xl mx-auto my-12"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Realiza tu Pedido</h2>
      <p className="text-gray-600 mb-8 text-center">
        Ingresa tu email registrado y selecciona los productos que deseas.
      </p>
 
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Registrado</label>
          <div className="relative">
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-xl focus:ring-blue-500 focus:border-blue-500 transition-all"
              placeholder="tu@email.com"
              required
            />
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
        </div>
 
        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <ShoppingCart className="mr-2 w-5 h-5 text-blue-600" />
            Selecciona tus Productos
          </h3>
          <div className="space-y-4">
            {productList.map(product => (
              <div key={product.id} className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <span className="text-gray-800 font-medium flex-1">{product.name}</span>
                <span className="text-gray-600 font-semibold mr-4">${product.price}</span>
                <div className="flex items-center gap-2">
                  <motion.button
                    type="button"
                    onClick={() => handleQuantityChange(product.id, -1)}
                    className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <MinusCircle className="w-5 h-5" />
                  </motion.button>
                  <span className="font-bold text-lg w-8 text-center">{quantities[product.id]}</span>
                  <motion.button
                    type="button"
                    onClick={() => handleQuantityChange(product.id, 1)}
                    className="p-2 rounded-full bg-green-100 text-green-600 hover:bg-green-200 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <PlusCircle className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-gray-200 flex justify-between items-center">
            <span className="text-xl font-bold text-gray-900">Total Estimado:</span>
            <span className="text-2xl font-extrabold text-blue-700">${calculateTotal()}</span>
          </div>
        </div>
 
        <motion.button
          type="submit"
          disabled={calculateTotal() === 0 || !email.trim()}
          className={`w-full bg-gradient-to-r from-green-600 to-teal-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transform transition-all duration-300 ${
            calculateTotal() === 0 || !email.trim() ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
          }`}
          whileHover={{ scale: (calculateTotal() === 0 || !email.trim()) ? 1 : 1.02 }}
          whileTap={{ scale: (calculateTotal() === 0 || !email.trim()) ? 1 : 0.98 }}
        >
          Confirmar Pedido
        </motion.button>
      </form>
    </motion.div>
  );
};
 
export default OrderForm;