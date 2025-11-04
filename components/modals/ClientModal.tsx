import React, { useState, useContext } from 'react';
import { AppContext } from '../../App';
import BaseModal from './BaseModal';
import type { Client } from '../../types';

const ClientModal = () => {
    const { setModal, modal, clients, setClients } = useContext(AppContext);
    const isEditing = !!modal.data;
    
    const [client, setClient] = useState<Partial<Client>>(
        isEditing ? modal.data : {
            id: `C-${(clients.length + 1).toString().padStart(3, '0')}`,
            totalInvoiced: 0
        }
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setClient(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEditing) {
            setClients((prevClients: Client[]) => prevClients.map(c => c.id === client.id ? client : c));
        } else {
            setClients((prevClients: Client[]) => [...prevClients, client]);
        }
        setModal({ type: null });
    };

    const formId = "client-form";

    return (
        <BaseModal title={isEditing ? "Edit Client" : "Add New Client"} onClose={() => setModal({ type: null })}>
            <form id={formId} onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Company Name</label>
                    <input type="text" name="name" value={client.name || ''} onChange={handleChange} className="w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white" placeholder="Enter company name" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                    <input type="email" name="email" value={client.email || ''} onChange={handleChange} className="w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white" placeholder="billing@company.com" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                    <input type="tel" name="phone" value={client.phone || ''} onChange={handleChange} className="w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white" placeholder="+1 (555) 123-4567" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Address</label>
                    <textarea name="address" value={client.address || ''} onChange={handleChange} rows={3} className="w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white" placeholder="Enter company address"></textarea>
                </div>
                <div className="flex justify-end space-x-4 pt-4">
                    <button type="button" onClick={() => setModal({ type: null })} className="px-4 py-2 text-gray-300 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors">Cancel</button>
                    <button type="submit" form={formId} className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/40">{isEditing ? 'Save Changes' : 'Add Client'}</button>
                </div>
            </form>
        </BaseModal>
    );
};

export default ClientModal;
