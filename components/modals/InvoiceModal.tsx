import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../../App';
import BaseModal from './BaseModal';
import type { Invoice, Client, InvoiceItem, InvoiceFrequency } from '../../types';
import { Plus, Trash2 } from '../icons';

const InvoiceModal = () => {
  const { setModal, modal, invoices, setInvoices, clients } = useContext(AppContext);
  const isEditing = !!modal.data;
  const [invoice, setInvoice] = useState<Partial<Invoice>>(
    isEditing ? modal.data : {
      id: `INV-${(invoices.length + 1).toString().padStart(3, '0')}`,
      status: 'draft',
      createdDate: new Date().toISOString().split('T')[0],
      items: [{ id: Date.now().toString(), description: '', quantity: 1, rate: 0 }],
      recurring: false,
    }
  );

  const [total, setTotal] = useState(0);

  useEffect(() => {
    const newTotal = invoice.items?.reduce((sum, item) => sum + (item.quantity * item.rate), 0) || 0;
    setTotal(newTotal);
    setInvoice(prev => ({ ...prev, amount: newTotal }));
  }, [invoice.items]);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const isCheckbox = type === 'checkbox';
    // @ts-ignore
    const checked = isCheckbox ? e.target.checked : undefined;
    setInvoice(prev => ({ ...prev, [name]: isCheckbox ? checked : value }));
  };

  const handleItemChange = (index: number, field: keyof InvoiceItem, value: string | number) => {
    const newItems = [...(invoice.items || [])];
    // @ts-ignore
    newItems[index][field] = value;
    setInvoice(prev => ({ ...prev, items: newItems }));
  };

  const addItem = () => {
    const newItems = [...(invoice.items || []), { id: Date.now().toString(), description: '', quantity: 1, rate: 0 }];
    setInvoice(prev => ({ ...prev, items: newItems }));
  };

  const removeItem = (index: number) => {
    const newItems = [...(invoice.items || [])];
    newItems.splice(index, 1);
    setInvoice(prev => ({ ...prev, items: newItems }));
  };
  
  const handleClientChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const clientId = e.target.value;
    const clientName = clients.find((c: Client) => c.id === clientId)?.name || '';
    setInvoice(prev => ({ ...prev, clientId, clientName }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      setInvoices((prev: Invoice[]) => prev.map(inv => inv.id === invoice.id ? invoice : inv));
    } else {
      setInvoices((prev: Invoice[]) => [...prev, invoice]);
    }
    setModal({ type: null });
  };
  
  const formId = "invoice-form";

  return (
    <BaseModal title={isEditing ? "Edit Invoice" : "Create New Invoice"} onClose={() => setModal({ type: null })}>
      <form id={formId} onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Client</label>
            <select name="clientId" value={invoice.clientId} onChange={handleClientChange} className="w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white" required>
              <option className="bg-[#0D0E2B]" value="">Select a client</option>
              {clients.map((client: Client) => (
                <option className="bg-[#0D0E2B]" key={client.id} value={client.id}>{client.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Due Date</label>
            <input type="date" name="dueDate" value={invoice.dueDate} onChange={handleChange} className="w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white" required />
          </div>
        </div>

        <div>
            <h4 className="text-md font-medium text-gray-200 mb-2">Items</h4>
            <div className="space-y-2">
                {invoice.items?.map((item, index) => (
                    <div key={item.id} className="grid grid-cols-12 gap-2 items-center">
                        <input type="text" placeholder="Description" value={item.description} onChange={(e) => handleItemChange(index, 'description', e.target.value)} className="col-span-6 w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white text-sm" />
                        <input type="number" placeholder="Qty" value={item.quantity} onChange={(e) => handleItemChange(index, 'quantity', Number(e.target.value))} className="col-span-2 w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white text-sm" />
                        <input type="number" placeholder="Rate" value={item.rate} onChange={(e) => handleItemChange(index, 'rate', Number(e.target.value))} className="col-span-2 w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white text-sm" />
                        <span className="col-span-1 text-sm text-gray-300 text-right">${(item.quantity * item.rate).toFixed(2)}</span>
                        <button type="button" onClick={() => removeItem(index)} className="col-span-1 text-red-400 hover:text-red-300"><Trash2 className="h-4 w-4 mx-auto" /></button>
                    </div>
                ))}
            </div>
            <button type="button" onClick={addItem} className="mt-2 text-sm text-cyan-400 hover:text-cyan-300 flex items-center"><Plus className="h-4 w-4 mr-1"/> Add Item</button>
        </div>
        
        <div className="border-t border-white/10 pt-4 flex justify-end">
            <h4 className="text-lg font-bold text-white">Total: ${total.toFixed(2)}</h4>
        </div>
        
        <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
                <label className="flex items-center text-sm text-gray-300">
                    <input type="checkbox" name="recurring" checked={invoice.recurring} onChange={handleChange} className="mr-2 h-4 w-4 rounded bg-white/10 border-white/20 text-purple-500 focus:ring-purple-500" />
                    Recurring Invoice
                </label>
                {invoice.recurring && (
                    <select name="frequency" value={invoice.frequency} onChange={handleChange} className="px-3 py-1 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white text-sm">
                        <option className="bg-[#0D0E2B]" value="monthly">Monthly</option>
                        <option className="bg-[#0D0E2B]" value="weekly">Weekly</option>
                        <option className="bg-[#0D0E2B]" value="quarterly">Quarterly</option>
                        <option className="bg-[#0D0E2B]" value="yearly">Yearly</option>
                    </select>
                )}
            </div>
        </div>

        <div className="flex justify-end space-x-4 pt-4">
          <button type="button" onClick={() => setModal({ type: null })} className="px-4 py-2 text-gray-300 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors">Cancel</button>
          <button type="submit" form={formId} className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/40">{isEditing ? 'Save Changes' : 'Create Invoice'}</button>
        </div>
      </form>
    </BaseModal>
  );
};

export default InvoiceModal;
