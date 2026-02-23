export 
const About = () => (
    <section
        id='about'
        style={{ background: "var(--bg-secondary)" }}>
        <div className='container grid grid-2 items-center'>
            <div style={{ position: "relative" }}>
                <img
                    src='https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop'
                    alt='Barber Shop'
                    style={{
                        width: "100%",
                        borderRadius: "12px",
                        boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
                        position: "relative",
                        zIndex: 10,
                    }}
                />
                <div
                    style={{
                        position: "absolute",
                        top: "-20px",
                        left: "-20px",
                        width: "100px",
                        height: "100px",
                        background: "var(--accent-gold)",
                        opacity: 0.1,
                        borderRadius: "50%",
                        filter: "blur(40px)",
                    }}></div>
            </div>
            <div>
                <h2 style={{ fontSize: "3rem", marginBottom: "30px" }}>
                    NUESTRA <span className='gold-text'>PASIÓN</span>
                </h2>
                <p
                    style={{
                        color: "var(--text-secondary)",
                        marginBottom: "20px",
                        fontSize: "1.1rem",
                    }}>
                    Fundada en el corazón de Argentina, nuestra barbería nace de
                    la pasión por el oficio clásico. Creemos que un corte de
                    pelo no es solo mantenimiento, es un ritual de confianza.
                </p>
                <p
                    style={{
                        color: "var(--text-secondary)",
                        marginBottom: "30px",
                        fontSize: "1.1rem",
                    }}>
                    Combinamos las técnicas de la vieja escuela con las
                    tendencias más audaces para que cada cliente salga
                    sintiéndose su mejor versión. Acá no solo cortamos el pelo,
                    forjamos el carácter de un caballero.
                </p>
                <div
                    className='grid grid-2'
                    style={{ gap: "30px" }}>
                    <div>
                        <h4
                            style={{
                                color: "var(--accent-gold)",
                                fontSize: "2.5rem",
                                fontWeight: 800,
                            }}>
                            25+
                        </h4>
                        <p
                            className='uppercase'
                            style={{
                                fontSize: "0.7rem",
                                letterSpacing: "2px",
                                color: "var(--text-muted)",
                            }}>
                            Años de experiencia
                        </p>
                    </div>
                    <div>
                        <h4
                            style={{
                                color: "var(--accent-gold)",
                                fontSize: "2.5rem",
                                fontWeight: 800,
                            }}>
                            10k+
                        </h4>
                        <p
                            className='uppercase'
                            style={{
                                fontSize: "0.7rem",
                                letterSpacing: "2px",
                                color: "var(--text-muted)",
                            }}>
                            Clientes conformes
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>
);
