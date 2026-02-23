"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";

export default function Gallery() {
	return (
		<section className='py-24 px-4'>
			<div className='max-w-6xl mx-auto'>
				<div className='text-center mb-16'>
					<h2 className='text-3xl md:text-5xl font-bold mb-4'>
						Nuestro Espacio
					</h2>
					<p className='text-gray-400'>
						Ambiente profesional, música y la mejor onda.
					</p>
					<div className='h-1 w-20 bg-brand-gold mx-auto rounded-full mt-4' />
				</div>

				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
					{siteConfig.images.gallery.map((img, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, scale: 0.9 }}
							whileInView={{ opacity: 1, scale: 1 }}
							transition={{ duration: 0.5, delay: index * 0.1 }}
							viewport={{ once: true }}
							className={`relative group overflow-hidden rounded-2xl aspect-3/4 ${
								index % 2 !== 0 ? "lg:mt-8" : ""
							}`}>
							<img
								src={img}
								alt={`Galería ${index + 1}`}
								className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0'
							/>
							<div className='absolute inset-0 bg-brand-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500' />
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
