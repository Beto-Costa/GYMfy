
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragOverlay } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { PersonalHeader } from '@/components/personal/PersonalHeader';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { ArrowLeft, User, Dumbbell as Barbell, Apple, Video, Plus, Trash2, GripVertical } from 'lucide-react';

const availableExercises = [
  { id: 'ex1', name: 'Supino Reto', videoUrl: '' },
  { id: 'ex2', name: 'Agachamento Livre', videoUrl: '' },
  { id: 'ex3', name: 'Levantamento Terra', videoUrl: '' },
  { id: 'ex4', name: 'Remada Curvada', videoUrl: '' },
  { id: 'ex5', name: 'Desenvolvimento Militar', videoUrl: '' }
];

const SortableItem = ({ id, item, onRemove, onVideoUrlChange }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} className="flex items-center space-x-2 bg-secondary p-3 rounded-lg mb-2">
      <div {...attributes} {...listeners} className="cursor-grab p-2">
        <GripVertical className="h-5 w-5 text-muted-foreground" />
      </div>
      <div className="flex-1">
        <p className="font-medium text-foreground">{item.name}</p>
        <input
          type="text"
          placeholder="URL do vídeo (opcional)"
          value={item.videoUrl}
          onChange={(e) => onVideoUrlChange(id, e.target.value)}
          className="gymfy-input text-xs p-1 mt-1"
        />
      </div>
      <Button variant="ghost" size="icon" onClick={() => onRemove(id)}>
        <Trash2 className="h-4 w-4 text-destructive" />
      </Button>
    </div>
  );
};

const AddAlunoPage = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [alunoData, setAlunoData] = useState({
    name: '',
    age: '',
    weight: '',
    chest: '',
    waist: '',
    hips: '',
    objective: '',
  });
  const [workout, setWorkout] = useState([]);
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAlunoData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddExercise = (exercise) => {
    if (workout.find(ex => ex.id === exercise.id)) {
      toast({ title: "Exercício já adicionado", variant: "destructive" });
      return;
    }
    setWorkout(prev => [...prev, { ...exercise, uniqueId: `${exercise.id}-${Date.now()}` }]);
  };

  const handleRemoveExercise = (uniqueId) => {
    setWorkout(prev => prev.filter(ex => ex.uniqueId !== uniqueId));
  };
  
  const handleVideoUrlChange = (uniqueId, url) => {
    setWorkout(prev => prev.map(ex => ex.uniqueId === uniqueId ? { ...ex, videoUrl: url } : ex));
  };

  function handleDragStart(event) {
    const { active } = event;
    setActiveId(active.id);
  }

  function handleDragEnd(event) {
    const { active, over } = event;
    setActiveId(null);
    if (active.id !== over.id) {
      setWorkout((items) => {
        const oldIndex = items.findIndex(item => item.uniqueId === active.id);
        const newIndex = items.findIndex(item => item.uniqueId === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }

  const handleSaveAluno = () => {
    if (!alunoData.name) {
      toast({ title: "Erro", description: "O nome do aluno é obrigatório.", variant: "destructive" });
      return;
    }
    console.log({ alunoData, workout });
    toast({ title: "Aluno Salvo!", description: `${alunoData.name} foi adicionado com sucesso. (Simulação)` });
    navigate('/personal-dashboard?tab=alunos');
  };

  const activeItem = activeId ? workout.find(item => item.uniqueId === activeId) : null;

  return (
    <div className="min-h-screen bg-secondary flex flex-col">
      <PersonalHeader user={user} onLogout={onLogout} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center mb-6">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="mr-2">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-2xl font-bold text-foreground">Adicionar Novo Aluno</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Informações do Aluno */}
              <div className="gymfy-card p-6">
                <h2 className="text-lg font-semibold flex items-center mb-4"><User className="mr-2 h-5 w-5" />Informações do Aluno</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input name="name" value={alunoData.name} onChange={handleInputChange} placeholder="Nome completo" className="gymfy-input md:col-span-2" />
                  <input name="age" value={alunoData.age} onChange={handleInputChange} placeholder="Idade" type="number" className="gymfy-input" />
                  <input name="weight" value={alunoData.weight} onChange={handleInputChange} placeholder="Peso (kg)" type="number" className="gymfy-input" />
                  <input name="chest" value={alunoData.chest} onChange={handleInputChange} placeholder="Tórax (cm)" type="number" className="gymfy-input" />
                  <input name="waist" value={alunoData.waist} onChange={handleInputChange} placeholder="Cintura (cm)" type="number" className="gymfy-input" />
                  <input name="hips" value={alunoData.hips} onChange={handleInputChange} placeholder="Quadril (cm)" type="number" className="gymfy-input" />
                  <textarea name="objective" value={alunoData.objective} onChange={handleInputChange} placeholder="Objetivo do aluno" className="gymfy-input md:col-span-2" rows="3"></textarea>
                </div>
              </div>

              {/* Montagem de Treino */}
              <div className="gymfy-card p-6">
                <h2 className="text-lg font-semibold flex items-center mb-4"><Barbell className="mr-2 h-5 w-5" />Montagem de Treino</h2>
                <div className="min-h-[200px] bg-background/50 p-4 rounded-lg border-dashed border-2 border-border">
                  <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
                    <SortableContext items={workout.map(item => item.uniqueId)} strategy={verticalListSortingStrategy}>
                      {workout.map(item => (
                        <SortableItem key={item.uniqueId} id={item.uniqueId} item={item} onRemove={handleRemoveExercise} onVideoUrlChange={handleVideoUrlChange} />
                      ))}
                    </SortableContext>
                    <DragOverlay>
                      {activeItem ? <div className="flex items-center space-x-2 bg-secondary p-3 rounded-lg shadow-lg"><GripVertical className="h-5 w-5 text-muted-foreground" /><p>{activeItem.name}</p></div> : null}
                    </DragOverlay>
                  </DndContext>
                  {workout.length === 0 && <p className="text-center text-muted-foreground">Arraste exercícios da lista para cá.</p>}
                </div>
              </div>

            </div>

            <div className="lg:col-span-1 space-y-6">
              {/* Biblioteca de Exercícios */}
              <div className="gymfy-card p-6">
                <h3 className="text-md font-semibold mb-4">Biblioteca de Exercícios</h3>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                  {availableExercises.map(ex => (
                    <div key={ex.id} className="flex items-center justify-between bg-secondary p-2 rounded-md">
                      <p className="text-sm font-medium">{ex.name}</p>
                      <Button size="sm" variant="ghost" onClick={() => handleAddExercise(ex)}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Atribuição de Dieta */}
              <div className="gymfy-card p-6">
                <h2 className="text-lg font-semibold flex items-center mb-4"><Apple className="mr-2 h-5 w-5" />Atribuir Dieta</h2>
                <Button variant="outline" className="w-full" onClick={() => toast({ title: "Funcionalidade em desenvolvimento" })}>
                  <Plus className="mr-2 h-4 w-4" /> Selecionar Dieta
                </Button>
                <p className="text-xs text-muted-foreground mt-2">A dieta atribuída ficará visível para o aluno.</p>
              </div>

              {/* Ações */}
              <div className="sticky top-24">
                <Button className="w-full gymfy-button" size="lg" onClick={handleSaveAluno}>
                  Salvar Aluno
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default AddAlunoPage;
