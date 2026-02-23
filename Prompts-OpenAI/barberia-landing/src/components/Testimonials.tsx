"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Star } from "lucide-react";

export default function Testimonials() {
	return (
		<section className='py-24 px-4 bg-brand-gray/10'>
			<div className='max-w-6xl mx-auto'>
				<h2 className='text-3xl md:text-4xl font-bold text-center mb-16'>
					Lo que dicen nuestros clientes
				</h2>

				<div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
					{siteConfig.testimonials.map((t, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, scale: 0.95 }}
							whileInView={{ opacity: 1, scale: 1 }}
							transition={{ duration: 0.5, delay: index * 0.1 }}
							viewport={{ once: true }}
							className='bg-brand-gray p-8 rounded-3xl border border-white/5 flex flex-col gap-4'>
							<div className='flex gap-1 text-brand-gold'>
								{[...Array(t.stars)].map((_, i) => (
									<Star
										key={i}
										size={16}
										fill='currentColor'
									/>
								))}
							</div>
							<p className='text-gray-300 italic'>“{t.text}”</p>
							<p className='font-bold text-white'>— {t.name}</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
