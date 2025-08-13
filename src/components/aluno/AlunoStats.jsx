import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Calendar, Trophy, Target } from 'lucide-react';

const stats = [
  { title: 'Treinos', value: '24', icon: CheckCircle, color: 'bg-green-500' },
  { title: 'Dias Seguidos', value: '7', icon: Calendar, color: 'bg-blue-500' },
  { title: 'Badges', value: '5', icon: Trophy, color: 'bg-yellow-500' },
  { title: 'Calorias', value: '2.8k', icon: Target, color: 'bg-red-500' }
];

export const AlunoStats = () => {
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