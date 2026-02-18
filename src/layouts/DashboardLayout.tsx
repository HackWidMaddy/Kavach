import React from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Network, ShieldCheck, Settings, Bell, Search, User, Server } from 'lucide-react';
import { motion } from 'framer-motion';
import ChatWidget from '../components/ChatWidget';

const DashboardLayout = () => {
    const location = useLocation();

    return (
        <div className="min-h-screen bg-cyber-black text-white flex overflow-hidden">

            {/* Sidebar */}
            <aside className="w-64 border-r border-cyber-gray bg-cyber-dark/95 backdrop-blur-md flex flex-col z-20">
                <div className="p-6 flex items-center gap-2 border-b border-cyber-gray/50">
                    <ShieldCheck className="w-8 h-8 text-cyber-blue animate-pulse" />
                    <h2 className="text-2xl font-bold tracking-wider font-mono">KAVACH</h2>
                </div>

                <nav className="flex-1 py-6 px-3 space-y-2">
                    <NavItem to="/dashboard" icon={<LayoutDashboard />} label="Overview" end />
                    <NavItem to="/dashboard/inventory" icon={<Server />} label="Inventory" />
                    <NavItem to="/dashboard/graph" icon={<Network />} label="Attack Graph" />
                    <NavItem to="/dashboard/compliance" icon={<ShieldCheck />} label="Compliance" />
                    <NavItem to="/dashboard/settings" icon={<Settings />} label="Settings" />
                </nav>

                <div className="p-4 border-t border-cyber-gray/50 bg-cyber-black/30">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-cyber-blue/20 flex items-center justify-center border border-cyber-blue">
                            <User className="text-cyber-blue" />
                        </div>
                        <div>
                            <p className="text-sm font-bold">Admin User</p>
                            <p className="text-xs text-cyber-green">● Online</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden relative">

                {/* Background Grid */}
                <div className="absolute inset-0 pointer-events-none opacity-5"
                    style={{ backgroundImage: 'linear-gradient(#00f0ff 1px, transparent 1px), linear-gradient(90deg, #00f0ff 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
                </div>

                {/* Topbar */}
                <header className="h-16 border-b border-cyber-gray bg-cyber-dark/50 backdrop-blur-md flex items-center justify-between px-6 z-10">
                    <div className="flex items-center gap-4 text-gray-400">
                        <span className="text-sm code-font">PATH: {location.pathname.toUpperCase()}</span>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search Resources..."
                                className="bg-cyber-black border border-cyber-gray rounded-md px-4 py-1.5 focus:border-cyber-blue focus:outline-none text-sm w-64 transition-all"
                            />
                            <Search className="w-4 h-4 text-gray-500 absolute right-3 top-2.5" />
                        </div>
                        <button className="relative p-2 hover:bg-cyber-gray rounded-full transition-colors">
                            <Bell className="w-5 h-5 text-gray-300" />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-cyber-red rounded-full animate-ping"></span>
                            <span className="absolute top-1 right-1 w-2 h-2 bg-cyber-red rounded-full"></span>
                        </button>
                    </div>
                </header>

                <main className="flex-1 overflow-auto p-6 relative z-0">
                    <Outlet />
                    <ChatWidget />
                </main>
            </div>
        </div>
    );
};

const NavItem = ({ to, icon, label, end = false }: { to: string, icon: React.ReactNode, label: string, end?: boolean }) => (
    <NavLink
        to={to}
        end={end}
        className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group ${isActive
                ? 'bg-cyber-blue/10 text-cyber-blue border-r-2 border-cyber-blue shadow-[0_0_10px_-3px_var(--color-cyber-blue)]'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`
        }
    >
        {({ isActive }) => (
            <>
                <div className={`${isActive ? 'text-cyber-blue' : 'text-gray-500 group-hover:text-white'} transition-colors`}>
                    {icon}
                </div>
                <span className="font-medium tracking-wide">{label}</span>
                {isActive && <motion.div layoutId="active-pill" className="absolute left-0 w-1 h-8 bg-cyber-blue rounded-r-full" />}
            </>
        )}
    </NavLink>
);

export default DashboardLayout;
