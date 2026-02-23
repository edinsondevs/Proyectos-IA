import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export const Hero = () => (
    <section
        id='home'
        className='hero'>
        <div
            className='hero-bg'
            style={{
                backgroundImage:
                    "url('https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop')",
            }}></div>

        <div className='container hero-content'>
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className='subtitle'>
                Estilo • Tradición • Confianza
            </motion.p>
            <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}>
                FORJANDO <span className='gold-text'>LEYENDAS</span> DESDE 1995
            </motion.h1>
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className='mb-40'
                style={{
                    fontSize: "1.25rem",
                    color: "var(--text-secondary)",
                    maxWidth: "700px",
                    margin: "0 auto 40px",
                }}>
                Vení a vivir la experiencia que tu imagen merece. El equilibrio
                perfecto entre lo clásico y lo moderno en el corazón de Buenos
                Aires.
            </motion.p>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}>
                <a
                    href='#services'
                    className='btn-primary'>
                    Explorá nuestros servicios <ArrowRight size={20} />
                </a>
            </motion.div>
        </div>
    </section>
);
