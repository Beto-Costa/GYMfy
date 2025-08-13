
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Plus, Dumbbell, Video, Upload } from 'lucide-react';

const treinos = [
  { id: 1, name: 'Treino de Peito e Tríceps', exercises: 8, duration: '45 min', difficulty: 'Intermediário' },
  { id: 2, name: 'Treino de Costas e Bíceps', exercises: 10, duration: '50 min', difficulty: 'Avançado' },
  { id: 3, name: 'Treino de Pernas', exercises: 12, duration: '60 min', difficulty: 'Intermediário' },
  { id: 4, name: 'Treino Funcional', exercises: 6, duration: '30 min', difficulty: 'Iniciante' }
];

export const PersonalTreinosTab = ({ user, handleFeatureClick }) => {
  return (
    <div className="gymfy-card rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-foreground">
          Biblioteca de Treinos
        </h3>
        <Button onClick={() => handleFeatureClick('create-workout')} className="gymfy-button">
          <Plus className="w-4 h-4 mr-2" />
          Criar Treino
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {treinos.map((treino) => (
          <motion.div
            key={treino.id}
            whileHover={{ scale: 1.02 }}
            className="gymfy-card rounded-lg p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h4 className="font-semibold text-foreground mb-2">
                  {treino.name}
                </h4>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <span>{treino.exercises} exercícios</span>
                  <span>{treino.duration}</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    treino.difficulty === 'Iniciante' ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100' :
                    treino.difficulty === 'Intermediário' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100' :
                    'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100'
                  }`}>
                    {treino.difficulty}
                  </span>
                </div>
              </div>
              <Dumbbell className="w-8 h-8 text-primary" />
            </div>

            <div className="flex space-x-2">
              <Button 
                onClick={() => handleFeatureClick('edit-workout')}
                variant="outline" 
                size="sm" 
                className="flex-1"
              >
                Editar
              </Button>
              <Button 
                onClick={() => handleFeatureClick('assign-workout')}
                size="sm" 
                className="gymfy-button flex-1"
              >
                Atribuir
              </Button>
              <Button 
                onClick={() => handleFeatureClick('add-video')}
                variant="outline" 
                size="icon"
              >
                <Video className="w-4 h-4" />
              </Button>
              <Button 
                onClick={() => handleFeatureClick('upload-document')}
                variant="outline" 
                size="icon"
              >
                <Upload className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <p className="text-muted-foreground mb-4">
          Biblioteca com {user.plan === 'Pro' ? '+5000' : '250'} vídeos de exercícios
        </p>
        <Button 
          onClick={() => handleFeatureClick('browse-library')}
          variant="outline"
        >
          Explorar Biblioteca
        </Button>
      </div>
    </div>
  );
};
