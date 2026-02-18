import { motion } from 'framer-motion';

const Electric3D = () => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {/* 3D Perspective Container */}
            <div className="absolute inset-0" style={{ perspective: '1000px' }}>

                {/* Moving Grid Floor */}
                <motion.div
                    animate={{
                        backgroundPosition: ['0px 0px', '0px 100px']
                    }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 2
                    }}
                    className="absolute inset-0 w-full h-[200%] origin-top"
                    style={{
                        backgroundImage: `
                            linear-gradient(to right, rgba(0, 240, 255, 0.1) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(0, 240, 255, 0.1) 1px, transparent 1px)
                        `,
                        backgroundSize: '50px 50px',
                        transform: 'rotateX(60deg) translateY(-20%)',
                        maskImage: 'linear-gradient(to bottom, transparent 0%, black 30%, black 80%, transparent 100%)'
                    }}
                />

                {/* Vertical Data Beams */}
                {[...Array(5)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, height: 0, top: '100%' }}
                        animate={{
                            opacity: [0, 1, 0],
                            height: ['0%', '100%', '0%'],
                            top: ['100%', '0%', '-100%']
                        }}
                        transition={{
                            repeat: Infinity,
                            duration: 3 + Math.random() * 2,
                            delay: Math.random() * 5,
                            ease: "easeInOut"
                        }}
                        className="absolute w-[2px] bg-gradient-to-t from-transparent via-cyber-blue to-transparent shadow-[0_0_15px_#00f0ff]"
                        style={{
                            left: `${10 + Math.random() * 80}%`,
                            transform: 'rotateX(60deg)'
                        }}
                    />
                ))}
            </div>

            {/* Floating Electric Particles */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={`particle-${i}`}
                    animate={{
                        y: [Math.random() * 1000, -100],
                        opacity: [0, 1, 0],
                        scale: [0, Math.random() * 1.5, 0]
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 5 + Math.random() * 5,
                        delay: Math.random() * 5,
                        ease: "linear"
                    }}
                    className="absolute bg-cyber-blue rounded-full blur-[1px] shadow-[0_0_5px_#00f0ff]"
                    style={{
                        width: Math.random() * 4 + 1,
                        height: Math.random() * 4 + 1,
                        left: `${Math.random() * 100}%`
                    }}
                />
            ))}

            {/* Lightning Flashes */}
            {[...Array(3)].map((_, i) => (
                <motion.div
                    key={`flash-${i}`}
                    animate={{
                        opacity: [0, 0.1, 0],
                        x: [Math.random() * 100, Math.random() * 100 - 50]
                    }}
                    transition={{
                        repeat: Infinity,
                        repeatDelay: 2 + Math.random() * 5,
                        duration: 0.2
                    }}
                    className="absolute inset-0 bg-cyber-blue mix-blend-overlay"
                />
            ))}
        </div>
    );
};

export default Electric3D;
