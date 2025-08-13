
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Users, Dumbbell, Utensils, MessageCircle, DollarSign, Newspaper, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { id: 'overview', label: 'Visão Geral', icon: LayoutDashboard },
  { id: 'alunos', label: 'Alunos', icon: Users },
  { id: 'treinos', label: 'Treinos', icon: Dumbbell },
  { id: 'dietas', label: 'Dietas', icon: Utensils },
  { id: 'chat', label: 'Chat', icon: MessageCircle },
  { id: 'financeiro', label: 'Financeiro', icon: DollarSign },
  { id: 'feed', label: 'Feed', icon: Newspaper },
];

export const PersonalSidebar = ({ activeTab, setActiveTab, isSidebarOpen, setSidebarOpen }) => {
  const handleNavigation = (tabId) => {
    setActiveTab(tabId);
    if (isSidebarOpen) {
      setSidebarOpen(false);
    }
  };

  const sidebarContent = (
    <>
      <div className="flex items-center justify-between p-4 border-b border-border lg:justify-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 gymfy-gradient rounded-lg flex items-center justify-center">
            <img alt="Icone de Personal" className="w-4 h-4 text-white" src="https://images.unsplash.com/photo-1637712181274-e3e268d248f6" />
          </div>
          <span className="font-bold text-xl text-foreground lg:hidden">GYMfy</span>
        </div>
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(false)}>
          <X className="h-6 w-6" />
        </Button>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <Button
            key={item.id}
            variant={activeTab === item.id ? 'secondary' : 'ghost'}
            className="w-full justify-start"
            onClick={() => handleNavigation(item.id)}
          >
            <item.icon className="mr-2 h-4 w-4" />
            {item.label}
          </Button>
        ))}
      </nav>
    </>
  );

  return (
    <>
      <aside className="hidden lg:flex lg:flex-col w-64 bg-background border-r border-border">
        {sidebarContent}
      </aside>

      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 h-full w-64 bg-background z-50 flex flex-col lg:hidden"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
