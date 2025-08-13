
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useNavigate } from 'react-router-dom';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Erro",
        description: "Por favor, insira seu e-mail.",
        variant: "destructive"
      });
      return;
    }
    
    toast({
      title: "Link Enviado!",
      description: "Um link para redefinir sua senha foi enviado para seu e-mail (simulação).",
    });

    setTimeout(() => {
        navigate('/login/aluno');
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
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
          <h1 className="text-3xl font-bold text-foreground mb-2">Recuperar Senha</h1>
          <p className="text-muted-foreground">
            Insira seu e-mail para receber o link de recuperação.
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="gymfy-input w-full"
              placeholder="seu@email.com"
              required
            />
          </div>

          <Button type="submit" className="gymfy-button w-full">
            Enviar Link
          </Button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => navigate(-1)}
            className="text-primary hover:underline font-medium text-sm inline-flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Voltar
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPasswordPage;
