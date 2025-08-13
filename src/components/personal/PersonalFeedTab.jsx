
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Plus, Trophy, MessageCircle, Heart, Search, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

const posts = [
  {
    author: 'Você',
    authorType: 'personal',
    time: '2h atrás',
    content: 'Novo treino de HIIT disponível! Quem vai encarar o desafio? 💪',
    likes: 12,
    comments: 3,
    type: 'Anúncio'
  },
  {
    author: 'Ana Silva',
    authorType: 'aluno',
    time: '4h atrás',
    content: 'Consegui fazer meu primeiro pull-up hoje! Obrigada pelo treino personalizado! 🎉',
    likes: 8,
    comments: 5,
    type: 'Conquista'
  }
];

export const PersonalFeedTab = ({ user, handleFeatureClick }) => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="gymfy-card rounded-lg p-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <h3 className="text-lg font-semibold text-foreground">
          Feed Social
        </h3>
        {user.plan === 'Pro' ? (
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 w-full sm:w-auto">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar no feed..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="gymfy-input pl-10 w-full"
              />
            </div>
            <Button onClick={() => handleFeatureClick('filter-feed')} variant="outline" size="sm" className="w-full sm:w-auto">
              <Filter className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Filtrar</span>
            </Button>
            <Button onClick={() => handleFeatureClick('create-post')} className="gymfy-button w-full sm:w-auto">
              <Plus className="w-4 h-4 mr-2" />
              Criar Post
            </Button>
          </div>
        ) : (
          <div className="text-sm text-muted-foreground">
            Disponível no Plano Pro
          </div>
        )}
      </div>

      {user.plan === 'Pro' ? (
        <div className="space-y-6">
          {posts.filter(p => p.content.toLowerCase().includes(searchTerm.toLowerCase())).map((post, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="border border-border rounded-lg p-4"
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-semibold text-sm">
                    {post.author.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-foreground">{post.author}</p>
                  <p className="text-sm text-muted-foreground">{post.time}</p>
                </div>
              </div>
              
              <p className="text-foreground/90 mb-4">{post.content}</p>
              
              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <button 
                  onClick={() => handleFeatureClick('like-post')}
                  className="flex items-center space-x-1 hover:text-red-500 transition-colors"
                >
                  <Heart className="w-4 h-4" />
                  <span>{post.likes}</span>
                </button>
                <button 
                  onClick={() => handleFeatureClick('comment-post')}
                  className="flex items-center space-x-1 hover:text-primary transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{post.comments}</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Trophy className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
          <h4 className="text-lg font-medium text-foreground mb-2">
            Feed Social - Plano Pro
          </h4>
          <p className="text-muted-foreground mb-6">
            Conecte-se com seus alunos através do feed social. Compartilhe conquistas, 
            motivação e crie uma comunidade engajada!
          </p>
          <Button 
            onClick={() => handleFeatureClick('upgrade-plan')}
            className="gymfy-button"
          >
            Fazer Upgrade para Pro
          </Button>
        </div>
      )}
    </div>
  );
};
