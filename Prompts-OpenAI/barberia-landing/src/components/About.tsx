"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";

export default function About() {
	return (
		<section className='py-24 px-4 bg-brand-gray/30 overflow-hidden'>
			<div className='max-w-6xl mx-auto'>
				<div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
					<motion.div
						initial={{ opacity: 0, x: -50 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8 }}
						viewport={{ once: true }}
						className='order-2 md:order-1'>
						<div className='glass-card p-8 md:p-12 rounded-3xl relative'>
							<div className='absolute -top-6 -left-6 w-20 h-20 border-t-4 border-l-4 border-brand-gold rounded-tl-3xl -z-10' />
							<h2 className='text-3xl md:text-5xl font-bold mb-8 text-gold-gradient leading-tight'>
								{siteConfig.about.title}
							</h2>
							<p className='text-lg md:text-xl text-gray-300 leading-relaxed mb-6'>
								{siteConfig.about.text}
							</p>
							<div className='flex items-center gap-4 text-brand-gold font-bold'>
								<div className='h-px w-12 bg-brand-gold' />
								<span>Elegancia & Estilo</span>
							</div>
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, x: 50 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8 }}
						viewport={{ once: true }}
						className='order-1 md:order-2 relative'>
						<div className='aspect-square rounded-3xl overflow-hidden border border-white/10 rotate-3 transition-transform hover:rotate-0 duration-500 shadow-2xl'>
							<img
								src={siteConfig.images.about}
								alt='Barbero trabajando'
								className='w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700'
							/>
						</div>
						{/* Decorative element */}
						<div className='absolute -bottom-6 -right-6 w-32 h-32 bg-brand-gold/20 rounded-full blur-3xl -z-10' />
					</motion.div>
				</div>
			</div>
		</section>
	);
}
