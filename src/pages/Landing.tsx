import React from 'react';
import { motion, animate, useScroll, useMotionTemplate, useMotionValue } from 'framer-motion';
import { Shield, Server, Zap, Globe, Lock, Cpu, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Electric3D from '../components/Electric3D';
import ArchitectureGraph from '../components/ArchitectureGraph';

const Landing = () => {
    const navigate = useNavigate();
    const { scrollYProgress } = useScroll();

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

            {/* Scroll Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-cyber-blue origin-left z-50"
                style={{ scaleX: scrollYProgress }}
            />

            {/* Background Grid Pattern */}
            {/* 3D Electric Background */}
            <Electric3D />

            {/* Glow Effect Top Left */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyber-blue/10 rounded-full blur-[100px] pointer-events-none" />

            {/* Hero Section */}
            <header className="relative z-10 container mx-auto px-6 min-h-screen flex flex-col justify-center items-center text-center py-20">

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
                    className="text-7xl md:text-9xl font-bold mb-4 font-mono tracking-tighter relative inline-block"
                >
                    <span
                        className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue via-white to-cyber-purple text-glow glitch"
                        data-text="KAVACH"
                    >
                        KAVACH
                    </span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="text-xl md:text-2xl text-gray-400 max-w-3xl mb-12 font-light"
                >
                    <TypewriterText text="AI-Powered Indigenous Cloud Security Platform." />
                    <br />
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2, duration: 0.5 }}
                        className="text-cyber-blue font-bold"
                    >
                        Detect. Prioritize. Remediate.
                    </motion.span>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="flex gap-6 mb-20"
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
                    className="w-full max-w-5xl glass-panel p-6 rounded-xl flex justify-around items-center"
                >
                    <div className="text-center">
                        <p className="text-3xl font-bold text-cyber-blue flex justify-center items-center gap-1">
                            <AnimatedCounter from={0} to={2458} />+
                        </p>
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

            {/* Problem / Solution Section */}
            <section className="py-24 relative z-10">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl font-bold mb-6">The Cloud Security <span className="text-cyber-red line-through decoration-2">Chaos</span></h2>
                            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                                Fragmented tools, alert fatigue, and blind spots. Traditional CSPMs drown you in noise while silent threats move laterally through your infrastructure.
                            </p>
                            <ul className="space-y-4">
                                {['450+ Hours wasted on false positives', 'Zero visibility into toxic combinations', 'Delayed compliance reporting'].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-300">
                                        <ShieldAlert className="text-cyber-red w-5 h-5 flex-shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-cyber-dark/50 p-8 rounded-2xl border border-cyber-red/20 relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-cyber-red/5 animate-pulse"></div>
                            {/* Scanning Laser Line */}
                            <motion.div
                                animate={{ top: ['0%', '100%', '0%'] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                className="absolute left-0 w-full h-1 bg-cyber-red shadow-[0_0_15px_#ff2a6d] z-20 opacity-50"
                            />

                            <div className="space-y-4 relative z-10">
                                <div className="bg-black/60 p-4 rounded border-l-4 border-cyber-red flex justify-between items-center transform transition-all hover:scale-105 hover:bg-black/80 cursor-pointer">
                                    <span className="text-cyber-red font-mono font-bold flex items-center gap-2">
                                        <ShieldAlert className="w-4 h-4 animate-pulse" /> CRITICAL ALERT
                                    </span>
                                    <span className="text-gray-500 text-sm">2m ago</span>
                                </div>
                                <div className="bg-black/60 p-4 rounded border-l-4 border-cyber-red flex justify-between items-center opacity-80">
                                    <span className="text-cyber-red font-mono font-bold">S3 BUCKET LEAK</span>
                                    <span className="text-gray-500 text-sm">15m ago</span>
                                </div>
                                <div className="bg-black/60 p-4 rounded border-l-4 border-orange-500 flex justify-between items-center opacity-60">
                                    <span className="text-orange-500 font-mono font-bold">IAM ESCALATION</span>
                                    <span className="text-gray-500 text-sm">1h ago</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* How It Works Pipeline */}
            <section className="py-24 bg-cyber-dark relative z-10 border-y border-cyber-gray/30">
                <div className="container mx-auto px-6 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-bold mb-16"
                    >
                        From Chaos to <span className="text-cyber-blue">Order</span>
                    </motion.h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                        {/* Connecting Line */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyber-blue/30 to-transparent -translate-y-1/2 z-0"></div>

                        <PipelineStep
                            number="01"
                            title="Connect"
                            desc="Agentless API integration with AWS, Azure, and GCP in minutes."
                            icon={<Zap />}
                        />
                        <PipelineStep
                            number="02"
                            title="Analyze"
                            desc="AI graph engine maps assets and identifies toxic combinations."
                            icon={<Cpu />}
                        />
                        <PipelineStep
                            number="03"
                            title="Remediate"
                            desc="One-click fix suggestions and auto-remediation for critical risks."
                            icon={<ShieldCheck />}
                        />
                    </div>
                </div>
            </section>

            {/* Architecture Graph Section */}
            <section className="py-24 bg-cyber-black relative z-10 overflow-hidden">
                <div className="container mx-auto px-6 relative">
                    <div className="text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl font-bold mb-4"
                        >
                            The <span className="text-cyber-blue">Neural Defense</span> Core
                        </motion.h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            Ingesting millions of signals across your hybrid cloud estate to predict, prevent, and protect in real-time.
                        </p>
                    </div>

                    <ArchitectureGraph />
                </div>
            </section>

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

            {/* Testimonials */}
            <section className="py-20 bg-cyber-dark relative z-10">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl font-bold mb-12">Trusted by Security Leaders</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <TestimonialCard
                            quote="Kavach cut our remediation time by 85%. The graph visualization finally helps us see what actually matters."
                            author="CISO, FinTech Unicorn"
                        />
                        <TestimonialCard
                            quote="The India-centric compliance reporting is a lifesaver for our audit cycles. Instant SEBI reports."
                            author="Director of Platform Eng, Banking Giant"
                        />
                        <TestimonialCard
                            quote="Damn crazy speed. We onboarded 500 accounts in less than 20 minutes. The UI is just... wow."
                            author="VP of Security, SaaS Co"
                        />
                    </div>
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

            {/* Footer */}
            <footer className="py-12 bg-black border-t border-cyber-gray/50 relative z-10">
                <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-6 md:mb-0">
                        <div className="text-2xl font-bold font-mono text-white mb-2">KAVACH</div>
                        <p className="text-gray-500 text-sm">Securing India's Digital sovereignty.</p>
                    </div>
                    <div className="flex gap-8 text-gray-400 text-sm">
                        <a href="#" className="hover:text-cyber-blue transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-cyber-blue transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-cyber-blue transition-colors">Contact Support</a>
                    </div>
                    <div className="mt-6 md:mt-0 text-gray-600 text-xs">
                        &copy; 2024 Kavach Security. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

// ... Sub-components ...

const PipelineStep = ({ number, title, desc, icon }: any) => {
    return (
        <SpotlightCard className="h-full">
            <div className="relative z-10">
                <div className="w-16 h-16 bg-cyber-blue/10 rounded-full flex items-center justify-center mx-auto mb-6 text-cyber-blue border border-cyber-blue/30 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                    {icon}
                </div>
                <div className="absolute top-4 right-4 text-5xl font-bold text-gray-800 opacity-50 font-mono pointer-events-none">
                    {number}
                </div>
                <h3 className="text-xl font-bold mb-2">{title}</h3>
                <p className="text-gray-400 text-sm">{desc}</p>
            </div>
        </SpotlightCard>
    );
};

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => {
    return (
        <SpotlightCard className="h-full">
            <div className="bg-cyber-gray/50 p-4 rounded-lg inline-block mb-4 group-hover:scale-110 transition-transform duration-300 border border-white/5">
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-3 group-hover:text-cyber-blue transition-colors">{title}</h3>
            <p className="text-gray-400 leading-relaxed">{desc}</p>
        </SpotlightCard>
    );
};

const TestimonialCard = ({ quote, author }: any) => (
    <div className="glass-panel p-6 rounded-xl border border-cyber-gray hover:border-cyber-blue/30 transition-colors text-left">
        <div className="text-cyber-blue text-4xl font-serif mb-4 leading-none">"</div>
        <p className="text-gray-300 mb-6 italic">{quote}</p>
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
            <p className="text-sm font-bold text-white">{author}</p>
        </div>
    </div>
);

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

function SpotlightCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <div
            className={`group relative border border-cyber-blue/20 bg-cyber-dark/80 overflow-hidden rounded-xl px-8 py-8 shadow-2xl ${className}`}
            onMouseMove={handleMouseMove}
        >
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(0, 240, 255, 0.15),
              transparent 80%
            )
          `,
                }}
            />
            {children}
        </div>
    );
}

const TypewriterText = ({ text }: { text: string }) => {
    const [displayedText, setDisplayedText] = React.useState('');

    React.useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            setDisplayedText((prev) => prev + text.charAt(index));
            index++;
            if (index === text.length) clearInterval(interval);
        }, 50);
        return () => clearInterval(interval);
    }, [text]);

    return (
        <span className="font-mono">
            {displayedText}
            <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="inline-block w-2 h-5 bg-cyber-blue ml-1 align-middle"
            />
        </span>
    );
};

const AnimatedCounter = ({ from, to }: { from: number, to: number }) => {
    const nodeRef = React.useRef<HTMLSpanElement>(null);

    React.useEffect(() => {
        const node = nodeRef.current;
        if (!node) return;

        const controls = animate(from, to, {
            duration: 2,
            onUpdate(value: number) {
                node.textContent = value.toFixed(0);
            }
        });

        return () => controls.stop();
    }, [from, to]);

    return <span ref={nodeRef} />;
};

export default Landing;
