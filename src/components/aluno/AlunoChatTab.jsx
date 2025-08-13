
import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { MessageCircle, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const initialMessages = [
  { id: 1, text: 'Oi! Como foi o treino de hoje?', sender: 'personal' },
  { id: 2, text: 'Foi ótimo! Consegui aumentar a carga no supino.', sender: 'aluno' },
  { id: 3, text: 'Parabéns! 🎉 Isso é um ótimo progresso. Continue assim!', sender: 'personal' },
];

export const AlunoChatTab = ({ handleFeatureClick }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    const storedMessages = JSON.parse(localStorage.getItem('aluno_chat')) || initialMessages;
    setMessages(storedMessages);
  }, []);

  useEffect(() => {
    localStorage.setItem('aluno_chat', JSON.stringify(messages));
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim() === '') return;

    const userMessage = {
      id: Date.now(),
      text: newMessage,
      sender: 'aluno',
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');

    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: 'Entendido! Vou verificar e te retorno.',
        sender: 'personal',
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  return (
    <div className="gymfy-card rounded-lg p-4 sm:p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">
        Chat com Personal
      </h3>

      <div className="border border-border rounded-lg h-[60vh] flex flex-col">
        <div className="p-4 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-semibold text-sm">PT</span>
              </div>
              <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-background" />
            </div>
            <div>
              <h4 className="font-medium text-foreground">Personal Trainer</h4>
              <p className="text-sm text-muted-foreground">Online</p>
            </div>
          </div>
        </div>
        
        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
          <AnimatePresence>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`flex ${msg.sender === 'aluno' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`chat-bubble ${msg.sender === 'aluno' ? 'sent' : 'received'}`}>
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
      </div>
    </div>
  );
};
