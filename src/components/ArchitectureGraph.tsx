import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Globe, Database, Server, Lock, Smartphone as Mobile, FileText, AlertTriangle, CheckCircle } from 'lucide-react';

const ArchitectureGraph = () => {
    return (
        <div className="w-full max-w-7xl mx-auto p-4 relative min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Circuit Lines */}
            <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
                <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-cyber-blue" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12 w-full items-center">

                {/* Left Column: Data Sources */}
                <div className="flex flex-col gap-6 items-end">
                    <SourceNode icon={<Globe />} label="Public Internet" delay={0} />
                    <SourceNode icon={<Database />} label="Cloud Databases" delay={0.5} />
                    <SourceNode icon={<Server />} label="Internal Servers" delay={1} />
                    <SourceNode icon={<Mobile />} label="Employee Devices" delay={1.5} />
                </div>

                {/* Center: The Core Processing Unit */}
                <div className="relative flex items-center justify-center">
                    {/* Animated Connection Lines */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        {/* Complex SVG connecting lines would go here, simulating with CSS for now */}
                    </div>

                    <div className="relative w-64 h-64">
                        {/* Outer Rotating Ring */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 border-2 border-dashed border-cyber-blue/30 rounded-full"
                        />
                        {/* Inner Counter-Rotating Ring */}
                        <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-4 border border-cyber-purple/30 rounded-full"
                        />

                        {/* Core Brain/Shield */}
                        <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute inset-0 flex items-center justify-center"
                        >
                            <div className="w-32 h-32 bg-cyber-dark rounded-full border-4 border-cyber-blue shadow-[0_0_50px_var(--color-cyber-blue)] flex items-center justify-center z-20">
                                <Shield className="w-16 h-16 text-white" />
                            </div>
                        </motion.div>

                        {/* Orbiting Particles */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 z-10"
                        >
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-cyber-green rounded-full shadow-[0_0_10px_var(--color-cyber-green)]" />
                        </motion.div>
                    </div>
                </div>

                {/* Right Column: Outcomes */}
                <div className="flex flex-col gap-6 items-start">
                    <OutcomeNode icon={<Lock />} label="Zero Trust Enforced" color="text-cyber-green" />
                    <OutcomeNode icon={<AlertTriangle />} label="Threats Neutralized" color="text-cyber-red" />
                    <OutcomeNode icon={<FileText />} label="Compliance Reports" color="text-cyber-blue" />
                    <OutcomeNode icon={<CheckCircle />} label="Auto-Remediation" color="text-cyber-purple" />
                </div>
            </div>

            {/* Simulated Data Packets */}
            <DataPacket delay={0} startY={20} endY={50} />
            <DataPacket delay={1.5} startY={40} endY={50} />
            <DataPacket delay={2.5} startY={60} endY={50} />
            <DataPacket delay={3.5} startY={80} endY={50} />

            <DataPacketOut delay={1} startY={50} endY={20} color="bg-cyber-green" />
            <DataPacketOut delay={2} startY={50} endY={40} color="bg-cyber-red" />
            <DataPacketOut delay={3} startY={50} endY={60} color="bg-cyber-blue" />
        </div>
    );
};

const SourceNode = ({ icon, label, delay }: { icon: any, label: string, delay: number }) => (
    <motion.div
        initial={{ x: -50, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ delay }}
        viewport={{ once: true }}
        className="flex items-center gap-4 bg-cyber-dark/80 p-3 rounded-lg border border-cyber-blue/20 hover:border-cyber-blue transition-colors w-48 justify-end group z-20"
    >
        <span className="text-sm font-mono text-gray-400 group-hover:text-white transition-colors">{label}</span>
        <div className="p-2 bg-cyber-blue/10 rounded-md text-cyber-blue shadow-[0_0_10px_rgba(0,240,255,0.1)]">
            {React.cloneElement(icon, { size: 20 })}
        </div>

    </motion.div>
);

const OutcomeNode = ({ icon, label, color }: { icon: any, label: string, color: string }) => (
    <motion.div
        initial={{ x: 50, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        viewport={{ once: true }}
        className="flex items-center gap-4 bg-cyber-dark/80 p-3 rounded-lg border border-white/10 hover:border-white/30 transition-colors w-52 z-20"
    >
        <div className={`p-2 bg-white/5 rounded-md ${color} shadow-lg`}>
            {React.cloneElement(icon, { size: 20 })}
        </div>
        <span className="text-sm font-mono text-gray-300 font-bold">{label}</span>
    </motion.div>
);

// Simplified flowing particles
const DataPacket = ({ delay, startY, endY }: { delay: number, startY: number, endY: number }) => (
    <motion.div
        initial={{ left: '25%', top: `${startY}%`, opacity: 0, scale: 0 }}
        animate={{
            left: '50%',
            top: `${endY}%`,
            opacity: [0, 1, 1, 0],
            scale: [0.5, 1, 1, 0.5]
        }}
        transition={{
            duration: 2,
            repeat: Infinity,
            delay: delay,
            ease: "easeInOut"
        }}
        className="absolute w-3 h-3 bg-cyber-blue rounded-full shadow-[0_0_10px_var(--color-cyber-blue)] z-0"
    />
);

const DataPacketOut = ({ delay, startY, endY, color }: { delay: number, startY: number, endY: number, color: string }) => (
    <motion.div
        initial={{ left: '50%', top: `${startY}%`, opacity: 0, scale: 0 }}
        animate={{
            left: '75%',
            top: `${endY}%`,
            opacity: [0, 1, 1, 0],
            scale: [0.5, 1, 1, 0.5]
        }}
        transition={{
            duration: 2,
            repeat: Infinity,
            delay: delay,
            ease: "easeInOut"
        }}
        className={`absolute w-3 h-3 ${color} rounded-full shadow-[0_0_10px_currentColor] z-0`}
    />
);

export default ArchitectureGraph;
