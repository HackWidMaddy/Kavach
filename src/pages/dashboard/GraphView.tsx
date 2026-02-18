import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Server, Database, Cloud, ShieldAlert, Globe } from 'lucide-react';

interface Node {
    id: string;
    x: number;
    y: number;
    type: string;
    label: string;
    icon: React.ElementType;
    critical?: boolean;
}

interface Edge {
    from: string;
    to: string;
    critical: boolean;
}

const GraphView = () => {
    const [selectedNode, setSelectedNode] = useState<Node | null>(null);

    const nodes: Node[] = [
        { id: 'internet', x: 50, y: 300, type: 'internet', label: 'Internet', icon: Globe },
        { id: 'lb', x: 250, y: 300, type: 'lb', label: 'Load Balancer', icon: Cloud },
        { id: 'app', x: 450, y: 200, type: 'ec2', label: 'App Server (Vuln)', icon: Server, critical: true },
        { id: 'bastion', x: 450, y: 400, type: 'ec2', label: 'Bastion Host', icon: Server },
        { id: 'db', x: 700, y: 300, type: 'rds', label: 'Customer DB', icon: Database, critical: true },
    ];

    const edges: Edge[] = [
        { from: 'internet', to: 'lb', critical: false },
        { from: 'lb', to: 'app', critical: true },
        { from: 'lb', to: 'bastion', critical: false },
        { from: 'app', to: 'db', critical: true },
        { from: 'bastion', to: 'db', critical: false },
    ];

    return (
        <div className="flex h-full gap-6">
            <div className="flex-1 glass-panel rounded-xl relative overflow-hidden p-6 flex flex-col">
                <div className="absolute top-4 left-4 z-10">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <ShieldAlert className="text-cyber-red" />
                        Attack Path Visualization
                    </h2>
                    <p className="text-gray-400 text-sm">Visualizing toxic combinations and lateral movement paths.</p>
                </div>

                <div className="flex-1 relative flex items-center justify-center">
                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                        <defs>
                            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="28" refY="3.5" orient="auto">
                                <polygon points="0 0, 10 3.5, 0 7" fill="#4b5563" />
                            </marker>
                            <marker id="arrowhead-critical" markerWidth="10" markerHeight="7" refX="28" refY="3.5" orient="auto">
                                <polygon points="0 0, 10 3.5, 0 7" fill="#ff003c" />
                            </marker>
                        </defs>
                        {edges.map((edge, i) => {
                            const start = nodes.find(n => n.id === edge.from)!;
                            const end = nodes.find(n => n.id === edge.to)!;
                            return (
                                <g key={i}>
                                    <motion.line
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1 }}
                                        transition={{ duration: 1.5, delay: i * 0.2 }}
                                        x1={start.x} y1={start.y}
                                        x2={end.x} y2={end.y}
                                        stroke={edge.critical ? '#ff003c' : '#4b5563'}
                                        strokeWidth={edge.critical ? 3 : 1}
                                        markerEnd={`url(#arrowhead${edge.critical ? '-critical' : ''})`}
                                        strokeDasharray={edge.critical ? "5 5" : "0"}
                                        className={edge.critical ? "animate-pulse" : ""}
                                    />
                                    {edge.critical && (
                                        <circle r="4" fill="#ff003c">
                                            <animateMotion dur="2s" repeatCount="indefinite" path={`M${start.x},${start.y} L${end.x},${end.y}`} />
                                        </circle>
                                    )}
                                </g>
                            );
                        })}
                    </svg>

                    <div className="relative w-[800px] h-[600px]">
                        {nodes.map((node) => {
                            const Icon = node.icon;
                            const isSelected = selectedNode?.id === node.id;
                            return (
                                <motion.div
                                    key={node.id}
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    whileHover={{ scale: 1.1 }}
                                    onClick={() => setSelectedNode(node)}
                                    style={{ left: node.x, top: node.y }}
                                    className={`absolute w-16 h-16 -ml-8 -mt-8 rounded-full flex items-center justify-center cursor-pointer border-2 shadow-[0_0_20px_rgba(0,0,0,0.5)] transition-all z-20
                                         ${node.critical ? 'bg-cyber-dark border-cyber-red shadow-[0_0_15px_var(--color-cyber-red)]' : 'bg-cyber-dark border-cyber-blue shadow-[0_0_15px_var(--color-cyber-blue)]'}
                                         ${isSelected ? 'ring-4 ring-white' : ''}
                                     `}
                                >
                                    <Icon className={`w-8 h-8 ${node.critical ? 'text-cyber-red' : 'text-cyber-blue'}`} />
                                    <span className="absolute -bottom-8 whitespace-nowrap text-xs font-bold bg-black/50 px-2 py-1 rounded backdrop-blur-sm">
                                        {node.label}
                                    </span>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Details Panel */}
            <AnimatePresence>
                {selectedNode ? (
                    <motion.div
                        initial={{ x: 300, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 300, opacity: 0 }}
                        className="w-80 glass-panel p-6 rounded-xl border-l-4 border-cyber-blue"
                    >
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <selectedNode.icon className="w-5 h-5" />
                            {selectedNode.label}
                        </h3>

                        <div className="space-y-4">
                            <div className="bg-cyber-black/50 p-3 rounded border border-cyber-gray">
                                <span className="text-xs text-gray-400 uppercase">Resource ID</span>
                                <p className="font-mono text-sm text-cyber-blue">i-0f9a8b7c6d5e4f3a2</p>
                            </div>

                            {selectedNode.critical && (
                                <div className="bg-cyber-red/10 border border-cyber-red/50 p-3 rounded">
                                    <h4 className="font-bold text-cyber-red text-sm mb-1 flex items-center gap-1">
                                        <ShieldAlert className="w-3 h-3" /> Toxic Combination
                                    </h4>
                                    <p className="text-xs text-gray-300">
                                        This instance is <strong>publicly exposed</strong> (0.0.0.0/0) AND has <strong>Admin Permissions</strong> to the Database.
                                    </p>
                                </div>
                            )}

                            <div>
                                <h4 className="text-sm font-bold mb-2">Connected Resources</h4>
                                <ul className="text-xs space-y-1 text-gray-400">
                                    <li>• VPC-prod-us-east-1</li>
                                    <li>• Subnet-public-1a</li>
                                    <li>• SG-allow-all-traffic</li>
                                </ul>
                            </div>

                            <button className="w-full cyber-button mt-4 text-sm">
                                Isolate Resource
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <div className="w-80 glass-panel p-6 rounded-xl flex items-center justify-center text-gray-500 text-center">
                        <p>Select a node to view details</p>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default GraphView;
