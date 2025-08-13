
import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const alunos = [
  { id: 1, name: 'Ana Silva', online: true },
  { id: 2, name: 'Carlos Santos', online: false },
  { id: 3, name: 'Maria Costa', online: true },
  { id: 4, name: 'João Oliveira', online: false }
];

const initialMessages = {
  1: [
    { id: 1, text: 'Oi! Tenho uma dúvida sobre o exercício de agachamento.', sender: 'aluno' },
    { id: 2, text: 'Oi Ana! Claro, me fala qual é sua dúvida.', sender: 'personal' },
    { id: 3, text: 'Estou sentindo um desconforto no joelho. É normal?', sender: 'aluno' },
  ],
  2: [{ id: 1, text: 'Olá! Tudo certo com o treino?', sender: 'personal' }],
  3: [{ id: 1, text: 'Oi, pode me ajudar com a dieta?', sender: 'aluno' }],
  4: [],
};

export const PersonalChatTab = ({ user, handleFeatureClick }) => {
  const [selectedAluno, setSelectedAluno] = useState(alunos[0]);
  const [messages, setMessages] = useState({});
  const [newMessage, setNewMessage] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    const storedMessages = JSON.parse(localStorage.getItem('personal_chat')) || initialMessages;
    setMessages(storedMessages);
  }, []);

  useEffect(() => {
    localStorage.setItem('personal_chat', JSON.stringify(messages));
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim() === '' || !selectedAluno) return;

    const userMessage = {
      id: Date.now(),
      text: newMessage,
      sender: 'personal',
    };

    setMessages(prev => ({
      ...prev,
      [selectedAluno.id]: [...(prev[selectedAluno.id] || []), userMessage]
    }));
    setNewMessage('');
  };

  return (
    <div className="gymfy-card rounded-lg p-4 sm:p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">
        Chat com Alunos
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[70vh]">
        <div className="lg:col-span-1 border border-border rounded-lg p-2 flex flex-col">
          <h4 className="font-medium text-foreground p-2 mb-2">Conversas</h4>
          <div className="space-y-2 overflow-y-auto">
            {alunos.map((aluno) => (
              <div 
                key={aluno.id}
                className={`p-3 rounded-lg border-2 cursor-pointer transition-colors ${selectedAluno?.id === aluno.id ? 'border-primary bg-primary/10' : 'border-transparent hover:bg-accent'}`}
                onClick={() => setSelectedAluno(aluno)}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-primary-foreground text-sm font-semibold">
                        {aluno.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    {aluno.online && <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-background" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm">
                      {aluno.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {aluno.online ? 'Online' : 'Offline'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 border border-border rounded-lg flex flex-col">
          {selectedAluno ? (
            <>
              <div className="p-4 border-b border-border">
                <h4 className="font-medium text-foreground">{selectedAluno.name}</h4>
              </div>
              
              <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                <AnimatePresence>
                  {(messages[selectedAluno.id] || []).map((msg) => (
                    <motion.div
                      key={msg.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={`flex ${msg.sender === 'personal' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`chat-bubble ${msg.sender === 'personal' ? 'sent' : 'received'}`}>
                        <p className="text-sm">{msg.text}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <div ref={chatEndRef} />
              </div>

              <div className="p-4 border-t border-border bg-background/80 backdrop-blur-sm">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Digite sua mensagem..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="gymfy-input flex-1"
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <Button onClick={handleSendMessage} className="gymfy-button">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground p-4 text-center">
              Selecione uma conversa para começar
            </div>
          )}
        </div>
      </div>

      {user.plan !== 'Pro' && (
        <div className="mt-6 p-4 bg-primary/10 rounded-lg border border-primary/20">
          <p className="text-primary text-sm">
            💡 Upgrade para o Plano Pro para ter acesso ao chat integrado com WhatsApp!
          </p>
        </div>
      )}
    </div>
  );
};