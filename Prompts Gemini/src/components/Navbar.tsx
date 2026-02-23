import { AnimatePresence, motion } from "framer-motion";
import { Menu, Scissors, X } from "lucide-react";
import { useEffect, useState } from "react";
export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={isScrolled ? "scrolled" : ""}>
            <div className='container nav-content'>
                <div className='flex items-center gap-10'>
                    <Scissors
                        className='gold-text'
                        size={32}
                    />
                    <span
                        className='brand-font'
                        style={{
                            fontSize: "1.8rem",
                            fontWeight: 800,
                            letterSpacing: "-1px",
                        }}>
                        EL CAPITÁN
                    </span>
                </div>

                {/* Desktop Menu */}
                <div className='nav-links hidden-mobile'>
                    <a href='#home'>Inicio</a>
                    <a href='#about'>Nosotros</a>
                    <a href='#services'>Servicios</a>
                    <a href='#reviews'>Reseñas</a>
                    <a href='#location'>Ubicación</a>
                    <a
                        href='https://wa.me/5491122334455'
                        target='_blank'
                        className='btn-primary'
                        style={{ padding: "10px 25px" }}>
                        Reservar
                    </a>
                </div>

                {/* Mobile Toggle */}
                <div
                    className='md-show'
                    style={{ display: "none" }}>
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        style={{
                            background: "none",
                            border: "none",
                            color: "white",
                            cursor: "pointer",
                        }}>
                        {isMobileMenuOpen ? (
                            <X size={32} />
                        ) : (
                            <Menu size={32} />
                        )}
                    </button>
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .md-show { display: block !important; }
        }
      `}</style>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className='glass'
                        style={{
                            position: "absolute",
                            top: "100%",
                            left: 0,
                            width: "100%",
                            padding: "30px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "20px",
                            textAlign: "center",
                            textTransform: "uppercase",
                            letterSpacing: "2px",
                            fontWeight: 600,
                        }}>
                        <a
                            href='#home'
                            onClick={() => setIsMobileMenuOpen(false)}>
                            Inicio
                        </a>
                        <a
                            href='#about'
                            onClick={() => setIsMobileMenuOpen(false)}>
                            Nosotros
                        </a>
                        <a
                            href='#services'
                            onClick={() => setIsMobileMenuOpen(false)}>
                            Servicios
                        </a>
                        <a
                            href='#reviews'
                            onClick={() => setIsMobileMenuOpen(false)}>
                            Reseñas
                        </a>
                        <a
                            href='#location'
                            onClick={() => setIsMobileMenuOpen(false)}>
                            Ubicación
                        </a>
                        <a
                            href='https://wa.me/5491122334455'
                            target='_blank'
                            className='btn-primary'>
                            Reservá tu lugar
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
