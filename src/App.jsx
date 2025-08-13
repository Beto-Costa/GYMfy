
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/components/ui/use-toast';
import HomePage from '@/components/HomePage';
import LoginPage from '@/components/LoginPage';
import RegistroPage from '@/components/RegistroPage';
import AdminDashboard from '@/components/admin/AdminDashboard';
import PersonalDashboard from '@/components/personal/PersonalDashboard';
import AlunoDashboard from '@/components/aluno/AlunoDashboard';
import { ThemeProvider } from '@/components/ThemeProvider';
import ForgotPasswordPage from '@/components/ForgotPasswordPage';
import AddAlunoPage from '@/components/personal/AddAlunoPage';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const savedUser = localStorage.getItem('gymfy_user');
    let user = null;

    if (savedUser) {
      try {
        user = JSON.parse(savedUser);
        if (user && user.token && new Date(user.token.expires) < new Date()) {
          toast({
            title: "Sessão Expirada",
            description: "Sua sessão expirou. Por favor, faça login novamente.",
            variant: "destructive"
          });
          handleLogout(false);
          user = null;
        } else {
          setCurrentUser(user);
        }
      } catch (error) {
        console.error('Erro ao carregar usuário:', error);
        localStorage.removeItem('gymfy_user');
        setCurrentUser(null);
        navigate('/', { replace: true });
      }
    }

    if (!user) {
      const allowedPaths = ['/', '/registro', '/login/aluno', '/login/personal', '/recuperar-senha'];
      if (!allowedPaths.some(path => location.pathname.startsWith(path))) {
        navigate('/', { replace: true });
      }
    } else {
      const authPaths = ['/', '/registro', '/recuperar-senha'];
      if (authPaths.includes(location.pathname) || location.pathname.startsWith('/login')) {
         navigate(`/${user.type}-dashboard`, { replace: true });
      }
    }
    setIsLoading(false);
  }, [location.pathname]);

  const handleAuthAction = (userData, action) => {
    const expirationDate = new Date();
    expirationDate.setHours(expirationDate.getHours() + 1);

    const userWithToken = {
      ...userData,
      token: {
        value: `fake-jwt-token-${Date.now()}`,
        expires: expirationDate.toISOString(),
      },
    };

    setCurrentUser(userWithToken);
    localStorage.setItem('gymfy_user', JSON.stringify(userWithToken));
    toast({
      title: action === 'login' ? "Login realizado com sucesso!" : "Cadastro realizado com sucesso!",
      description: `Bem-vindo(a), ${userData.name}!`,
    });
    navigate(`/${userData.type}-dashboard`);
  };

  const handleLogout = (showToast = true) => {
    setCurrentUser(null);
    localStorage.removeItem('gymfy_user');
    if (showToast) {
      toast({
        title: "Logout realizado",
        description: "Até logo!",
      });
    }
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <ThemeProvider storageKey="gymfy-ui-theme">
      <div className="min-h-screen bg-background">
        <Helmet>
          <title>GYMfy - Gestão Completa de Treinos e Dietas</title>
          <meta name="description" content="Plataforma completa para gestão de treinos e relacionamento personal-aluno." />
        </Helmet>
        
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/registro" element={<RegistroPage onRegister={(userData) => handleAuthAction(userData, 'register')} />} />
            <Route path="/recuperar-senha" element={<ForgotPasswordPage />} />
            <Route path="/login/aluno" element={<LoginPage onLogin={(userData) => handleAuthAction(userData, 'login')} userType="aluno" />} />
            <Route path="/login/personal" element={<LoginPage onLogin={(userData) => handleAuthAction(userData, 'login')} userType="personal" />} />
            
            {currentUser?.type === 'aluno' && (
              <Route path="/aluno-dashboard" element={<AlunoDashboard user={currentUser} onLogout={handleLogout} />} />
            )}
            {currentUser?.type === 'personal' && (
              <>
                <Route path="/personal-dashboard" element={<PersonalDashboard user={currentUser} onLogout={handleLogout} />} />
                <Route path="/personal-dashboard/adicionar-aluno" element={<AddAlunoPage user={currentUser} onLogout={handleLogout} />} />
              </>
            )}
            {currentUser?.type === 'admin' && (
              <Route path="/admin-dashboard" element={<AdminDashboard user={currentUser} onLogout={handleLogout} />} />
            )}
          </Routes>
        </AnimatePresence>

        <Toaster />
      </div>
    </ThemeProvider>
  );
}

export default App;
