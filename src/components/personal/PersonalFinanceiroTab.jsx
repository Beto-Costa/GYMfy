
import React from 'react';
import { Button } from '@/components/ui/button';
import { SlidersHorizontal, Download } from 'lucide-react';

const pagamentos = [
  { aluno: 'Ana Silva', valor: 'R$ 150,00', status: 'Pago', data: '15/01/2024' },
  { aluno: 'Carlos Santos', valor: 'R$ 200,00', status: 'Pendente', data: '14/01/2024' },
  { aluno: 'Maria Costa', valor: 'R$ 180,00', status: 'Pago', data: '13/01/2024' }
];

export const PersonalFinanceiroTab = ({ handleFeatureClick }) => {
  return (
    <div className="gymfy-card rounded-lg p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h3 className="text-lg font-semibold text-foreground">
          CRM Financeiro
        </h3>
        <div className="flex space-x-2">
            <Button 
                onClick={() => handleFeatureClick('filter-financial')}
                variant="outline"
                size="sm"
            >
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Filtrar
            </Button>
            <Button 
                onClick={() => handleFeatureClick('export-financial')}
                variant="outline"
                size="sm"
            >
                <Download className="w-4 h-4 mr-2" />
                Exportar
            </Button>
        </div>
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8">
        <div className="text-center p-4 border border-border rounded-lg">
          <p className="text-xl sm:text-2xl font-bold text-green-600 mb-2">R$ 8.450</p>
          <p className="text-xs sm:text-sm text-muted-foreground">Receita Mensal</p>
        </div>
        <div className="text-center p-4 border border-border rounded-lg">
          <p className="text-xl sm:text-2xl font-bold text-primary mb-2">R$ 2.340</p>
          <p className="text-xs sm:text-sm text-muted-foreground">Pendente</p>
        </div>
        <div className="text-center p-4 border border-border rounded-lg">
          <p className="text-xl sm:text-2xl font-bold text-purple-600 mb-2">156</p>
          <p className="text-xs sm:text-sm text-muted-foreground">Alunos Ativos</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
        <h4 className="font-medium text-foreground">Pagamentos Recentes</h4>
        <Button 
          onClick={() => handleFeatureClick('configure-payment')}
          className="gymfy-button w-full sm:w-auto"
        >
          Configurar Pagamentos Recorrentes
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-secondary/50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Aluno
              </th>
              <th className="hidden sm:table-cell px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Valor
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Status
              </th>
              <th className="hidden md:table-cell px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Data
              </th>
            </tr>
          </thead>
          <tbody className="bg-background divide-y divide-border">
            {pagamentos.map((pagamento, index) => (
              <tr key={index}>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-foreground">
                  {pagamento.aluno}
                </td>
                <td className="hidden sm:table-cell px-4 py-4 whitespace-nowrap text-sm text-muted-foreground">
                  {pagamento.valor}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    pagamento.status === 'Pago' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100'
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100'
                  }`}>
                    {pagamento.status}
                  </span>
                </td>
                <td className="hidden md:table-cell px-4 py-4 whitespace-nowrap text-sm text-muted-foreground">
                  {pagamento.data}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
