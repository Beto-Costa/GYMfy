import React from 'react';
import { Button } from '@/components/ui/button';

export const AdminPlansTab = ({ handleFeatureClick }) => {
  return (
    <div className="gymfy-card rounded-lg p-4 sm:p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">
        Gerenciar Planos
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div className="border-2 border-primary/20 rounded-lg p-4 sm:p-6">
          <h4 className="text-xl font-semibold text-foreground mb-2">
            Plano Básico
          </h4>
          <p className="text-3xl font-bold text-primary mb-4">R$ 39,99/mês</p>
          <ul className="space-y-2 text-sm text-muted-foreground mb-6">
            <li>• 25 alunos</li>
            <li>• Treinos básicos</li>
            <li>• Biblioteca com 250 vídeos</li>
          </ul>
          <Button 
            onClick={() => handleFeatureClick('edit-plan')}
            variant="outline" 
            className="w-full"
          >
            Editar Plano
          </Button>
        </div>

        <div className="border-2 border-purple-500/20 rounded-lg p-4 sm:p-6">
          <h4 className="text-xl font-semibold text-foreground mb-2">
            Plano Pro
          </h4>
          <p className="text-3xl font-bold text-purple-500 mb-4">R$ 67,00/mês</p>
          <ul className="space-y-2 text-sm text-muted-foreground mb-6">
            <li>• 5000 alunos</li>
            <li>• Acesso total</li>
            <li>• Feed social</li>
            <li>• Chat integrado</li>
            <li>• Biblioteca com +5000 vídeos</li>
            <li>• Gamificação</li>
          </ul>
          <Button 
            onClick={() => handleFeatureClick('edit-plan')}
            variant="outline" 
            className="w-full"
          >
            Editar Plano
          </Button>
        </div>
      </div>
    </div>
  );
};