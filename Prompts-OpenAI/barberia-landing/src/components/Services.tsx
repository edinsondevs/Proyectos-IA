"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Check } from "lucide-react";

export default function Services() {
	return (
		<section
			className='py-24 px-4'
			id='servicios'>
			<div className='max-w-6xl mx-auto'>
				<div className='text-center mb-16'>
					<h2 className='text-3xl md:text-5xl font-bold mb-4'>
						{siteConfig.services.title}
					</h2>
					<div className='h-1 w-20 bg-brand-gold mx-auto rounded-full' />
				</div>

				<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
					{siteConfig.services.items.map((service, index) => (
						<motion.div
							key={service.name}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: index * 0.1 }}
							viewport={{ once: true }}
							className={`relative overflow-hidden p-8 rounded-3xl transition-all duration-300 flex flex-col justify-between ${
								service.featured
									? "bg-brand-gold text-brand-dark scale-105 shadow-xl shadow-brand-gold/20 z-10"
									: "bg-brand-gray border border-white/5 hover:border-brand-gold/50"
							}`}>
							{service.featured && (
								<div className='absolute top-4 right-4 bg-brand-dark text-white text-xs font-bold px-2 py-1 rounded-full'>
									RECOMENDADO
								</div>
							)}

							<div>
								<h3 className='text-xl font-bold mb-3'>
									{service.name}
								</h3>
								<p
									className={`text-sm mb-6 ${service.featured ? "text-brand-dark/80" : "text-gray-400"}`}>
									{service.description}
								</p>
							</div>

							<div className='flex items-baseline gap-1 mt-auto'>
								<span className='text-3xl font-black'>
									{service.price}
								</span>
							</div>
						</motion.div>
					))}
				</div>

				<div className='mt-16 text-center text-gray-400 text-sm'>
					<p>
						💡 Precios orientativos. Consultanos por servicios
						adicionales.
					</p>
				</div>
			</div>
		</section>
	);
}
