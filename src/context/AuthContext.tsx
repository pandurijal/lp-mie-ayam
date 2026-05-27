import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { supabase } from '@/lib/supabase';
import { AuthError } from '@supabase/supabase-js';

interface User {
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isPending: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

function parseError(err: AuthError | Error | unknown): string {
  if (err instanceof AuthError) {
    if (err.message.includes('Invalid login credentials')) return 'Email atau password salah';
    if (err.message.includes('Email not confirmed')) return 'Email belum dikonfirmasi, cek inbox Anda';
    if (err.message.includes('rate_limit')) return 'Terlalu banyak percobaan, coba lagi nanti';
    if (err.message.includes('already registered')) return 'Email sudah terdaftar';
    if (err.message.includes('Password should be at least 6 characters')) return 'Password minimal 6 karakter';
    return err.message.replace(/^[^:]+:\s*/, '');
  }
  return 'Terjadi kesalahan, coba lagi';
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser({
          name: session.user.user_metadata?.display_name || session.user.email?.split('@')[0] || 'User',
          email: session.user.email!,
        });
      }
      setIsInitialized(true);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({
          name: session.user.user_metadata?.display_name || session.user.email?.split('@')[0] || 'User',
          email: session.user.email!,
        });
      } else {
        setUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    setIsPending(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { success: false, error: parseError(error) };
      return { success: true };
    } finally {
      setIsPending(false);
    }
  };

  const register = async (name: string, email: string, password: string) => {
    setIsPending(true);
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { display_name: name } },
      });
      if (error) return { success: false, error: parseError(error) };
      return { success: true };
    } finally {
      setIsPending(false);
    }
  };

  const logout = async () => {
    setIsPending(true);
    try {
      await supabase.auth.signOut();
      setUser(null);
    } finally {
      setIsPending(false);
    }
  };

  if (!isInitialized) {
    return (
      <div className="fixed inset-0 bg-secondary-black flex items-center justify-center z-[999]">
        <div className="w-8 h-8 border-2 border-primary-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isPending, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
