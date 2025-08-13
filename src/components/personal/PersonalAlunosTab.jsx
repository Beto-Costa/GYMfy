
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Search, Plus, MessageCircle, SlidersHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNavigate } from 'react-router-dom';

const alunos = [
  { id: 1, name: 'Ana Silva', status: 'Ativo', lastWorkout: '2 dias atrás', progress: 85, plan: 'Pro' },
  { id: 2, name: 'Carlos Santos', status: 'Ativo', lastWorkout: '1 dia atrás', progress: 92, plan: 'Básico' },
  { id: 3, name: 'Maria Costa', status: 'Inativo', lastWorkout: '1 semana atrás', progress: 45, plan: 'Pro' },
  { id: 4, name: 'João Oliveira', status: 'Ativo', lastWorkout: 'Hoje', progress: 78, plan: 'Plus' }
];

export const PersonalAlunosTab = ({ handleFeatureClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    status: { Ativo: false, Inativo: false },
    plan: { Pro: false, Plus: false, Básico: false }
  });
  const navigate = useNavigate();

  const handleFilterChange = (type, value) => {
    setFilters(prev => ({
      ...prev,
      [type]: {
        ...prev[type],
        [value]: !prev[type][value]
      }
    }));
  };

  const filteredAlunos = alunos.filter(aluno => {
    const searchMatch = aluno.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const activeStatusFilters = Object.keys(filters.status).filter(key => filters.status[key]);
    const statusMatch = activeStatusFilters.length === 0 || activeStatusFilters.includes(aluno.status);
    
    const activePlanFilters = Object.keys(filters.plan).filter(key => filters.plan[key]);
    const planMatch = activePlanFilters.length === 0 || activePlanFilters.includes(aluno.plan);

    return searchMatch && statusMatch && planMatch;
  });

  return (
    <div className="gymfy-card rounded-lg p-4 sm:p-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
        <h3 className="text-lg font-semibold text-foreground w-full md:w-auto">
          Gerenciar Alunos
        </h3>
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 w-full md:w-auto">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por nome..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="gymfy-input pl-10 w-full"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="w-full sm:w-auto">
                <SlidersHorizontal className="mr-2 h-4 w-4" /> Filtros
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>Status</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem checked={filters.status.Ativo} onCheckedChange={() => handleFilterChange('status', 'Ativo')}>Ativo</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={filters.status.Inativo} onCheckedChange={() => handleFilterChange('status', 'Inativo')}>Inativo</DropdownMenuCheckboxItem>
              
              <DropdownMenuLabel>Plano</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem checked={filters.plan.Pro} onCheckedChange={() => handleFilterChange('plan', 'Pro')}>Pro</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={filters.plan.Plus} onCheckedChange={() => handleFilterChange('plan', 'Plus')}>Plus</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={filters.plan.Básico} onCheckedChange={() => handleFilterChange('plan', 'Básico')}>Básico</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button onClick={() => navigate('/personal-dashboard/adicionar-aluno')} className="gymfy-button w-full sm:w-auto">
            <Plus className="w-4 h-4 mr-2" />
            Adicionar
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredAlunos.map((aluno) => (
          <motion.div
            key={aluno.id}
            whileHover={{ scale: 1.02 }}
            className="gymfy-card rounded-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">
                  {aluno.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                aluno.status === 'Ativo' 
                  ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100'
                  : 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100'
              }`}>
                {aluno.status}
              </span>
            </div>
            
            <h4 className="font-semibold text-foreground mb-1">
              {aluno.name}
            </h4>
            <p className="text-xs text-primary mb-2 font-medium">{aluno.plan}</p>
            <p className="text-sm text-muted-foreground mb-4">
              Último treino: {aluno.lastWorkout}
            </p>
            
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Progresso</span>
                <span className="font-medium text-foreground">{aluno.progress}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${aluno.progress}%` }}
                ></div>
              </div>
            </div>

            <div className="flex space-x-2">
              <Button 
                onClick={() => handleFeatureClick('view-student')}
                variant="outline" 
                size="sm" 
                className="flex-1"
              >
                Ver Perfil
              </Button>
              <Button 
                onClick={() => handleFeatureClick('chat-student')}
                size="sm" 
                className="gymfy-button"
              >
                <MessageCircle className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
