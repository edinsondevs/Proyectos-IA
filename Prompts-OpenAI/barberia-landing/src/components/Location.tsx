"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { MapPin, Clock, Phone } from "lucide-react";

export default function Location() {
	return (
		<section
			className='py-24 px-4'
			id='ubicacion'>
			<div className='max-w-6xl mx-auto'>
				<div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
					<motion.div
						initial={{ opacity: 0, x: -30 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8 }}
						viewport={{ once: true }}>
						<h2 className='text-3xl md:text-5xl font-bold mb-6'>
							{siteConfig.location.title}
						</h2>
						<p className='text-gray-400 text-lg mb-8 leading-relaxed'>
							{siteConfig.location.seoLocal}
						</p>

						<div className='space-y-6'>
							<div className='flex items-start gap-4'>
								<div className='p-3 rounded-2xl bg-brand-gold/10 text-brand-gold mt-1'>
									<MapPin size={24} />
								</div>
								<div>
									<h3 className='font-bold text-white uppercase tracking-wider text-sm mb-1'>
										Dirección
									</h3>
									<p className='text-gray-300'>
										{siteConfig.contact.address}
									</p>
								</div>
							</div>

							<div className='flex items-start gap-4'>
								<div className='p-3 rounded-2xl bg-brand-gold/10 text-brand-gold mt-1'>
									<Clock size={24} />
								</div>
								<div>
									<h3 className='font-bold text-white uppercase tracking-wider text-sm mb-1'>
										Horarios
									</h3>
									<p className='text-gray-300'>
										Mar a Sab: 10:00 - 20:00
									</p>
									<p className='text-gray-300'>
										Lunes y Domingos: Cerrado
									</p>
								</div>
							</div>

							<div className='flex items-start gap-4'>
								<div className='p-3 rounded-2xl bg-brand-gold/10 text-brand-gold mt-1'>
									<Phone size={24} />
								</div>
								<div>
									<h3 className='font-bold text-white uppercase tracking-wider text-sm mb-1'>
										Teléfono / Turnos
									</h3>
									<p className='text-gray-300'>
										{siteConfig.contact.whatsapp}
									</p>
								</div>
							</div>
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, x: 30 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8 }}
						viewport={{ once: true }}
						className='aspect-4/3 w-full rounded-3xl overflow-hidden bg-brand-gray border border-white/5 relative group shadow-2xl'>
						{/* Real Google Maps Embed */}
						<iframe
							src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3285.538183020692!2d-58.45543662426116!3d-34.56525167296768!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcb5d0891f7447%3A0xe5e8e89e7e7a8e8b!2sMoldes+1352%2C+C1426+CABA!5e0!3m2!1ses-419!2sar!4v1711111111111'
							width='100%'
							height='100%'
							style={{
								border: 0,
								filter: "grayscale(1) invert(0.9) contrast(1.2)",
							}}
							allowFullScreen={true}
							loading='lazy'
							referrerPolicy='no-referrer-when-downgrade'
							className='absolute inset-0 z-0'></iframe>

						<div className='absolute inset-0 flex items-center justify-center bg-brand-dark/10 group-hover:bg-brand-dark/0 transition-colors z-10'>
							<a
								href={siteConfig.contact.googleMapsLink}
								target='_blank'
								rel='noopener noreferrer'
								className='gold-gradient text-brand-dark px-6 py-3 rounded-full font-bold shadow-xl transition-transform hover:scale-105'>
								Abrir en Google Maps
							</a>
						</div>
					</motion.div>
				</div>
			</div>
		</section>
	);
}
