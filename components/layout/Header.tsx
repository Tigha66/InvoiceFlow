import React, { useState } from 'react';
import { Bell, LogOut, ChevronDown, Zap } from '../icons';
import { AppContext } from '../../App';

interface HeaderProps {
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout }) => {
    const { user } = React.useContext(AppContext);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const getInitials = (name: string) => {
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    }

    return (
        <header className="sticky top-0 z-40 bg-white/5 backdrop-blur-xl border-b border-white/10">
            <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <div className="flex items-center space-x-4">
                        <div className="h-10 w-10 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/50">
                            <Zap className="h-6 w-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-white tracking-wider">InvoiceFlow</h1>
                    </div>
                    
                    <div className="flex items-center space-x-6">
                        <div className="relative cursor-pointer group">
                            <Bell className="h-6 w-6 text-gray-400 group-hover:text-white transition-colors" />
                            <span className="absolute -top-1 -right-1.5 h-4 w-4 bg-pink-500 rounded-full text-xs flex items-center justify-center text-white border-2 border-[#0D0E2B]">2</span>
                        </div>
                        <div className="relative">
                            <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center space-x-3">
                                <div className="h-10 w-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center font-bold text-white text-sm">
                                    {getInitials(user.name)}
                                </div>
                                <div className="hidden md:flex flex-col items-start">
                                    <span className="text-sm font-medium text-white">{user.name}</span>
                                    <span className="text-xs text-gray-400">{user.email}</span>
                                </div>
                                <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {dropdownOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-gray-800/80 backdrop-blur-lg rounded-lg shadow-lg border border-white/10 py-1 z-50">
                                    <button
                                        onClick={onLogout}
                                        className="w-full text-left flex items-center px-4 py-2 text-sm text-red-400 hover:bg-red-500/20"
                                    >
                                        <LogOut className="h-4 w-4 mr-2" />
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
