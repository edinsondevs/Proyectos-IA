import { Clock, Scissors, Star, User } from "lucide-react";

export const Services = () => (
    <section id='services'>
        <div className='container'>
            <div
                className='text-center'
                style={{ marginBottom: "60px" }}>
                <h2
                    className='uppercase'
                    style={{ fontSize: "3rem", marginBottom: "15px" }}>
                    Servicios <span className='gold-text'>Premium</span>
                </h2>
                <div
                    style={{
                        width: "80px",
                        height: "3px",
                        background: "var(--accent-gold)",
                        margin: "0 auto",
                    }}></div>
            </div>
            <div
                className='grid grid-4'
                style={{ gap: "30px" }}>
                <div className='service-card'>
                    <div className='service-icon'>
                        <Scissors size={32} />
                    </div>
                    <h3>Corte de Cabello</h3>
                    <p>
                        Clásico o moderno, adaptado a tu estilo y fisonomía
                        facial.
                    </p>
                    <div className='service-price'>$15.000</div>
                </div>
                <div className='service-card'>
                    <div className='service-icon'>
                        <User size={32} />
                    </div>
                    <h3>Recorte de Barba</h3>
                    <p>
                        Perfilado, hidratación y mantenimiento con productos
                        premium.
                    </p>
                    <div className='service-price'>$8.000</div>
                </div>
                <div className='service-card'>
                    <div className='service-icon'>
                        <Clock size={32} />
                    </div>
                    <h3>Afeitado Tradicional</h3>
                    <p>
                        La experiencia clásica con toalla caliente y navaja
                        profesional.
                    </p>
                    <div className='service-price'>$10.000</div>
                </div>
                <div className='service-card'>
                    <div className='service-icon'>
                        <Star size={32} />
                    </div>
                    <h3>Perfilado de Cejas</h3>
                    <p>
                        El detalle sutil que marca la diferencia en tu impacto
                        visual.
                    </p>
                    <div className='service-price'>$4.000</div>
                </div>
            </div>
        </div>
    </section>
);
