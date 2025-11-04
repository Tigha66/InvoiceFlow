import React from 'react';
import { LayoutDashboard, FileText, Users, Settings, Zap } from '../icons';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'invoices', label: 'Invoices', icon: FileText },
  { id: 'clients', label: 'Clients', icon: Users },
  { id: 'templates', label: 'Templates', icon: Settings },
  { id: 'automation', label: 'Automation', icon: Zap }
];

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="lg:w-64 lg:fixed lg:top-20 lg:left-0 lg:bottom-0 lg:pl-4 lg:py-8">
      <nav className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 h-full">
        <div className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-all duration-300 relative ${
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 bg-cyan-400 rounded-r-full shadow-[0_0_10px_theme(colors.cyan.400)]"></div>}
                <Icon className={`h-5 w-5 mr-4 ${isActive ? 'text-cyan-400' : ''}`} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
