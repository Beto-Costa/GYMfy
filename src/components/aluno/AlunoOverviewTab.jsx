
import React from 'react';
import { Button } from '@/components/ui/button';
import { Play, Dumbbell, CheckCircle, Clock } from 'lucide-react';

const badges = [
  { name: 'Primeira Semana', icon: '🏆', earned: true, description: 'Complete 7 dias consecutivos' },
  { name: 'Consistente', icon: '⭐', earned: true, description: 'Complete 20 treinos' },
  { name: 'Guerreiro', icon: '💪', earned: true, description: 'Complete um treino avançado' }
];

export const AlunoOverviewTab = ({ handleFeatureClick }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
      <div className="gymfy-card rounded-lg p-4 sm:p-6 lg:col-span-2">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Próximo Treino
        </h3>
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-4">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
            <Dumbbell className="w-6 h-6 text-primary-foreground" />
          </div>
          <div className='flex-1'>
            <h4 className="font-semibold text-foreground">
              Treino de Peito e Tríceps
            </h4>
            <p className="text-sm text-muted-foreground">
              8 exercícios • 45 minutos
            </p>
          </div>
           <Button 
            onClick={() => handleFeatureClick('start-workout')}
            className="gymfy-button w-full sm:w-auto"
          >
            <Play className="w-4 h-4 mr-2" />
            Iniciar Treino
          </Button>
        </div>
      </div>

      <div className="gymfy-card rounded-lg p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Progresso Semanal
        </h3>
        <div className="space-y-3">
          {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((day, index) => (
            <div key={day} className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{day}</span>
              <div className="flex items-center space-x-2">
                {index < 5 ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <Clock className="w-5 h-5 text-muted-foreground/50" />
                )}
                <span className="hidden sm:inline text-sm font-medium text-foreground">
                  {index < 5 ? 'Concluído' : 'Pendente'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="gymfy-card rounded-lg p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Últimas Conquistas
        </h3>
        <div className="space-y-3">
          {badges.filter(badge => badge.earned).slice(0, 3).map((badge, index) => (
            <div key={index} className="flex items-center space-x-3">
              <span className="text-2xl">{badge.icon}</span>
              <div>
                <p className="font-medium text-foreground text-sm">{badge.name}</p>
                <p className="text-xs text-muted-foreground">{badge.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="gymfy-card rounded-lg p-4 sm:p-6 lg:col-span-2">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Resumo Nutricional
        </h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground text-sm">Calorias</span>
            <span className="font-semibold text-foreground">1.850 / 2.200</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '84%' }}></div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-muted-foreground">Proteínas</p>
              <p className="font-semibold text-foreground">120g</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Carbs</p>
              <p className="font-semibold text-foreground">180g</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Gorduras</p>
              <p className="font-semibold text-foreground">65g</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
