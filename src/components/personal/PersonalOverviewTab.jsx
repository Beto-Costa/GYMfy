import React from 'react';

const alunos = [
  { id: 1, name: 'Ana Silva', status: 'Ativo', lastWorkout: '2 dias atrás', progress: 85 },
  { id: 2, name: 'Carlos Santos', status: 'Ativo', lastWorkout: '1 dia atrás', progress: 92 },
  { id: 3, name: 'Maria Costa', status: 'Inativo', lastWorkout: '1 semana atrás', progress: 45 },
];

export const PersonalOverviewTab = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
      <div className="gymfy-card rounded-lg p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Atividade Recente
        </h3>
        <div className="space-y-4 text-sm">
          {[
            'Ana Silva completou treino de peito',
            'Carlos Santos marcou presença',
            'Nova dieta criada para Maria Costa',
            'João Oliveira conquistou badge "Consistente"'
          ].map((activity, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
              <span className="text-muted-foreground">{activity}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="gymfy-card rounded-lg p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Progresso dos Alunos
        </h3>
        <div className="space-y-4">
          {alunos.slice(0, 3).map((aluno) => (
            <div key={aluno.id} className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground text-sm">{aluno.name}</p>
                <p className="text-xs text-muted-foreground">{aluno.lastWorkout}</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-16 progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${aluno.progress}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  {aluno.progress}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};