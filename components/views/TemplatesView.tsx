import React, { useContext } from 'react';
import { AppContext } from '../../App';
import { Plus, FileText, Edit3, Trash2 } from '../icons';
import type { Template } from '../../types';
import TemplateModal from '../modals/TemplateModal';

const TemplatesView = () => {
    const { templates, setTemplates, modal, setModal } = useContext(AppContext);

    const deleteTemplate = (id: string) => {
        if(window.confirm('Are you sure you want to delete this template?')) {
            setTemplates((prev: Template[]) => prev.filter(t => t.id !== id));
        }
    }

    return (
        <div className="space-y-6">
            {modal.type === 'template' && <TemplateModal />}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="text-3xl font-bold text-white">Invoice Templates</h2>
                <button
                    onClick={() => setModal({ type: 'template', data: null })}
                    className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0D0E2B] focus:ring-purple-500"
                >
                    <Plus className="h-4 w-4 mr-2" />
                    Create Template
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {templates.map((template: Template) => (
                    <div key={template.id} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg hover:border-white/20 transition-all duration-300 group">
                        <div className="flex items-start justify-between mb-4">
                            <div className="h-12 w-12 bg-gradient-to-br from-blue-500/60 to-sky-500/60 rounded-xl flex items-center justify-center border border-blue-400/20">
                                <FileText className="h-6 w-6 text-blue-200" />
                            </div>
                            <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => setModal({ type: 'template', data: template })} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-md transition"><Edit3 className="h-4 w-4" /></button>
                                <button onClick={() => deleteTemplate(template.id)} className="p-2 text-gray-400 hover:text-red-400 hover:bg-white/10 rounded-md transition"><Trash2 className="h-4 w-4" /></button>
                            </div>
                        </div>
                        <h3 className="font-semibold text-white text-lg mb-2">{template.name}</h3>
                        <p className="text-sm text-gray-400 mb-4 h-10">{template.description}</p>
                        <div className="space-y-2 border-t border-white/10 pt-4">
                             <div className="flex justify-between text-sm">
                                <span className="text-gray-400">Items:</span>
                                <span className="font-medium text-white">{template.items.length}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">Tax Rate:</span>
                                <span className="font-medium text-white">{template.taxRate}%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-400">Currency:</span>
                                <span className="font-medium text-white">{template.currency}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TemplatesView;
