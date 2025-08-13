
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { AdminStats } from '@/components/admin/AdminStats';
import { AdminOverviewTab } from '@/components/admin/AdminOverviewTab';
import { AdminUsersTab } from '@/components/admin/AdminUsersTab';
import { AdminPlansTab } from '@/components/admin/AdminPlansTab';
import { AdminReportsTab } from '@/components/admin/AdminReportsTab';
import { AdminSettingsTab } from '@/components/admin/AdminSettingsTab';

const AdminDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const { toast } = useToast();

  const handleFeatureClick = (feature) => {
    toast({
      title: "🚧 Funcionalidade em desenvolvimento",
      description: "Esta funcionalidade não está implementada ainda—mas não se preocupe! Você pode solicitá-la no seu próximo prompt! 🚀"
    });
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'users':
        return <AdminUsersTab handleFeatureClick={handleFeatureClick} />;
      case 'plans':
        return <AdminPlansTab handleFeatureClick={handleFeatureClick} />;
      case 'reports':
        return <AdminReportsTab handleFeatureClick={handleFeatureClick} />;
      case 'settings':
        return <AdminSettingsTab handleFeatureClick={handleFeatureClick} />;
      case 'overview':
      default:
        return <AdminOverviewTab />;
    }
  };

  return (
    <div className="min-h-screen bg-secondary">
      <AdminHeader user={user} onLogout={onLogout} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <AdminStats />
        
        <div className="mb-4 sm:mb-6">
          <div className="sm:hidden">
            <select
              id="tabs"
              name="tabs"
              className="gymfy-input block w-full"
              defaultValue={activeTab}
              onChange={(e) => setActiveTab(e.target.value)}
            >
              <option value="overview">Visão Geral</option>
              <option value="users">Usuários</option>
              <option value="plans">Planos</option>
              <option value="reports">Relatórios</option>
              <option value="settings">Configurações</option>
            </select>
          </div>
          <div className="hidden sm:block">
            <nav className="flex space-x-4 border-b border-border">
              {[
                { id: 'overview', label: 'Visão Geral' },
                { id: 'users', label: 'Usuários' },
                { id: 'plans', label: 'Planos' },
                { id: 'reports', label: 'Relatórios' },
                { id: 'settings', label: 'Configurações' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-3 px-1 whitespace-nowrap border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {renderTabContent()}
        </motion.div>
      </main>
    </div>
  );
};

export default AdminDashboard;