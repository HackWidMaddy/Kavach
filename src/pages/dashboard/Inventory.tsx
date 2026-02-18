import React from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Server, Database, Cloud, Shield, MoreVertical, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

const Inventory = () => {
    const assets = [
        { name: 'prod-api-server-01', type: 'EC2 Instance', region: 'ap-south-1', status: 'Healthy', risk: 'Low' },
        { name: 'finance-db-cluster', type: 'RDS Database', region: 'ap-south-1', status: 'Warning', risk: 'Medium' },
        { name: 'user-uploads-bucket', type: 'S3 Bucket', region: 'us-east-1', status: 'Critical', risk: 'High' },
        { name: 'payment-gateway-lb', type: 'Load Balancer', region: 'ap-south-1', status: 'Healthy', risk: 'Low' },
        { name: 'auth-service-lambda', type: 'Lambda Function', region: 'ap-south-1', status: 'Healthy', risk: 'Low' },
        { name: 'legacy-bastion-host', type: 'EC2 Instance', region: 'eu-central-1', status: 'Critical', risk: 'High' },
        { name: 'analytics-warehouse', type: 'Redshift', region: 'us-west-2', status: 'Warning', risk: 'Medium' },
        { name: 'cdn-distribution', type: 'CloudFront', region: 'Global', status: 'Healthy', risk: 'Low' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Asset Inventory</h1>
                    <p className="text-gray-400">Manage and monitor your cloud resources.</p>
                </div>
                <div className="flex gap-4">
                    <button className="cyber-button-outline flex items-center gap-2">
                        <Filter className="w-4 h-4" /> Filter
                    </button>
                    <button className="cyber-button flex items-center gap-2">
                        <Search className="w-4 h-4" /> Scan New Assets
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <InventoryStat icon={<Server />} label="Total Assets" value="234" color="text-cyber-blue" />
                <InventoryStat icon={<CheckCircle />} label="Healthy" value="198" color="text-cyber-green" />
                <InventoryStat icon={<AlertTriangle />} label="Warnings" value="24" color="text-cyber-purple" />
                <InventoryStat icon={<XCircle />} label="Critical" value="12" color="text-cyber-red" />
            </div>

            {/* Table */}
            <div className="glass-panel overflow-hidden rounded-xl">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-gray-700 bg-black/40 text-gray-400 uppercase text-xs tracking-wider">
                            <th className="p-4">Asset Name</th>
                            <th className="p-4">Type</th>
                            <th className="p-4">Region</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Risk Level</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {assets.map((asset, i) => (
                            <motion.tr
                                key={asset.name}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="border-b border-gray-800 hover:bg-white/5 transition-colors group"
                            >
                                <td className="p-4 font-mono text-cyber-blue">{asset.name}</td>
                                <td className="p-4 flex items-center gap-2">
                                    <AssetIcon type={asset.type} />
                                    {asset.type}
                                </td>
                                <td className="p-4 text-gray-400">{asset.region}</td>
                                <td className="p-4">
                                    <StatusBadge status={asset.status} />
                                </td>
                                <td className="p-4">
                                    <RiskBadge risk={asset.risk} />
                                </td>
                                <td className="p-4 text-gray-500">
                                    <MoreVertical className="w-4 h-4 cursor-pointer hover:text-white" />
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const InventoryStat = ({ icon, label, value, color }: any) => (
    <div className="glass-panel p-4 rounded-xl flex items-center gap-4">
        <div className={`p-3 bg-white/5 rounded-lg ${color}`}>
            {React.cloneElement(icon, { className: "w-6 h-6" })}
        </div>
        <div>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-xs text-gray-400">{label}</p>
        </div>
    </div>
);

const AssetIcon = ({ type }: { type: string }) => {
    if (type.includes('EC2') || type.includes('Server')) return <Server className="w-4 h-4 text-gray-400" />;
    if (type.includes('Database') || type.includes('RDS')) return <Database className="w-4 h-4 text-gray-400" />;
    if (type.includes('Bucket') || type.includes('Storage')) return <Cloud className="w-4 h-4 text-gray-400" />;
    return <Shield className="w-4 h-4 text-gray-400" />;
};

const StatusBadge = ({ status }: { status: string }) => {
    const colors = {
        Healthy: 'bg-green-500/10 text-green-500 border-green-500/20',
        Warning: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
        Critical: 'bg-red-500/10 text-red-500 border-red-500/20',
    };
    return (
        <span className={`px-2 py-1 rounded text-xs border ${colors[status as keyof typeof colors]}`}>
            {status}
        </span>
    );
};

const RiskBadge = ({ risk }: { risk: string }) => {
    const colors = {
        Low: 'text-gray-400',
        Medium: 'text-yellow-500',
        High: 'text-red-500 font-bold',
    };
    return <span className={colors[risk as keyof typeof colors]}>{risk}</span>;
};

export default Inventory;
