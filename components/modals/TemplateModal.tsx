import React, { useState, useContext } from 'react';
import { AppContext } from '../../App';
import BaseModal from './BaseModal';
import type { Template, InvoiceItem } from '../../types';
import { Plus, Trash2 } from '../icons';

const TemplateModal = () => {
    const { setModal, modal, templates, setTemplates } = useContext(AppContext);
    const isEditing = !!modal.data;
    
    const [template, setTemplate] = useState<Partial<Template>>(
        isEditing ? modal.data : {
            id: `T-${(templates.length + 1).toString().padStart(3, '0')}`,
            items: [{ id: Date.now().toString(), description: '', quantity: 1, rate: 0 }],
            taxRate: 0,
            currency: 'USD'
        }
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setTemplate(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleItemChange = (index: number, field: keyof InvoiceItem, value: string | number) => {
        const newItems = [...(template.items || [])];
        // @ts-ignore
        newItems[index][field] = value;
        setTemplate(prev => ({ ...prev, items: newItems }));
    };

    const addItem = () => {
        const newItems = [...(template.items || []), { id: Date.now().toString(), description: '', quantity: 1, rate: 0 }];
        setTemplate(prev => ({ ...prev, items: newItems }));
    };

    const removeItem = (index: number) => {
        const newItems = [...(template.items || [])];
        newItems.splice(index, 1);
        setTemplate(prev => ({ ...prev, items: newItems }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEditing) {
            setTemplates((prevTemplates: Template[]) => prevTemplates.map(t => t.id === template.id ? template : t));
        } else {
            setTemplates((prevTemplates: Template[]) => [...prevTemplates, template]);
        }
        setModal({ type: null });
    };

    const formId = "template-form";

    return (
        <BaseModal title={isEditing ? "Edit Template" : "Create Template"} onClose={() => setModal({ type: null })}>
            <form id={formId} onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Template Name</label>
                    <input type="text" name="name" value={template.name || ''} onChange={handleChange} className="w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white" placeholder="e.g., Web Development" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                    <textarea name="description" value={template.description || ''} onChange={handleChange} rows={2} className="w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white" placeholder="Brief description of services"></textarea>
                </div>

                <div>
                    <h4 className="text-md font-medium text-gray-200 mb-2">Default Items</h4>
                    <div className="space-y-2">
                        {template.items?.map((item, index) => (
                            <div key={item.id} className="grid grid-cols-12 gap-2 items-center">
                                <input type="text" placeholder="Description" value={item.description} onChange={(e) => handleItemChange(index, 'description', e.target.value)} className="col-span-6 w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white text-sm" />
                                <input type="number" placeholder="Qty" value={item.quantity} onChange={(e) => handleItemChange(index, 'quantity', Number(e.target.value))} className="col-span-2 w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white text-sm" />
                                <input type="number" placeholder="Rate" value={item.rate} onChange={(e) => handleItemChange(index, 'rate', Number(e.target.value))} className="col-span-3 w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white text-sm" />
                                <button type="button" onClick={() => removeItem(index)} className="col-span-1 text-red-400 hover:text-red-300"><Trash2 className="h-4 w-4 mx-auto" /></button>
                            </div>
                        ))}
                    </div>
                    <button type="button" onClick={addItem} className="mt-2 text-sm text-cyan-400 hover:text-cyan-300 flex items-center"><Plus className="h-4 w-4 mr-1"/> Add Default Item</button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Tax Rate (%)</label>
                        <input type="number" step="0.1" name="taxRate" value={template.taxRate || 0} onChange={handleChange} className="w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white" placeholder="8.5" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Currency</label>
                        <select name="currency" value={template.currency || 'USD'} onChange={handleChange} className="w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white">
                            <option className="bg-[#0D0E2B]">USD</option>
                            <option className="bg-[#0D0E2B]">EUR</option>
                            <option className="bg-[#0D0E2B]">GBP</option>
                            <option className="bg-[#0D0E2B]">CAD</option>
                        </select>
                    </div>
                </div>
                <div className="flex justify-end space-x-4 pt-4">
                    <button type="button" onClick={() => setModal({ type: null })} className="px-4 py-2 text-gray-300 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors">Cancel</button>
                    <button type="submit" form={formId} className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/40">{isEditing ? 'Save Changes' : 'Create Template'}</button>
                </div>
            </form>
        </BaseModal>
    );
};

export default TemplateModal;
