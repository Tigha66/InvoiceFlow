import React, { useState, useContext, useMemo } from 'react';
import { AppContext } from '../../App';
import { Plus, Search, FileText, Zap, Eye, Edit3, Send, MoreVertical, Trash2 } from '../icons';
import type { Invoice, InvoiceStatus } from '../../types';
import InvoiceModal from '../modals/InvoiceModal';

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

const InvoicesView = () => {
    const { invoices, setInvoices, modal, setModal } = useContext(AppContext);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState<InvoiceStatus | 'all'>('all');

    const filteredInvoices = useMemo(() => {
        return invoices
            .filter((invoice: Invoice) => {
                if (filterStatus === 'all') return true;
                return invoice.status === filterStatus;
            })
            .filter((invoice: Invoice) =>
                invoice.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                invoice.id.toLowerCase().includes(searchTerm.toLowerCase())
            );
    }, [invoices, searchTerm, filterStatus]);

    const deleteInvoice = (id: string) => {
        if (window.confirm('Are you sure you want to delete this invoice?')) {
            setInvoices((prev: Invoice[]) => prev.filter(inv => inv.id !== id));
        }
    };

    return (
        <div className="space-y-6">
            {modal.type === 'invoice' && <InvoiceModal />}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-3xl font-bold text-white">Invoices</h2>
                <button 
                    onClick={() => setModal({ type: 'invoice', data: null })}
                    className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0D0E2B] focus:ring-purple-500"
                >
                    <Plus className="h-4 w-4 mr-2" />
                    Create Invoice
                </button>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                        <div className="relative">
                            <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search by client or invoice ID..."
                                className="w-full pl-10 pr-4 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white placeholder-gray-400"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                    <select 
                        className="px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value as InvoiceStatus | 'all')}
                    >
                        <option value="all">All Status</option>
                        <option value="draft">Draft</option>
                        <option value="sent">Sent</option>
                        <option value="paid">Paid</option>
                        <option value="overdue">Overdue</option>
                    </select>
                </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-white/5 border-b border-white/10">
                            <tr>
                                <th className="text-left py-3 px-6 font-medium text-gray-300">Invoice</th>
                                <th className="text-left py-3 px-6 font-medium text-gray-300">Client</th>
                                <th className="text-left py-3 px-6 font-medium text-gray-300">Amount</th>
                                <th className="text-left py-3 px-6 font-medium text-gray-300">Status</th>
                                <th className="text-left py-3 px-6 font-medium text-gray-300">Due Date</th>
                                <th className="text-left py-3 px-6 font-medium text-gray-300">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {filteredInvoices.map((invoice: Invoice) => (
                                <tr key={invoice.id} className="hover:bg-white/5 transition-colors">
                                    <td className="py-4 px-6 text-white">
                                        <div className="flex items-center">
                                            <div>
                                                <p className="font-medium">{invoice.id}</p>
                                                {invoice.recurring && (
                                                    <div className="flex items-center mt-1">
                                                        <Zap className="h-3 w-3 text-yellow-400 mr-1" />
                                                        <span className="text-xs text-yellow-400 font-medium">Recurring</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 text-gray-300">{invoice.clientName}</td>
                                    <td className="py-4 px-6 font-medium text-white">${invoice.amount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                                    <td className="py-4 px-6"><StatusBadge status={invoice.status} /></td>
                                    <td className="py-4 px-6 text-gray-300">{new Date(invoice.dueDate).toLocaleDateString()}</td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center space-x-1">
                                            <button onClick={() => alert('View functionality not implemented.')} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-md transition"><Eye className="h-4 w-4" /></button>
                                            <button onClick={() => setModal({ type: 'invoice', data: invoice })} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-md transition"><Edit3 className="h-4 w-4" /></button>
                                            <button onClick={() => deleteInvoice(invoice.id)} className="p-2 text-gray-400 hover:text-red-400 hover:bg-white/10 rounded-md transition"><Trash2 className="h-4 w-4" /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default InvoicesView;
