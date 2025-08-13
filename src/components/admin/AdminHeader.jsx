import React from 'react';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';

export const AdminHeader = ({ user, onLogout }) => {
  return (
    <header className="bg-background shadow-sm border-b sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 gymfy-gradient rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">G</span>
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-semibold text-foreground">
                Painel Admin
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-1 sm:space-x-4">
            <ThemeSwitcher />
            <Button
              variant="ghost"
              size="icon"
              onClick={onLogout}
              className="text-muted-foreground hover:text-foreground"
            >
              <LogOut className="w-5 h-5" />
              <span className="sr-only">Sair</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};