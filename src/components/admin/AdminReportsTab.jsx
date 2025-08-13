
import React from 'react';
import { Button } from '@/components/ui/button';
import { Download, BarChart3, Users, CreditCard } from 'lucide-react';

export const AdminReportsTab = ({ handleFeatureClick }) => {
  return (
    <div className="gymfy-card rounded-lg p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h3 className="text-lg font-semibold text-foreground">
          Relatórios
        </h3>
        <Button onClick={() => handleFeatureClick('export-csv')} className="gymfy-button w-full sm:w-auto">
          <Download className="w-4 h-4 mr-2" />
          Exportar CSV
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="text-center p-4 sm:p-6 border border-border rounded-lg">
          <BarChart3 className="w-12 h-12 text-primary mx-auto mb-4" />
          <h4 className="font-semibold text-foreground mb-2">
            Relatório Mensal
          </h4>
          <p className="text-sm text-muted-foreground mb-4">
            Métricas completas do mês
          </p>
          <Button 
            onClick={() => handleFeatureClick('monthly-report')}
            variant="outline" 
            size="sm"
          >
            Gerar
          </Button>
        </div>

        <div className="text-center p-4 sm:p-6 border border-border rounded-lg">
          <Users className="w-12 h-12 text-green-500 mx-auto mb-4" />
          <h4 className="font-semibold text-foreground mb-2">
            Relatório de Usuários
          </h4>
          <p className="text-sm text-muted-foreground mb-4">
            Análise de crescimento
          </p>
          <Button 
            onClick={() => handleFeatureClick('users-report')}
            variant="outline" 
            size="sm"
          >
            Gerar
          </Button>
        </div>

        <div className="text-center p-4 sm:p-6 border border-border rounded-lg">
          <CreditCard className="w-12 h-12 text-purple-500 mx-auto mb-4" />
          <h4 className="font-semibold text-foreground mb-2">
            Relatório Financeiro
          </h4>
          <p className="text-sm text-muted-foreground mb-4">
            Receitas e pagamentos
          </p>
          <Button 
            onClick={() => handleFeatureClick('financial-report')}
            variant="outline" 
            size="sm"
          >
            Gerar
          </Button>
        </div>
      </div>
    </div>
  );
};