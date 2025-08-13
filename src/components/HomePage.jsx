import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const HomePage = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center bg-background">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md"
      >
        <motion.div
          variants={itemVariants}
          className="w-24 h-24 md:w-28 md:h-28 mx-auto mb-4 rounded-full overflow-hidden flex items-center justify-center"
        >
          <img
            src="https://horizons-cdn.hostinger.com/b6c6f15d-d50b-4919-aa44-eab4e613a42d/052f1f0e2ac3ad0338822e0e4f468c0f.jpg"
            alt="Logo GYMfy: haltere estilizado"
            className="w-full h-full object-contain"
          />
        </motion.div>
        
        <motion.h1 
          variants={itemVariants} 
          className="text-4xl md:text-5xl font-bold text-foreground mb-3"
        >
          GYMfy
        </motion.h1>
        
        <motion.p 
          variants={itemVariants} 
          className="text-base md:text-lg text-muted-foreground mb-10"
        >
          Sua jornada fitness começa aqui. Selecione seu perfil para continuar.
        </motion.p>
        
        <motion.div 
          variants={itemVariants} 
          className="flex flex-col gap-4"
        >
          <motion.div whileHover={{ scale: 1.05 }}>
            <Button
              onClick={() => navigate('/login/aluno')}
              className="gymfy-button w-full h-16 text-base md:h-24 md:text-lg flex items-center justify-center gap-3"
            >
              <img  alt="Icone de Aluno" className="w-6 h-6" src="https://images.unsplash.com/photo-1698431048673-53ed1765ea07" />
              Sou Aluno
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }}>
            <Button
              onClick={() => navigate('/login/personal')}
              className="gymfy-button w-full h-16 text-base md:h-24 md:text-lg flex items-center justify-center gap-3"
            >
              <img  alt="Icone de Personal" className="w-6 h-6" src="https://images.unsplash.com/photo-1670341447004-606a07fcfaa7" />
              Sou Professor
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HomePage;