
import React from 'react';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';

export const PersonalHeader = ({ user, onLogout, children }) => {
  return (
    <header className="bg-background shadow-sm border-b sticky top-0 z-10">
      <div className="max-w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            {children}
            <div className="hidden lg:flex items-center space-x-3">
              <div className="w-8 h-8 gymfy-gradient rounded-lg flex items-center justify-center">
                <img  alt="Icone de Personal" className="w-4 h-4 text-white" src="https://images.unsplash.com/photo-1637712181274-e3e268d248f6" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-semibold text-foreground">
                  Personal
                </h1>
                <p className="hidden sm:block text-sm text-muted-foreground">
                  {user.name} - Plano {user.plan || 'Básico'}
                </p>
              </div>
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
