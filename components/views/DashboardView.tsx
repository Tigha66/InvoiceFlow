import React, { useContext } from 'react';
import { AppContext } from '../../App';
import { DollarSign, Clock, AlertCircle, Users, FileText } from '../icons';
import type { Invoice } from '../../types';

const StatusBadge = ({ status }: { status: string }) => {
    const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border';
    const colorClasses = {
        paid: 'text-green-300 bg-green-500/10 border-green-500/20',
        sent: 'text-blue-300 bg-blue-500/10 border-blue-500/20',
        overdue: 'text-red-300 bg-red-500/10 border-red-500/20',
        draft: 'text-gray-300 bg-gray-500/10 border-gray-500/20',
    }[status] || 'text-gray-300 bg-gray-500/10 border-gray-500/20';

    return (
        <span className={`${baseClasses} ${colorClasses}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
    );
};

const StatCard = ({ title, value, icon, color }: { title: string, value: string, icon: React.ElementType, color: string }) => {
    const Icon = icon;
    const colorClasses = {
      green: 'from-green-500/60 to-cyan-500/60 text-green-200',
      blue: 'from-blue-500/60 to-sky-500/60 text-blue-200',
      red: 'from-red-500/60 to-pink-500/60 text-red-200',
      purple: 'from-purple-500/60 to-indigo-500/60 text-purple-200',
    }[color] || '';
    const shadowClass = {
        green: 'shadow-green-500/20',
        blue: 'shadow-blue-500/20',
        red: 'shadow-red-500/20',
        purple: 'shadow-purple-500/20',
    }[color] || '';
    
    return (
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg hover:border-white/20 transition-all duration-300">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-400">{title}</p>
                    <p className="text-3xl font-bold text-white mt-1">{value}</p>
                </div>
                <div className={`h-14 w-14 bg-gradient-to-br ${colorClasses} rounded-xl flex items-center justify-center shadow-lg ${shadowClass}`}>
                    <Icon className="h-7 w-7" />
                </div>
            </div>
        </div>
    );
}

const DashboardView = () => {
    const { invoices, clients } = useContext(AppContext);

    const totalRevenue = invoices.reduce((sum: number, inv: Invoice) => inv.status === 'paid' ? sum + inv.amount : sum, 0);
    const pendingAmount = invoices.reduce((sum: number, inv: Invoice) => inv.status === 'sent' ? sum + inv.amount : sum, 0);
    const overdueAmount = invoices.reduce((sum: number, inv: Invoice) => inv.status === 'overdue' ? sum + inv.amount : sum, 0);

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                <StatCard title="Total Revenue" value={`$${totalRevenue.toLocaleString()}`} icon={DollarSign} color="green" />
                <StatCard title="Pending" value={`$${pendingAmount.toLocaleString()}`} icon={Clock} color="blue" />
                <StatCard title="Overdue" value={`$${overdueAmount.toLocaleString()}`} icon={AlertCircle} color="red" />
                <StatCard title="Active Clients" value={clients.length.toString()} icon={Users} color="purple" />
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-lg">
                <div className="p-6 border-b border-white/10">
                    <h3 className="text-lg font-semibold text-white">Recent Invoices</h3>
                </div>
                <div className="p-4 md:p-6">
                    <div className="space-y-2">
                        {invoices.slice(0, 5).map((invoice: Invoice) => (
                            <div key={invoice.id} className="flex items-center justify-between p-4 hover:bg-white/5 rounded-lg transition-colors">
                                <div className="flex items-center space-x-4">
                                    <div className="h-10 w-10 bg-gradient-to-br from-blue-500/50 to-sky-500/50 rounded-lg flex items-center justify-center border border-blue-400/20">
                                        <FileText className="h-5 w-5 text-blue-200" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-white">{invoice.id}</p>
                                        <p className="text-sm text-gray-400">{invoice.clientName}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-medium text-white">${invoice.amount.toLocaleString()}</p>
                                    <StatusBadge status={invoice.status} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardView;
