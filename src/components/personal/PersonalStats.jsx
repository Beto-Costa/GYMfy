import React from 'react';
import { motion } from 'framer-motion';
import { Users, Dumbbell, Apple, DollarSign } from 'lucide-react';

export const PersonalStats = ({ user }) => {
  const stats = [
    { title: 'Alunos', value: user.plan === 'Pro' ? '156' : '23', icon: Users, color: 'bg-blue-500' },
    { title: 'Treinos', value: '47', icon: Dumbbell, color: 'bg-green-500' },
    { title: 'Dietas', value: '32', icon: Apple, color: 'bg-orange-500' },
    { title: 'Receita', value: 'R$8.4k', icon: DollarSign, color: 'bg-purple-500' }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="gymfy-card rounded-lg p-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-xs sm:text-sm font-medium text-muted-foreground truncate">
                {stat.title}
              </p>
              <p className="text-lg sm:text-2xl font-bold text-foreground">
                {stat.value}
              </p>
            </div>
            <div className={`${stat.color} p-2 sm:p-3 rounded-lg ml-2`}>
              <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};