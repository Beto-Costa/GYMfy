import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Play, Dumbbell, CheckCircle } from 'lucide-react';

const treinos = [
  { id: 1, name: 'Treino de Peito e Tríceps', exercises: 8, duration: '45 min', completed: false, difficulty: 'Intermediário' },
  { id: 2, name: 'Treino de Costas e Bíceps', exercises: 10, duration: '50 min', completed: true, difficulty: 'Avançado' },
  { id: 3, name: 'Treino de Pernas', exercises: 12, duration: '60 min', completed: false, difficulty: 'Intermediário' }
];

const historico = [
  { name: 'Treino de Costas e Bíceps', date: '15/01/2024', duration: '50 min' },
  { name: 'Treino Funcional', date: '14/01/2024', duration: '30 min' },
  { name: 'Treino de Pernas', date: '13/01/2024', duration: '60 min' },
  { name: 'Treino de Peito e Tríceps', date: '12/01/2024', duration: '45 min' }
];

export const AlunoTreinosTab = ({ handleFeatureClick }) => {
  const { toast } = useToast();

  const handleCompleteWorkout = (workoutId) => {
    toast({
      title: "Treino concluído! 🎉",
      description: "Parabéns! Você ganhou +10 pontos de experiência!",
    });
  };

  return (
    <div className="space-y-6">
      <div className="gymfy-card rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          Meus Treinos
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {treinos.map((treino) => (
            <motion.div
              key={treino.id}
              whileHover={{ scale: 1.02 }}
              className={`gymfy-card rounded-lg p-6 ${
                treino.completed ? 'border-green-200 dark:border-green-800' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    {treino.name}
                  </h4>
                  <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                    <span>{treino.exercises} exercícios</span>
                    <span>{treino.duration}</span>
                  </div>
                  <span className={`inline-block mt-2 px-2 py-1 rounded-full text-xs ${
                    treino.difficulty === 'Iniciante' ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100' :
                    treino.difficulty === 'Intermediário' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100' :
                    'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100'
                  }`}>
                    {treino.difficulty}
                  </span>
                </div>
                {treino.completed ? (
                  <CheckCircle className="w-8 h-8 text-green-500" />
                ) : (
                  <Dumbbell className="w-8 h-8 text-blue-500" />
                )}
              </div>

              <div className="space-y-2">
                {treino.completed ? (
                  <Button 
                    onClick={() => handleFeatureClick('view-workout')}
                    variant="outline" 
                    className="w-full"
                  >
                    Ver Detalhes
                  </Button>
                ) : (
                  <Button 
                    onClick={() => handleCompleteWorkout(treino.id)}
                    className="gymfy-button w-full"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Iniciar Treino
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="gymfy-card rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Histórico de Treinos
        </h3>
        <div className="space-y-3">
          {historico.map((treino, index) => (
            <div key={index} className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{treino.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{treino.date}</p>
                </div>
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-300">{treino.duration}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};