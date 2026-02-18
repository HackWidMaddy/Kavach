import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Server, Zap, Globe, Lock, Cpu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
    const navigate = useNavigate();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };



    return (
        <div className="min-h-screen bg-cyber-black text-white overflow-hidden relative selection:bg-cyber-blue selection:text-cyber-black">

            {/* Background Grid Pattern */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle, #0a0a1f 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
            </div>

            {/* Glow Effect Top Left */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyber-blue/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Hero Section */}
            <header className="relative z-10 container mx-auto px-6 h-screen flex flex-col justify-center items-center text-center">

                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="mb-6 relative"
                >
                    <div className="absolute -inset-1 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-full blur opacity-30 animate-pulse"></div>
                    <Shield className="w-24 h-24 text-cyber-blue relative z-10" />
                </motion.div>

                <motion.h1
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-7xl md:text-9xl font-bold mb-4 font-mono tracking-tighter"
                >
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue via-white to-cyber-purple text-glow">
                        KAVACH
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="text-xl md:text-2xl text-gray-400 max-w-3xl mb-12 font-light"
                >
                    AI-Powered Indigenous Multi-Cloud Security Posture Management Platform.
                    <br />
                    <span className="text-cyber-blue font-bold">Detect. Prioritize. Remediate.</span>
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="flex gap-6"
                >
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="cyber-button group"
                    >
                        <span className="relative z-10 group-hover:text-cyber-black transition-colors">LAUNCH PLATFORM</span>
                    </button>
                    <button className="cyber-button-outline">
                        VIEW DEMO
                    </button>
                </motion.div>

                {/* Stats Bar at Bottom of Hero */}
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 0.8 }}
                    className="absolute bottom-10 w-full max-w-5xl glass-panel p-6 rounded-xl flex justify-around items-center"
                >
                    <div className="text-center">
                        <p className="text-3xl font-bold text-cyber-blue">2,000+</p>
                        <p className="text-xs text-gray-400 uppercase tracking-widest">Weekly Attacks Blocked</p>
                    </div>
                    <div className="w-px h-10 bg-gray-700"></div>
                    <div className="text-center">
                        <p className="text-3xl font-bold text-cyber-green">99.2%</p>
                        <p className="text-xs text-gray-400 uppercase tracking-widest">Detection Accuracy</p>
                    </div>
                    <div className="w-px h-10 bg-gray-700"></div>
                    <div className="text-center">
                        <p className="text-3xl font-bold text-cyber-purple">0s</p>
                        <p className="text-xs text-gray-400 uppercase tracking-widest">Latency Drift</p>
                    </div>
                </motion.div>
            </header>

            {/* Features Section */}
            <section className="py-20 bg-cyber-dark relative z-10">
                <div className="container mx-auto px-6">
                    <motion.h2
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-16 text-center"
                    >
                        Indigenous <span className="text-cyber-blue">Innovation</span>
                    </motion.h2>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    >
                        <FeatureCard
                            icon={<Zap className="w-10 h-10 text-cyber-blue" />}
                            title="AI-Driven Analysis"
                            desc="Proprietary ML models for anomaly detection with <5% false positive rates."
                        />
                        <FeatureCard
                            icon={<Server className="w-10 h-10 text-cyber-purple" />}
                            title="Hybrid Architecture"
                            desc="Agentless-first scanning combined with intelligent agent deployment for crown jewels."
                        />
                        <FeatureCard
                            icon={<Globe className="w-10 h-10 text-cyber-green" />}
                            title="India-First Compliance"
                            desc="Native support for RBI, SEBI, and UIDAI data protection frameworks."
                        />
                        <FeatureCard
                            icon={<Cpu className="w-10 h-10 text-cyber-red" />}
                            title="IaC Integration"
                            desc="Shift-left security with real-time Infrastructure-as-Code drift detection."
                        />
                        <FeatureCard
                            icon={<Lock className="w-10 h-10 text-white" />}
                            title="Graph Security"
                            desc="Neo4j-powered attack path validation to visualize toxic combinations."
                        />
                        <FeatureCard
                            icon={<Shield className="w-10 h-10 text-cyber-blue" />}
                            title="Zero Trust"
                            desc="Continuous verification of every user and device accessing your cloud."
                        />
                    </motion.div>
                </div>
            </section>
            {/* Team Section */}
            <section className="py-20 bg-cyber-black relative z-10 border-t border-cyber-gray/30">
                <div className="container mx-auto px-6 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-bold mb-16"
                    >
                        Built by <span className="text-cyber-purple">Team Voldemort</span>
                    </motion.h2>

                    <div className="flex flex-wrap justify-center gap-10">
                        <TeamMember name="Rohan Pawar" role="Team Lead" expertise="Cloud Arch & DevSecOps" />
                        <TeamMember name="Sarthak Bhosale" role="Security Researcher" expertise="Compliance & Cloud Security" />
                        <TeamMember name="Madhav Shah" role="AI/ML Engineer" expertise="Machine Learning & Graph DB" />
                    </div>
                </div>
            </section>
        </div>
    );
};

const TeamMember = ({ name, role, expertise }: { name: string, role: string, expertise: string }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        whileHover={{ y: -10 }}
        viewport={{ once: true }}
        className="glass-panel p-8 rounded-xl w-80 relative overflow-hidden group"
    >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyber-blue to-cyber-purple transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
        <div className="w-24 h-24 bg-gray-700/50 rounded-full mx-auto mb-4 border-2 border-cyber-gray group-hover:border-cyber-blue transition-colors overflow-hidden">
            {/* Placeholder Avatar */}
            <div className="w-full h-full bg-gradient-to-br from-cyber-dark to-cyber-gray flex items-center justify-center text-2xl font-bold text-gray-500">
                {name.charAt(0)}
            </div>
        </div>
        <h3 className="text-xl font-bold text-white group-hover:text-cyber-blue transition-colors">{name}</h3>
        <p className="text-cyber-purple font-medium mb-2">{role}</p>
        <p className="text-sm text-gray-400">{expertise}</p>
    </motion.div>
);

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
    <motion.div
        variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 }
        }}
        className="glass-panel p-8 rounded-xl hover:border-cyber-blue/50 transition-colors group cursor-default"
    >
        <div className="bg-cyber-gray/50 p-4 rounded-lg inline-block mb-4 group-hover:scale-110 transition-transform duration-300">
            {icon}
        </div>
        <h3 className="text-xl font-bold mb-3 group-hover:text-cyber-blue transition-colors">{title}</h3>
        <p className="text-gray-400 leading-relaxed">{desc}</p>
    </motion.div>
);

export default Landing;
