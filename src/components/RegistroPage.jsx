
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Dumbbell, User, Shield, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useNavigate } from 'react-router-dom';

const RegistroPage = ({ onRegister }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    userType: 'aluno',
    profilePic: null,
  });
  const { toast } = useToast();
  const navigate = useNavigate();

  const validatePassword = (password) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return regex.test(password);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.password) {
      toast({
        title: "Erro de Cadastro",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive"
      });
      return;
    }

    if (!validatePassword(formData.password)) {
      toast({
        title: "Senha inválida",
        description: "A senha deve ter no mínimo 8 caracteres, uma letra maiúscula, um número e um caractere especial.",
        variant: "destructive"
      });
      return;
    }

    const userData = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      type: formData.userType,
      plan: formData.userType === 'personal' ? 'Pro' : null,
      profilePic: formData.profilePic,
      createdAt: new Date().toISOString()
    };

    onRegister(userData);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFeatureClick = () => {
    toast({
        title: "🚧 Funcionalidade em desenvolvimento",
        description: "Esta funcionalidade não está implementada ainda—mas não se preocupe! Você pode solicitá-la no seu próximo prompt! 🚀"
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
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
          <h1 className="text-3xl font-bold text-foreground mb-2">Crie sua Conta</h1>
          <p className="text-muted-foreground">
            Junte-se à comunidade GYMfy e comece sua jornada fitness!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-2">
              <Button type="button" onClick={() => setFormData({...formData, userType: 'aluno'})} variant={formData.userType === 'aluno' ? 'default' : 'outline'} className="flex-1 gymfy-button">
                  <User className="w-4 h-4 mr-2" /> Sou Aluno
              </Button>
              <Button type="button" onClick={() => setFormData({...formData, userType: 'personal'})} variant={formData.userType === 'personal' ? 'default' : 'outline'} className="flex-1 gymfy-button">
                  <Shield className="w-4 h-4 mr-2" /> Sou Professor
              </Button>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1">
              Nome Completo
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="gymfy-input w-full"
              placeholder="Seu nome completo"
              required
            />
          </div>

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
            <label className="block text-sm font-medium text-muted-foreground mb-1">
              Senha
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="gymfy-input w-full pr-10"
                placeholder="Mín. 8 caracteres, 1 maiúscula, 1 número, 1 especial"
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

          <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">
                  Foto de Perfil (Opcional)
              </label>
              <Button type="button" variant="outline" className="w-full" onClick={handleFeatureClick}>
                  <Camera className="w-4 h-4 mr-2" /> Fazer Upload
              </Button>
          </div>

          <Button type="submit" className="gymfy-button w-full">
            Criar Conta
          </Button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => navigate('/login/aluno')}
            className="text-primary hover:underline font-medium text-sm"
          >
            Já tem conta? Entre
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default RegistroPage;