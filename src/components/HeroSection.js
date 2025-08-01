import React from 'react';
import { motion } from 'framer-motion';
import { FaFire, FaLeaf, FaDrumstickBite } from 'react-icons/fa';
 
const HeroSection = () => {
  return (
    <motion.div
      className="relative h-screen w-full flex items-center justify-center text-white overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542810634-71273d356405?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}>
        <div className="absolute inset-0 bg-black opacity-60"></div>
      </div>
 
      <div className="relative z-10 text-center p-4">
        <motion.h1
          className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Carbonera.com.ar
        </motion.h1>
        <motion.p
          className="text-xl md:text-3xl font-light mb-8 max-w-3xl mx-auto"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          El fuego que enciende tus mejores momentos. Carbón y leña de primera calidad, directo de Santiago del Estero.
        </motion.p>
 
        <div className="flex justify-center space-x-6">
          <motion.div
            className="flex items-center text-lg md:text-xl font-semibold bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <FaFire className="mr-2 text-red-400" />
            Carbón Premium
          </motion.div>
          <motion.div
            className="flex items-center text-lg md:text-xl font-semibold bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
          >
            <FaLeaf className="mr-2 text-green-400" />
            Leña Seleccionada
          </motion.div>
          <motion.div
            className="flex items-center text-lg md:text-xl font-semibold bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.5 }}
          >
            <FaDrumstickBite className="mr-2 text-orange-400" />
            Asados Inolvidables
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
 
export default HeroSection;