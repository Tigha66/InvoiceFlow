import React, { useContext } from 'react';
import { AppContext } from '../../App';
import { Plus, Users, Edit3, Trash2 } from '../icons';
import type { Client } from '../../types';
import ClientModal from '../modals/ClientModal';

const ClientsView = () => {
  const { clients, setClients, modal, setModal } = useContext(AppContext);

  const deleteClient = (id: string) => {
    if (window.confirm('Are you sure you want to delete this client? This will not delete their invoices.')) {
      setClients((prev: Client[]) => prev.filter(c => c.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {modal.type === 'client' && <ClientModal />}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-3xl font-bold text-white">Clients</h2>
        <button 
          onClick={() => setModal({ type: 'client', data: null })}
          className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0D0E2B] focus:ring-purple-500"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Client
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clients.map((client: Client) => (
          <div key={client.id} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg hover:border-white/20 transition-all duration-300 group">
            <div className="flex items-start justify-between mb-4">
              <div className="h-12 w-12 bg-gradient-to-br from-purple-500/60 to-indigo-500/60 rounded-xl flex items-center justify-center border border-purple-400/20">
                <Users className="h-6 w-6 text-purple-200" />
              </div>
              <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => setModal({ type: 'client', data: client })} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-md transition"><Edit3 className="h-4 w-4" /></button>
                <button onClick={() => deleteClient(client.id)} className="p-2 text-gray-400 hover:text-red-400 hover:bg-white/10 rounded-md transition"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
            <h3 className="font-semibold text-white text-lg mb-2">{client.name}</h3>
            <p className="text-sm text-gray-400 mb-1">{client.email}</p>
            <p className="text-sm text-gray-400 mb-4">{client.phone}</p>
            <div className="border-t border-white/10 pt-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Total Invoiced</p>
                <p className="font-medium text-white">${client.totalInvoiced.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
              </div>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-300 border border-green-500/20">
                Active
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientsView;
