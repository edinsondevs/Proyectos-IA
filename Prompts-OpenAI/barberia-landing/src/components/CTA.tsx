"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { MessageCircle } from "lucide-react";

export default function CTA() {
	const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
		siteConfig.contact.message,
	)}`;

	return (
		<section className='py-24 px-4 bg-brand-dark overflow-hidden relative'>
			{/* Background Decoration */}
			<div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-brand-gold/5 rounded-full z-0' />
			<div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-brand-gold/5 rounded-full z-0' />

			<div className='max-w-4xl mx-auto text-center relative z-10'>
				<motion.h2
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					viewport={{ once: true }}
					className='text-4xl md:text-6xl font-black mb-8 leading-tight'>
					¿LISTO PARA UN <br />
					<span className='text-gold-gradient tracking-tighter'>
						NUEVO LOOK?
					</span>
				</motion.h2>

				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.2 }}
					viewport={{ once: true }}>
					<a
						href={whatsappUrl}
						target='_blank'
						rel='noopener noreferrer'
						className='inline-flex items-center gap-3 gold-gradient hover:bg-brand-gold-hover text-brand-dark px-10 py-5 rounded-full font-black text-xl transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-brand-gold/40 uppercase'>
						<MessageCircle
							size={24}
							fill='currentColor'
						/>
						Hablá con nosotros
					</a>
					<p className='mt-6 text-gray-500 font-medium'>
						Atendemos de Martes a Sábados
					</p>
				</motion.div>
			</div>
		</section>
	);
}
