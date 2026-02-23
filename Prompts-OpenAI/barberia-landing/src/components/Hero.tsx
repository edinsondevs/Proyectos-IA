"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Scissors } from "lucide-react";

export default function Hero() {
	const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
		siteConfig.contact.message,
	)}`;

	return (
		<section className='relative min-h-[95vh] flex items-center justify-center overflow-hidden py-20 px-4'>
			{/* Background Image with Overlay */}
			<div className='absolute inset-0 -z-10'>
				<div className='absolute inset-0 bg-linear-to-b from-brand-dark/60 via-brand-dark/80 to-brand-dark z-10' />
				<img
					src={siteConfig.images.hero}
					alt='Barbería'
					className='w-full h-full object-cover grayscale opacity-40 scale-105'
				/>
			</div>

			<div className='max-w-4xl w-full text-center relative z-20'>
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					className='flex justify-center mb-6'>
					<div className='p-3 rounded-full border border-brand-gold/30 gold-gradient bg-opacity-10'>
						<Scissors
							className='text-white'
							size={32}
						/>
					</div>
				</motion.div>

				<motion.h1
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.2 }}
					className='text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight'>
					{siteConfig.hero.title}
					<br />
					<span className='text-gold-gradient'>
						{siteConfig.hero.subtitle}
					</span>
				</motion.h1>

				<motion.p
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.4 }}
					className='text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed'>
					{siteConfig.hero.description}
				</motion.p>

				<motion.div
					initial={{ opacity: 40, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.6 }}>
					<a
						href={whatsappUrl}
						target='_blank'
						rel='noopener noreferrer'
						className='inline-flex items-center gap-2 gold-gradient hover:bg-brand-gold-hover text-brand-dark px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 active:scale-95 shadow-lg shadow-brand-gold/20'>
						👉 {siteConfig.hero.cta}
					</a>
				</motion.div>
			</div>
		</section>
	);
}
