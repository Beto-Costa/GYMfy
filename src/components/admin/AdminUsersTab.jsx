import React from 'react';
import { Button } from '@/components/ui/button';
import { UserPlus } from 'lucide-react';

export const AdminUsersTab = ({ handleFeatureClick }) => {
  const users = [
    { name: 'João Silva', type: 'Personal', plan: 'Pro', status: 'Ativo' },
    { name: 'Maria Santos', type: 'Aluno', plan: 'N/A', status: 'Ativo' },
    { name: 'Pedro Costa', type: 'Personal', plan: 'Pro', status: 'Inativo' }
  ];

  return (
    <div className="gymfy-card rounded-lg p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h3 className="text-lg font-semibold text-foreground">
          Gerenciar Usuários
        </h3>
        <Button onClick={() => handleFeatureClick('add-user')} className="gymfy-button w-full sm:w-auto">
          <UserPlus className="w-4 h-4 mr-2" />
          Adicionar Usuário
        </Button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-secondary/50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Nome
              </th>
              <th className="hidden sm:table-cell px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Tipo
              </th>
              <th className="hidden md:table-cell px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Plano
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="bg-background divide-y divide-border">
            {users.map((user, index) => (
              <tr key={index}>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-foreground">
                  {user.name}
                </td>
                <td className="hidden sm:table-cell px-4 py-4 whitespace-nowrap text-sm text-muted-foreground">
                  {user.type}
                </td>
                <td className="hidden md:table-cell px-4 py-4 whitespace-nowrap text-sm text-muted-foreground">
                  {user.plan}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    user.status === 'Ativo' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100'
                      : 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                  <button 
                    onClick={() => handleFeatureClick('edit-user')}
                    className="text-primary hover:underline mr-3"
                  >
                    Editar
                  </button>
                  <button 
                    onClick={() => handleFeatureClick('delete-user')}
                    className="text-destructive hover:underline"
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};