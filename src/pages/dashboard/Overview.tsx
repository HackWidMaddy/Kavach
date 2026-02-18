import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, CheckCircle, Server, Activity, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const data: { name: string; risks: number; compliance: number }[] = [
    { name: 'Mon', risks: 400, compliance: 240 },
    { name: 'Tue', risks: 300, compliance: 398 },
    { name: 'Wed', risks: 200, compliance: 500 },
    { name: 'Thu', risks: 278, compliance: 690 },
    { name: 'Fri', risks: 189, compliance: 800 },
    { name: 'Sat', risks: 139, compliance: 850 },
    { name: 'Sun', risks: 80, compliance: 920 },
];

const pieData: { name: string; value: number }[] = [
    { name: 'Critical', value: 12 },
    { name: 'High', value: 45 },
    { name: 'Medium', value: 88 },
    { name: 'Low', value: 150 },
];

const COLORS = ['#ff003c', '#ff8800', '#00f0ff', '#00ff9f'];

const Overview = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Security Posture Overview</h1>
                    <p className="text-gray-400">Real-time monitoring of your multi-cloud infrastructure.</p>
                </div>
                <div className="text-right">
                    <p className="text-sm text-gray-400 mb-1">Global Risk Score</p>
                    <div className="flex items-center gap-2 justify-end">
                        <span className="text-4xl font-bold text-cyber-red text-glow">72</span>
                        <span className="text-sm text-gray-400">/ 100</span>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard
                    title="Total Assets"
                    value="1,245"
                    change="+12%"
                    icon={<Server className="text-cyber-blue" />}
                    color="blue"
                />
                <StatCard
                    title="Critical Issues"
                    value="12"
                    change="-5%"
                    icon={<ShieldAlert className="text-cyber-red" />}
                    color="red"
                />
                <StatCard
                    title="Compliance"
                    value="92.4%"
                    change="+2.1%"
                    icon={<CheckCircle className="text-cyber-green" />}
                    color="green"
                />
                <StatCard
                    title="Remediation"
                    value="4m 32s"
                    change="-15%"
                    icon={<Activity className="text-cyber-purple" />}
                    color="purple"
                />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Main Area Chart */}
                <div className="lg:col-span-2 glass-panel p-6 rounded-xl">
                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-cyber-blue" />
                        Risk vs Compliance Trend
                    </h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorRisks" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ff003c" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#ff003c" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorCompliance" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#00ff9f" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#00ff9f" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                                <XAxis dataKey="name" stroke="#666" />
                                <YAxis stroke="#666" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0a0a1f', border: '1px solid #333' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Area type="monotone" dataKey="risks" stroke="#ff003c" fillOpacity={1} fill="url(#colorRisks)" />
                                <Area type="monotone" dataKey="compliance" stroke="#00ff9f" fillOpacity={1} fill="url(#colorCompliance)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Right Column: Risk & Compliance & Feed */}
                <div className="space-y-6">
                    {/* Pie Chart / Alerts */}
                    <div className="glass-panel p-6 rounded-xl flex flex-col">
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-cyber-red" />
                            Severity Distribution
                        </h3>
                        <div className="h-[200px] w-full relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        fill="#8884d8"
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {pieData.map((_, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ backgroundColor: '#0a0a1f', border: 'none' }} />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                                <span className="text-3xl font-bold text-white">295</span>
                                <span className="text-xs text-gray-500">Total Alerts</span>
                            </div>
                        </div>

                        <div className="mt-6 space-y-3">
                            {pieData.map((item, index) => (
                                <div key={item.name} className="flex justify-between items-center text-sm">
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                                        <span className="text-gray-300">{item.name}</span>
                                    </div>
                                    <span className="font-bold">{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Live Threat Feed */}
                    <div className="glass-panel p-6 rounded-xl h-[400px] overflow-hidden flex flex-col">
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <ShieldAlert className="text-cyber-red" /> Live Threat Feed
                        </h3>
                        <div className="flex-1 overflow-hidden relative">
                            <div className="absolute inset-0 overflow-y-auto space-y-3 pr-2 scrollbar-thin">
                                {[...Array(10)].map((_, i) => (
                                    <MockThreatItem key={i} index={i} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Findings Table (Mock) */}
            <div className="glass-panel p-6 rounded-xl">
                <h3 className="text-lg font-bold mb-4">Recent Critical Findings</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-cyber-gray/50 text-gray-400">
                            <tr>
                                <th className="p-3">Severity</th>
                                <th className="p-3">Resource</th>
                                <th className="p-3">Issue</th>
                                <th className="p-3">Age</th>
                                <th className="p-3">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-cyber-gray/30">
                            <FindingRow severity="Critical" resource="aws-s3-prod-data" issue="Public Read Access" age="2h 15m" />
                            <FindingRow severity="High" resource="azure-vm-backend" issue="Port 22 Open to World" age="5h 30m" />
                            <FindingRow severity="Critical" resource="gcp-storage-logs" issue="Unencrypted Storage" age="1d 4h" />
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

interface StatCardProps {
    title: string;
    value: string;
    change: string;
    icon: React.ReactNode;
    color: 'blue' | 'red' | 'green' | 'purple';
}

const StatCard = ({ title, value, change, icon, color }: StatCardProps) => {
    const isPositive = change.startsWith('+');
    const colorClass = {
        blue: 'text-cyber-blue border-cyber-blue/30',
        red: 'text-cyber-red border-cyber-red/30',
        green: 'text-cyber-green border-cyber-green/30',
        purple: 'text-cyber-purple border-cyber-purple/30'
    }[color] || 'text-white border-white/30';

    return (
        <motion.div
            whileHover={{ y: -5 }}
            className={`glass-panel p-6 rounded-xl border-l-4 ${colorClass.split(' ')[1]}`}
        >
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-gray-400 text-sm uppercase tracking-wider">{title}</h3>
                </div>
                <div className={`p-2 rounded-lg bg-opacity-10 bg-white`}>
                    {icon}
                </div>
            </div>
            <div className="flex items-end gap-3">
                <span className={`text-3xl font-bold ${colorClass.split(' ')[0]}`}>{value}</span>
                <span className={`text-xs mb-1 ${isPositive ? 'text-cyber-green' : 'text-cyber-red'}`}>
                    {change}
                </span>
            </div>
        </motion.div>
    );
}

interface FindingRowProps {
    severity: 'Critical' | 'High' | 'Medium' | 'Low';
    resource: string;
    issue: string;
    age: string;
}

const FindingRow = ({ severity, resource, issue, age }: FindingRowProps) => {
    const severityColor = severity === 'Critical' ? 'bg-cyber-red text-cyber-black' : 'bg-orange-500 text-black';
    return (
        <tr className="hover:bg-cyber-gray/20 transition-colors">
            <td className="p-3">
                <span className={`px-2 py-1 rounded text-xs font-bold ${severityColor}`}>{severity}</span>
            </td>
            <td className="p-3 font-mono text-cyber-blue font-bold">{resource}</td>
            <td className="p-3 text-gray-300">{issue}</td>
            <td className="p-3 text-gray-500">{age}</td>
            <td className="p-3">
                <button className="text-cyber-blue hover:text-white underline text-xs">Fix Now</button>
            </td>
        </tr>
    );
}

const MockThreatItem = ({ index }: { index: number }) => (
    <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10 hover:border-cyber-red/50 transition-colors">
        <div className="flex items-center gap-3">
            <ShieldAlert className="w-4 h-4 text-cyber-red" />
            <div>
                <div className="text-sm font-bold text-white">SQL Injection Attempt</div>
                <div className="text-xs text-gray-500">192.168.1.{100 + index}</div>
            </div>
        </div>
        <div className="text-right">
            <div className="text-xs font-mono text-cyber-red">BLOCKED</div>
            <div className="text-[10px] text-gray-600">Now</div>
        </div>
    </div>
);

export default Overview;
