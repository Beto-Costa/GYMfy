import React from 'react';
import { BarChart3 } from 'lucide-react';

export const AdminOverviewTab = () => {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="gymfy-card rounded-lg p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Atividade Recente
        </h3>
        <div className="space-y-4 text-sm">
          {[
            'Novo personal cadastrado: João Silva',
            'Plano Pro ativado para Academia Fitness',
            'Relatório mensal gerado',
            '15 novos alunos cadastrados hoje'
          ].map((activity, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
              <span className="text-muted-foreground">{activity}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <div className="gymfy-card rounded-lg p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Crescimento de Usuários
          </h3>
          <div className="h-48 flex items-center justify-center text-muted-foreground/50">
            <BarChart3 className="w-16 h-16" />
          </div>
        </div>

        <div className="gymfy-card rounded-lg p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Receita por Plano
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Plano Básico</span>
              <span className="font-semibold text-foreground">R$ 15.990</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Plano Pro</span>
              <span className="font-semibold text-foreground">R$ 29.680</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};