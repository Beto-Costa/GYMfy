import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import { AlunoHeader } from '@/components/aluno/AlunoHeader';
import { AlunoOverviewTab } from '@/components/aluno/AlunoOverviewTab';
import { AlunoTreinosTab } from '@/components/aluno/AlunoTreinosTab';
import { AlunoProgressoTab } from '@/components/aluno/AlunoProgressoTab';
import { AlunoDietaTab } from '@/components/aluno/AlunoDietaTab';
import { AlunoBadgesTab } from '@/components/aluno/AlunoBadgesTab';
import { AlunoChatTab } from '@/components/aluno/AlunoChatTab';
import { AlunoSidebar } from '@/components/aluno/AlunoSidebar';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AlunoDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const { toast } = useToast();

  const handleFeatureClick = (feature) => {
    toast({
      title: "🚧 Funcionalidade em desenvolvimento",
      description: "Esta funcionalidade não está implementada ainda—mas não se preocupe! Você pode solicitá-la no seu próximo prompt! 🚀"
    });
  };
  
  const renderTabContent = () => {
    switch (activeTab) {
      case 'treinos':
        return <AlunoTreinosTab handleFeatureClick={handleFeatureClick} />;
      case 'progresso':
        return <AlunoProgressoTab />;
      case 'dieta':
        return <AlunoDietaTab handleFeatureClick={handleFeatureClick} />;
      case 'badges':
        return <AlunoBadgesTab />;
      case 'chat':
        return <AlunoChatTab handleFeatureClick={handleFeatureClick} />;
      case 'overview':
      default:
        return <AlunoOverviewTab handleFeatureClick={handleFeatureClick} />;
    }
  };

  return (
    <div className="min-h-screen bg-secondary flex">
      <AlunoSidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isSidebarOpen={isSidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="flex-1 flex flex-col">
        <AlunoHeader user={user} onLogout={onLogout}>
          <Button 
            variant="ghost" 
            size="icon" 
            className="lg:hidden"
            onClick={() => setSidebarOpen(!isSidebarOpen)}
          >
            <Menu className="h-6 w-6" />
          </Button>
        </AlunoHeader>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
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
    </div>
  );
};

export default AlunoDashboard;