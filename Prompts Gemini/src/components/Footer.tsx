import { Scissors } from "lucide-react";

export const Footer = () => (
    <footer
        style={{
            padding: "60px 0",
            borderTop: "1px solid rgba(255,255,255,0.05)",
            background: "var(--bg-primary)",
            textAlign: "center",
        }}>
        <div className='container'>
            <div
                className='flex justify-center items-center gap-10'
                style={{ marginBottom: "30px" }}>
                <Scissors
                    className='gold-text'
                    size={24}
                />
                <span
                    className='brand-font'
                    style={{ fontSize: "1.5rem", fontWeight: 800 }}>
                    EL CAPITÁN
                </span>
            </div>
            <p
                style={{
                    color: "var(--text-muted)",
                    fontSize: "0.8rem",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                    marginBottom: "15px",
                }}>
                &copy; {new Date().getFullYear()} El Capitán Barbería Argentina.
                Todos los derechos reservados.
            </p>
            <p style={{ color: "rgba(255,255,255,0.1)", fontSize: "0.7rem" }}>
                Arte y Tradición en cada corte.
            </p>
        </div>
    </footer>
);
