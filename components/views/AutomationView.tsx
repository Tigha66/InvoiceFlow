import React from 'react';
import { Zap, Bell, Mail } from '../icons';

const ToggleSwitch = ({ defaultChecked = false }: { defaultChecked?: boolean }) => (
    <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" className="sr-only peer" defaultChecked={defaultChecked} />
        <div className="w-11 h-6 bg-white/10 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-500/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-purple-600 peer-checked:to-indigo-600"></div>
    </label>
);

const AutomationView = () => {
    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Automation Settings</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg">
                    <h3 className="text-lg font-semibold text-white mb-4">Recurring Invoices</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                            <div className="flex items-center">
                                <Zap className="h-5 w-5 text-yellow-400 mr-3" />
                                <div>
                                    <p className="font-medium text-white">Auto-send recurring invoices</p>
                                    <p className="text-sm text-gray-400">Enabled invoices will be sent automatically.</p>
                                </div>
                            </div>
                            <ToggleSwitch defaultChecked />
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                            <div className="flex items-center">
                                <Bell className="h-5 w-5 text-cyan-400 mr-3" />
                                <div>
                                    <p className="font-medium text-white">Smart payment reminders</p>
                                    <p className="text-sm text-gray-400">Remind clients before and after due dates.</p>
                                </div>
                            </div>
                            <ToggleSwitch defaultChecked />
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                            <div className="flex items-center">
                                <Mail className="h-5 w-5 text-pink-400 mr-3" />
                                <div>
                                    <p className="font-medium text-white">Payment notifications</p>
                                    <p className="text-sm text-gray-400">Get notified when invoices are paid.</p>
                                </div>
                            </div>
                            <ToggleSwitch />
                        </div>
                    </div>
                </div>

                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-lg">
                    <h3 className="text-lg font-semibold text-white mb-4">Tax & Currency</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Default Tax Rate</label>
                            <div className="flex items-center">
                                <input
                                    type="number"
                                    step="0.1"
                                    defaultValue="8.5"
                                    className="w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white placeholder-gray-400"
                                />
                                <span className="ml-3 text-gray-400">%</span>
                            </div>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Tax Locale</label>
                            <select className="w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white">
                                <option className="bg-[#0D0E2B]">United States</option>
                                <option className="bg-[#0D0E2B]">Canada</option>
                                <option className="bg-[#0D0E2B]">United Kingdom</option>
                                <option className="bg-[#0D0E2B]">European Union</option>
                            </select>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Currency</label>
                            <select className="w-full px-3 py-2 bg-white/5 rounded-lg border border-white/10 focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-white">
                                <option className="bg-[#0D0E2B]">USD - US Dollar</option>
                                <option className="bg-[#0D0E2B]">EUR - Euro</option>
                                <option className="bg-[#0D0E2B]">GBP - British Pound</option>
                                <option className="bg-[#0D0E2B]">CAD - Canadian Dollar</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AutomationView;
