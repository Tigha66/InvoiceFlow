import React, { useState } from 'react';
import { Zap, Mail } from './icons';
import type { User } from '../types';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd validate credentials. Here, any input works.
    if (email && password) {
      onLogin({ email, name: email.split('@')[0] || 'User' });
    } else {
      alert('Please enter email and password.');
    }
  };

  const handleDemoLogin = () => {
    onLogin({ email: 'demo@invoiceflow.com', name: 'Demo User' });
  };
  
  const handleGoogleLogin = () => {
    // This is a simulation
    onLogin({ email: 'hello@invoiceflow.com', name: 'Jane Doe' });
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#0D0E2B] via-[#1D1E3F] to-[#2D2F54] p-4">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl shadow-purple-500/10 z-10">
        <div className="p-8 md:p-12">
          <div className="flex items-center justify-center mb-8">
            <div className="h-12 w-12 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/50">
              <Zap className="h-7 w-7 text-white" />
            </div>
            <h1 className="ml-4 text-3xl font-bold text-white tracking-wider">
              InvoiceFlow
            </h1>
          </div>
          
          <p className="text-center text-gray-300 mb-8">
            Welcome back! Please sign in to your account.
          </p>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="text-sm font-medium text-gray-400">Email</label>
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-2 px-4 py-3 bg-white/10 rounded-lg border border-white/20 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white placeholder-gray-400"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-400">Password</label>
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-2 px-4 py-3 bg-white/10 rounded-lg border border-white/20 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg hover:from-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0D0E2B] focus:ring-purple-500 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/40"
            >
              Sign In
            </button>
          </form>
          
          <div className="my-6 flex items-center">
            <div className="flex-grow border-t border-white/20"></div>
            <span className="mx-4 text-gray-400 text-sm">OR</span>
            <div className="flex-grow border-t border-white/20"></div>
          </div>
          
          <div className="space-y-4">
              <button onClick={handleDemoLogin} className="w-full flex items-center justify-center py-3 font-semibold text-white bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0D0E2B] focus:ring-cyan-400 transition-all duration-300">
                <Mail className="w-5 h-5 mr-3 text-cyan-300"/> Login with Demo Account
              </button>
              <button onClick={handleGoogleLogin} className="w-full flex items-center justify-center py-3 font-semibold text-white bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0D0E2B] focus:ring-pink-400 transition-all duration-300">
                <svg className="w-5 h-5 mr-3" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Google</title><path fill="#fefefe" d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.62 1.9-4.82 1.9-5.74 0-10.37-4.63-10.37-10.37s4.63-10.37 10.37-10.37c3.18 0 5.43 1.25 6.62 2.39l2.5-2.5C20.44 1.22 17.03 0 12.48 0 5.61 0 0 5.61 0 12.5s5.61 12.5 12.48 12.5c7.22 0 11.9-4.83 11.9-12.04 0-.8-.07-1.35-.15-1.92Z"/></svg>
                Sign in with Google
              </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
