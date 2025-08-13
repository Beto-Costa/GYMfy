
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Filter, Plus, Apple, Upload } from 'lucide-react';

const dietas = [
  { name: 'Dieta para Hipertrofia', type: 'Hipertrofia', calories: '2800 kcal', meals: 6 },
  { name: 'Plano de Emagrecimento', type: 'Emagrecimento', calories: '1800 kcal', meals: 5 },
  { name: 'Dieta Cutting', type: 'Definição', calories: '2200 kcal', meals: 6 },
  { name: 'Manutenção Saudável', type: 'Manutenção', calories: '2400 kcal', meals: 5 }
];

export const PersonalDietasTab = ({ handleFeatureClick }) => {
  return (
    <div className="gymfy-card rounded-lg p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <h3 className="text-lg font-semibold text-foreground">
          Planos Nutricionais
        </h3>
        <div className="flex space-x-2 sm:space-x-4">
          <Button 
            onClick={() => handleFeatureClick('filter-diets')}
            variant="outline"
            size="sm"
          >
            <Filter className="w-4 h-4 sm:mr-2" />
            <span className="hidden sm:inline">Filtrar</span>
          </Button>
          <Button onClick={() => handleFeatureClick('create-diet')} className="gymfy-button" size="sm">
            <Plus className="w-4 h-4 sm:mr-2" />
            <span className="hidden sm:inline">Criar Dieta</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {dietas.map((dieta, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className="gymfy-card rounded-lg p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h4 className="font-semibold text-foreground mb-2">
                  {dieta.name}
                </h4>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>Tipo: {dieta.type}</p>
                  <p>Calorias: {dieta.calories}</p>
                  <p>Refeições: {dieta.meals}</p>
                </div>
              </div>
              <Apple className="w-8 h-8 text-orange-500" />
            </div>

            <div className="flex space-x-2">
              <Button 
                onClick={() => handleFeatureClick('edit-diet')}
                variant="outline" 
                size="sm" 
                className="flex-1"
              >
                Editar
              </Button>
              <Button 
                onClick={() => handleFeatureClick('assign-diet')}
                size="sm" 
                className="gymfy-button flex-1"
              >
                Atribuir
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
    </div>
  );
};
