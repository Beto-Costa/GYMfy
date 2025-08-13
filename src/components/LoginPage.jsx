
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Dumbbell, Users, Trophy, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useNavigate } from 'react-router-dom';

const LoginPage = ({ onLogin, userType }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      toast({
        title: "Erro",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive"
      });
      return;
    }

    if (formData.email === 'admin@gymfy.com') {
      onLogin({
        id: 1,
        name: 'Admin',
        email: 'admin@gymfy.com',
        type: 'admin',
        plan: null,
        createdAt: new Date().toISOString()
      }, 'login');
      return;
    }

    const userData = {
      id: Date.now(),
      name: formData.email.split('@')[0],
      email: formData.email,
      type: userType,
      plan: userType === 'personal' ? 'Pro' : null,
      createdAt: new Date().toISOString()
    };

    onLogin(userData, 'login');
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const features = [
    { icon: Dumbbell, title: "Treinos Personalizados", desc: "Biblioteca com +5000 exercícios" },
    { icon: Heart, title: "Dietas Inteligentes", desc: "Planos nutricionais customizados" },
    { icon: Users, title: "Gestão de Alunos", desc: "CRM completo para personais" },
    { icon: Trophy, title: "Gamificação", desc: "Sistema de badges e conquistas" }
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-6 md:p-8">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-sm"
        >
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-16 h-16 mx-auto mb-4 gymfy-gradient rounded-full flex items-center justify-center"
            >
              <Dumbbell className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-3xl font-bold text-foreground mb-2">GYMfy</h1>
            <p className="text-muted-foreground">
              Acesso para {userType === 'aluno' ? 'Aluno' : 'Professor'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">
                E-mail
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="gymfy-input w-full"
                placeholder="seu@email.com"
                required
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-muted-foreground">
                  Senha
                </label>
                <button
                  type="button"
                  onClick={() => navigate('/recuperar-senha')}
                  className="text-primary hover:underline font-medium text-sm"
                >
                  Esqueceu a senha?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="gymfy-input w-full pr-10"
                  placeholder="Sua senha"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <Button type="submit" className="gymfy-button w-full">
              Entrar
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => navigate('/registro')}
              className="text-primary hover:underline font-medium text-sm"
            >
              Não tem conta? Cadastre-se
            </button>
          </div>

          {userType === 'personal' && (
            <div className="mt-8 p-4 gymfy-card rounded-lg">
                <h3 className="font-semibold text-foreground mb-3 text-sm">Nossos Planos para Professores</h3>
                <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Básico</span>
                    <span className="font-medium text-primary">R$ 39,99/mês</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Pro</span>
                    <span className="font-medium text-primary">R$ 67,00/mês</span>
                </div>
                </div>
            </div>
          )}
        </motion.div>
      </div>
      <div className="hidden lg:flex lg:w-1/2 gymfy-gradient items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-white max-w-lg"
        >
          <h2 className="text-3xl font-bold mb-6">
            Transforme sua jornada fitness
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            A plataforma completa para gestão de treinos, dietas e relacionamento personal-aluno.
          </p>
          <div className="space-y-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-start space-x-4"
              >
                <div className="bg-white/20 p-3 rounded-lg">
                  <feature.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-blue-100 text-sm">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
