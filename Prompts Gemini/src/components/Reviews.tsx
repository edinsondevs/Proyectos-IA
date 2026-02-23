import { Quote, Star } from "lucide-react";

export const Reviews = () => (
    <section
        id='reviews'
        style={{ background: "var(--bg-secondary)" }}>
        <div className='container'>
            <div
                className='text-center'
                style={{ marginBottom: "60px" }}>
                <h2
                    className='uppercase'
                    style={{ fontSize: "2.5rem", marginBottom: "15px" }}>
                    Lo que dicen{" "}
                    <span className='gold-text'>nuestros clientes</span>
                </h2>
                <div
                    style={{
                        width: "80px",
                        height: "3px",
                        background: "var(--accent-gold)",
                        margin: "0 auto",
                    }}></div>
            </div>
            <div className='grid grid-3'>
                <div className='review-card'>
                    <Quote
                        className='quote-icon'
                        size={40}
                    />
                    <div className='stars'>
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                size={16}
                                fill='currentColor'
                            />
                        ))}
                    </div>
                    <p className='review-text'>
                        "La mejor atención de la zona. El detalle en el corte es
                        de otro nivel, se nota la pasión y la técnica."
                    </p>
                    <div className='review-author'>Juan Manuel</div>
                </div>
                <div className='review-card'>
                    <Quote
                        className='quote-icon'
                        size={40}
                    />
                    <div className='stars'>
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                size={16}
                                fill='currentColor'
                            />
                        ))}
                    </div>
                    <p className='review-text'>
                        "Ambiente increíble y los chicos unos capos. Reservé por
                        WhatsApp y me atendieron al toque. 10 puntos."
                    </p>
                    <div className='review-author'>Lucas G.</div>
                </div>
                <div className='review-card'>
                    <Quote
                        className='quote-icon'
                        size={40}
                    />
                    <div className='stars'>
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                size={16}
                                fill='currentColor'
                            />
                        ))}
                    </div>
                    <p className='review-text'>
                        "Un ritual necesario. El afeitado con toalla caliente es
                        un viaje de ida. Totalmente recomendado para relajarse."
                    </p>
                    <div className='review-author'>Roberto F.</div>
                </div>
            </div>
        </div>
    </section>
);

