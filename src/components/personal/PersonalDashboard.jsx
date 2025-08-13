
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import { PersonalHeader } from '@/components/personal/PersonalHeader';
import { PersonalStats } from '@/components/personal/PersonalStats';
import { PersonalOverviewTab } from '@/components/personal/PersonalOverviewTab';
import { PersonalAlunosTab } from '@/components/personal/PersonalAlunosTab';
import { PersonalTreinosTab } from '@/components/personal/PersonalTreinosTab';
import { PersonalDietasTab } from '@/components/personal/PersonalDietasTab';
import { PersonalChatTab } from '@/components/personal/PersonalChatTab';
import { PersonalFinanceiroTab } from '@/components/personal/PersonalFinanceiroTab';
import { PersonalFeedTab } from '@/components/personal/PersonalFeedTab';
import { PersonalSidebar } from '@/components/personal/PersonalSidebar';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const PersonalDashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const handleFeatureClick = (feature) => {
    if (feature === 'add-student') {
      navigate('/personal-dashboard/adicionar-aluno');
      return;
    }
    toast({
      title: "🚧 Funcionalidade em desenvolvimento",
      description: "Esta funcionalidade não está implementada ainda—mas não se preocupe! Você pode solicitá-la no seu próximo prompt! 🚀"
    });
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'alunos':
        return <PersonalAlunosTab handleFeatureClick={handleFeatureClick} />;
      case 'treinos':
        return <PersonalTreinosTab user={user} handleFeatureClick={handleFeatureClick} />;
      case 'dietas':
        return <PersonalDietasTab handleFeatureClick={handleFeatureClick} />;
      case 'chat':
        return <PersonalChatTab user={user} handleFeatureClick={handleFeatureClick} />;
      case 'financeiro':
        return <PersonalFinanceiroTab handleFeatureClick={handleFeatureClick} />;
      case 'feed':
        return <PersonalFeedTab user={user} handleFeatureClick={handleFeatureClick} />;
      case 'overview':
      default:
        return <PersonalOverviewTab />;
    }
  };

  return (
    <div className="min-h-screen bg-secondary flex">
      <PersonalSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isSidebarOpen={isSidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="flex-1 flex flex-col">
        <PersonalHeader user={user} onLogout={onLogout}>
           <Button 
            variant="ghost" 
            size="icon" 
            className="lg:hidden"
            onClick={() => setSidebarOpen(!isSidebarOpen)}
          >
            <Menu className="h-6 w-6" />
          </Button>
        </PersonalHeader>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <PersonalStats user={user} />
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 sm:mt-6"
          >
            {renderTabContent()}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default PersonalDashboard;
