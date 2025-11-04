import React, { useState } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import LoginPage from './components/LoginPage';
import DashboardView from './components/views/DashboardView';
import InvoicesView from './components/views/InvoicesView';
import ClientsView from './components/views/ClientsView';
import TemplatesView from './components/views/TemplatesView';
import AutomationView from './components/views/AutomationView';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import { initialInvoices, initialClients, initialTemplates } from './data';
import type { User, Invoice, Client, Template } from './types';

export const AppContext = React.createContext<any>(null);

const App: React.FC = () => {
  const [user, setUser] = useLocalStorage<User | null>('invoice-app-user', null);
  const [activeTab, setActiveTab] = useState('dashboard');

  const [invoices, setInvoices] = useLocalStorage<Invoice[]>('invoices', initialInvoices);
  const [clients, setClients] = useLocalStorage<Client[]>('clients', initialClients);
  const [templates, setTemplates] = useLocalStorage<Template[]>('templates', initialTemplates);

  const [modal, setModal] = useState<{ type: string | null; data?: any }>({ type: null });

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const contextValue = {
    user,
    invoices, setInvoices,
    clients, setClients,
    templates, setTemplates,
    modal, setModal
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView />;
      case 'invoices': return <InvoicesView />;
      case 'clients': return <ClientsView />;
      case 'templates': return <TemplatesView />;
      case 'automation': return <AutomationView />;
      default: return <DashboardView />;
    }
  };

  return (
    <AppContext.Provider value={contextValue}>
      <div className="min-h-screen bg-gradient-to-br from-[#0D0E2B] via-[#10123a] to-[#0d0e2b] text-gray-200">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
        <Header onLogout={handleLogout} />
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
            <main className="flex-1 lg:ml-64">
              {renderContent()}
            </main>
          </div>
        </div>
      </div>
    </AppContext.Provider>
  );
};

export default App;
