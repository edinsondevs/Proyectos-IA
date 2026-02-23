import {
	Clock,
	Facebook,
	Instagram,
	MapPin,
	MessageSquare,
} from "lucide-react";

export const Location = () => (
	<section id='location'>
		<div className='container grid grid-2 items-center'>
			<div>
				<h2
					className='uppercase'
					style={{ fontSize: "3rem", marginBottom: "40px" }}>
					Vení a <span className='gold-text'>visitarnos</span>
				</h2>
				<div
					style={{
						display: "flex",
						flexDirection: "column",
						gap: "30px",
					}}>
					<div
						className='flex'
						style={{ gap: "20px" }}>
						<MapPin
							className='gold-text'
							style={{ flexShrink: 0 }}
							size={28}
						/>
						<div>
							<h4
								className='uppercase'
								style={{
									fontSize: "1.2rem",
									marginBottom: "5px",
								}}>
								Dirección
							</h4>
							<p style={{ color: "var(--text-secondary)" }}>
								Av. Santa Fe 1234, CABA
								<br />
								Buenos Aires, Argentina
							</p>
						</div>
					</div>
					<div
						className='flex'
						style={{ gap: "20px" }}>
						<Clock
							className='gold-text'
							style={{ flexShrink: 0 }}
							size={28}
						/>
						<div>
							<h4
								className='uppercase'
								style={{
									fontSize: "1.2rem",
									marginBottom: "5px",
								}}>
								Horarios
							</h4>
							<p style={{ color: "var(--text-secondary)" }}>
								Lunes a Sábados: 10:00 - 20:00 hs
								<br />
								Domingos: Cerrado (Descanso de leyendas)
							</p>
						</div>
					</div>
					<div
						className='flex'
						style={{ gap: "20px" }}>
						<MessageSquare
							className='gold-text'
							style={{ flexShrink: 0 }}
							size={28}
						/>
						<div>
							<h4
								className='uppercase'
								style={{
									fontSize: "1.2rem",
									marginBottom: "5px",
								}}>
								Contacto
							</h4>
							<p style={{ color: "var(--text-secondary)" }}>
								+54 9 11 2233 4455
								<br />
								hola@elcapitanbarber.ar
							</p>
						</div>
					</div>
				</div>
				<div
					className='flex'
					style={{ gap: "20px", marginTop: "50px" }}>
					<a
						href='https://www.instagram.com/'
						style={{
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							width: "52px",
							height: "52px",
							background: "var(--bg-tertiary)",
							borderRadius: "50%",
						}}>
						<Instagram size={24} />
					</a>
					<a
						href='https://www.facebook.com/'
						style={{
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							width: "52px",
							height: "52px",
							background: "var(--bg-tertiary)",
							borderRadius: "50%",
						}}>
						<Facebook size={24} />
					</a>
				</div>
			</div>
			<div
				style={{
					height: "450px",
					background: "var(--bg-tertiary)",
					borderRadius: "12px",
					overflow: "hidden",
					border: "1px solid rgba(255,255,255,0.05)",
					filter: "grayscale(1)",
					transition: "0.7s",
				}}
				className='map-container'>
				<iframe
					title='Map'
					src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.016713276831!2d-58.38375968477038!3d-34.603738880459!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccacc3649610b%3A0x6b81ebb5d2786a4!2sObelisco!5e0!3m2!1ses-419!2sar!4v1625450000000!5m2!1ses-419!2sar'
					width='100%'
					height='100%'
					style={{ border: 0 }}
					allowFullScreen={true}
					loading='lazy'></iframe>
			</div>
			<style>{`
        .map-container:hover { filter: grayscale(0); }
      `}</style>
		</div>
	</section>
);
