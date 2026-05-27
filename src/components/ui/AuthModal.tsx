import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Eye, EyeOff, UtensilsCrossed, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';

type Tab = 'login' | 'register';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const { login, register, isPending } = useAuth();
  const [tab, setTab] = useState<Tab>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    if (isOpen) {
      setError('');
      setSuccess('');
      setName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
    }
  }, [isOpen, tab]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email || !password) {
      setError('Semua field harus diisi');
      return;
    }

    const result = await login(email, password);
    if (result.success) {
      setSuccess('Login berhasil!');
      setTimeout(onClose, 800);
    } else {
      setError(result.error || 'Login gagal');
    }
  };

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !email || !password || !confirmPassword) {
      setError('Semua field harus diisi');
      return;
    }

    if (password.length < 6) {
      setError('Password minimal 6 karakter');
      return;
    }

    if (password !== confirmPassword) {
      setError('Password tidak cocok');
      return;
    }

    const result = await register(name, email, password);
    if (result.success) {
      setSuccess('Registrasi berhasil!');
      setTimeout(onClose, 800);
    } else {
      setError(result.error || 'Registrasi gagal');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative w-full max-w-md bg-secondary-black border border-primary-gold/20 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-secondary-white/60 hover:text-primary-gold transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="pt-10 pb-6 px-8 text-center">
              <UtensilsCrossed className="w-10 h-10 text-primary-gold mx-auto mb-3" />
              <h2 className="font-serif text-2xl text-primary-gold">
                {tab === 'login' ? 'Selamat Datang Kembali' : 'Daftar Akun Baru'}
              </h2>
              <p className="text-secondary-white/60 text-sm mt-1">
                {tab === 'login'
                  ? 'Masuk ke akun Mie Ayam Premium Anda'
                  : 'Buat akun untuk reservasi lebih mudah'}
              </p>
            </div>

            {/* Tab Switcher */}
            <div className="flex mx-8 mb-6 bg-secondary-black/60 border border-primary-gold/20 rounded-lg p-1">
              <button
                onClick={() => { setTab('login'); setError(''); setSuccess(''); }}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                  tab === 'login'
                    ? 'bg-primary-gold text-secondary-black'
                    : 'text-secondary-white/60 hover:text-secondary-white'
                }`}
              >
                Masuk
              </button>
              <button
                onClick={() => { setTab('register'); setError(''); setSuccess(''); }}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                  tab === 'register'
                    ? 'bg-primary-gold text-secondary-black'
                    : 'text-secondary-white/60 hover:text-secondary-white'
                }`}
              >
                Daftar
              </button>
            </div>

            {/* Form */}
            <form onSubmit={tab === 'login' ? handleLogin : handleRegister} className="px-8 pb-8 space-y-4">
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-sm text-center bg-red-400/10 border border-red-400/20 rounded-lg py-2"
                >
                  {error}
                </motion.p>
              )}
              {success && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-green-400 text-sm text-center bg-green-400/10 border border-green-400/20 rounded-lg py-2"
                >
                  {success}
                </motion.p>
              )}

              {tab === 'register' && (
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-white/40" />
                  <input
                    type="text"
                    placeholder="Nama Lengkap"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-secondary-white/5 border border-secondary-white/10 rounded-lg py-3 pl-10 pr-4 text-secondary-white placeholder:text-secondary-white/30 focus:outline-none focus:border-primary-gold/50 transition-colors text-sm"
                  />
                </div>
              )}

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-white/40" />
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-secondary-white/5 border border-secondary-white/10 rounded-lg py-3 pl-10 pr-4 text-secondary-white placeholder:text-secondary-white/30 focus:outline-none focus:border-primary-gold/50 transition-colors text-sm"
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-white/40" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-secondary-white/5 border border-secondary-white/10 rounded-lg py-3 pl-10 pr-10 text-secondary-white placeholder:text-secondary-white/30 focus:outline-none focus:border-primary-gold/50 transition-colors text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-white/40 hover:text-primary-gold transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {tab === 'register' && (
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-white/40" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Konfirmasi Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-secondary-white/5 border border-secondary-white/10 rounded-lg py-3 pl-10 pr-10 text-secondary-white placeholder:text-secondary-white/30 focus:outline-none focus:border-primary-gold/50 transition-colors text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-white/40 hover:text-primary-gold transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              )}

              <Button type="submit" variant="primary" className="w-full mt-2" disabled={isPending}>
                {isPending ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {tab === 'login' ? 'Memproses...' : 'Mendaftarkan...'}
                  </span>
                ) : (
                  tab === 'login' ? 'Masuk' : 'Daftar'
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
