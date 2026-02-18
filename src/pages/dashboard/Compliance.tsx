import { FileText, Download, CheckCircle, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Compliance = () => {
    const frameworks: { name: string; score: number; passing: number; failing: number }[] = [
        { name: 'RBI Cyber Security Framework', score: 92, passing: 45, failing: 4 },
        { name: 'SEBI Cloud Guidelines', score: 88, passing: 32, failing: 5 },
        { name: 'CIS AWS Benchmarks v1.4', score: 95, passing: 120, failing: 6 },
        { name: 'UIDAI Aadhaar Data Security', score: 100, passing: 28, failing: 0 },
    ];

    return (
        <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Compliance & Governance</h1>
                    <p className="text-gray-400">Automated audit reports for Indian regulatory standards.</p>
                </div>
                <button className="cyber-button flex items-center gap-2">
                    <Download className="w-4 h-4" /> Export All Reports
                </button>
            </div>

            <div className="grid gap-6">
                {frameworks.map((fw, i) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={fw.name}
                        className="glass-panel p-6 rounded-xl flex items-center justify-between group hover:bg-cyber-gray/30 transition-colors"
                    >
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-cyber-blue/10 rounded-lg text-cyber-blue">
                                <FileText className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg group-hover:text-cyber-blue transition-colors">{fw.name}</h3>
                                <div className="flex gap-4 text-sm mt-1">
                                    <span className="text-cyber-green flex items-center gap-1"><CheckCircle className="w-3 h-3" /> {fw.passing} Passed</span>
                                    <span className="text-cyber-red flex items-center gap-1"><XCircle className="w-3 h-3" /> {fw.failing} Failed</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-6 w-1/3">
                            <div className="flex-1">
                                <div className="flex justify-between text-sm mb-1">
                                    <span>Score</span>
                                    <span className="font-bold">{fw.score}%</span>
                                </div>
                                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-cyber-blue rounded-full transition-all duration-1000"
                                        style={{ width: `${fw.score}%` }}
                                    ></div>
                                </div>
                            </div>
                            <button className="text-gray-400 hover:text-white">
                                <Download className="w-5 h-5" />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Compliance;
