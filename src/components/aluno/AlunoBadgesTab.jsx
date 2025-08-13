import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const badges = [
  { name: 'Primeira Semana', icon: '🏆', earned: true, description: 'Complete 7 dias consecutivos' },
  { name: 'Consistente', icon: '⭐', earned: true, description: 'Complete 20 treinos' },
  { name: 'Guerreiro', icon: '💪', earned: true, description: 'Complete um treino avançado' },
  { name: 'Maratonista', icon: '🏃', earned: false, description: 'Complete 50 treinos' },
  { name: 'Lenda', icon: '👑', earned: false, description: 'Complete 100 treinos' }
];

export const AlunoBadgesTab = () => {
  return (
    <div className="gymfy-card rounded-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
        Minhas Conquistas
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {badges.map((badge, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: badge.earned ? 1.05 : 1 }}
            className={`p-6 rounded-lg border-2 text-center ${
              badge.earned 
                ? 'border-yellow-300 bg-yellow-50 dark:bg-yellow-900/20 dark:border-yellow-600' 
                : 'border-gray-200 bg-gray-50 dark:bg-gray-800 dark:border-gray-700'
            }`}
          >
            <div className={`text-4xl mb-3 ${badge.earned ? 'badge-animation' : 'grayscale'}`}>
              {badge.icon}
            </div>
            <h4 className={`font-semibold mb-2 ${
              badge.earned 
                ? 'text-yellow-800 dark:text-yellow-200' 
                : 'text-gray-500 dark:text-gray-400'
            }`}>
              {badge.name}
            </h4>
            <p className={`text-sm ${
              badge.earned 
                ? 'text-yellow-700 dark:text-yellow-300' 
                : 'text-gray-400 dark:text-gray-500'
            }`}>
              {badge.description}
            </p>
            {badge.earned && (
              <div className="mt-3">
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100">
                  <Award className="w-3 h-3 mr-1" />
                  Conquistada
                </span>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Continue treinando para desbloquear mais conquistas!
        </p>
        <div className="flex justify-center space-x-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">5</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">Conquistadas</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-400">2</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">Restantes</p>
          </div>
        </div>
      </div>
    </div>
  );
};