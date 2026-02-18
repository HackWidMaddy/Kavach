import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Lock, Eye, Save } from 'lucide-react';

interface SettingsSectionProps {
    title: string;
    icon: React.ReactNode;
    children: React.ReactNode;
}

const SettingsSection = ({ title, icon, children }: SettingsSectionProps) => (
    <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-6 rounded-xl"
    >
        <h3 className="text-lg font-bold mb-6 flex items-center gap-2 border-b border-cyber-gray/30 pb-2">
            {icon} {title}
        </h3>
        {children}
    </motion.div>
);

interface ToggleProps {
    label: string;
    defaultChecked?: boolean;
}

const Toggle = ({ label, defaultChecked = false }: ToggleProps) => {
    const [checked, setChecked] = useState(defaultChecked);
    return (
        <div className="flex items-center justify-between cursor-pointer" onClick={() => setChecked(!checked)}>
            <span className="text-gray-300 text-sm">{label}</span>
            <div className={`w-10 h-5 rounded-full relative transition-colors ${checked ? 'bg-cyber-blue' : 'bg-gray-700'}`}>
                <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${checked ? 'left-6' : 'left-1'}`} />
            </div>
        </div>
    );
}

const Settings = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-8">Platform Settings</h1>

            <div className="space-y-6">
                {/* Connection Settings */}
                <SettingsSection title="Cloud Connections" icon={<Lock className="text-cyber-blue" />}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-cyber-black/40 p-4 rounded border border-cyber-gray/50 flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded bg-[#FF9900] flex items-center justify-center text-black font-bold text-xs">AWS</div>
                                <span className="font-medium">AWS Production</span>
                            </div>
                            <span className="text-cyber-green text-xs bg-cyber-green/10 px-2 py-1 rounded">Connected</span>
                        </div>
                        <div className="bg-cyber-black/40 p-4 rounded border border-cyber-gray/50 flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded bg-[#007FFF] flex items-center justify-center text-white font-bold text-xs">AZ</div>
                                <span className="font-medium">Azure Dev</span>
                            </div>
                            <span className="text-cyber-green text-xs bg-cyber-green/10 px-2 py-1 rounded">Connected</span>
                        </div>
                    </div>
                    <button className="mt-4 text-sm cyber-button-outline py-2 px-4">
                        + Add New Connection
                    </button>
                </SettingsSection>

                {/* Notification Settings */}
                <SettingsSection title="Alert Preferences" icon={<Bell className="text-cyber-purple" />}>
                    <div className="space-y-3">
                        <Toggle label="Email Notifications for Critical Alerts" defaultChecked />
                        <Toggle label="Slack Integration" defaultChecked />
                        <Toggle label="Weekly PDF Reports" />
                    </div>
                </SettingsSection>

                {/* Appearance */}
                <SettingsSection title="Interface" icon={<Eye className="text-cyber-green" />}>
                    <div className="flex items-center gap-4">
                        <p className="text-gray-400 text-sm">Theme Mode</p>
                        <div className="flex gap-2">
                            <button className="px-3 py-1 bg-cyber-blue text-black rounded text-sm font-bold">Cyber Dark</button>
                            <button className="px-3 py-1 bg-cyber-gray text-gray-400 rounded text-sm hover:text-white">Light (Disabled)</button>
                        </div>
                    </div>
                </SettingsSection>

                <div className="flex justify-end pt-4">
                    <button className="cyber-button flex items-center gap-2">
                        <Save className="w-4 h-4" /> Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Settings;
