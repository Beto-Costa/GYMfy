
import React from 'react';
import { Button } from '@/components/ui/button';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';
import { Settings } from 'lucide-react';

export const AdminSettingsTab = ({ handleFeatureClick }) => {
  return (
    <div className="gymfy-card rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">
        Configurações do Sistema
      </h3>

      <div className="space-y-6">
        <div className="border-b border-border pb-6">
          <h4 className="font-medium text-foreground mb-4">
            Aparência
          </h4>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">
                Alterar o tema da aplicação
              </p>
            </div>
            <ThemeSwitcher />
          </div>
        </div>

        <div className="border-b border-border pb-6">
          <h4 className="font-medium text-foreground mb-4">
            Configurações Gerais
          </h4>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Notificações por E-mail
                </p>
                <p className="text-sm text-muted-foreground">
                  Receber notificações sobre atividades do sistema
                </p>
              </div>
              <Button 
                onClick={() => handleFeatureClick('email-notifications')}
                variant="outline" 
                size="sm"
              >
                Configurar
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Backup Automático
                </p>
                <p className="text-sm text-muted-foreground">
                  Backup diário dos dados do sistema
                </p>
              </div>
              <Button 
                onClick={() => handleFeatureClick('auto-backup')}
                variant="outline" 
                size="sm"
              >
                Configurar
              </Button>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-medium text-foreground mb-4">
            Ações do Sistema
          </h4>
          <div className="flex space-x-4">
            <Button 
              onClick={() => handleFeatureClick('system-maintenance')}
              variant="outline"
            >
              <Settings className="w-4 h-4 mr-2" />
              Manutenção
            </Button>
            <Button 
              onClick={() => handleFeatureClick('clear-cache')}
              variant="outline"
            >
              Limpar Cache
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
