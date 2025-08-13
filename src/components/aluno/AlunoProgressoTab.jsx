import React from 'react';
import { BarChart3, Target } from 'lucide-react';

export const AlunoProgressoTab = () => {
  return (
    <div className="space-y-6">
      <div className="gymfy-card rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          Gráficos de Evolução
        </h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="text-center p-8 border border-gray-200 dark:border-gray-700 rounded-lg">
            <BarChart3 className="w-16 h-16 text-blue-500 mx-auto mb-4" />
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
              Progresso de Peso
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Acompanhe sua evolução de peso ao longo do tempo
            </p>
          </div>

          <div className="text-center p-8 border border-gray-200 dark:border-gray-700 rounded-lg">
            <Target className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
              Frequência de Treinos
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Visualize sua consistência nos treinos
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="gymfy-card rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Métricas Pessoais
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-300">Peso Atual</span>
              <span className="font-semibold text-gray-900 dark:text-white">75.2 kg</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-300">Meta de Peso</span>
              <span className="font-semibold text-gray-900 dark:text-white">70.0 kg</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-300">IMC</span>
              <span className="font-semibold text-gray-900 dark:text-white">23.4</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-300">% Gordura</span>
              <span className="font-semibold text-gray-900 dark:text-white">15.8%</span>
            </div>
          </div>
        </div>

        <div className="gymfy-card rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recordes Pessoais
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-300">Supino</span>
              <span className="font-semibold text-gray-900 dark:text-white">80 kg</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-300">Agachamento</span>
              <span className="font-semibold text-gray-900 dark:text-white">120 kg</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-300">Levantamento Terra</span>
              <span className="font-semibold text-gray-900 dark:text-white">140 kg</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-300">Corrida (5km)</span>
              <span className="font-semibold text-gray-900 dark:text-white">22:30</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};