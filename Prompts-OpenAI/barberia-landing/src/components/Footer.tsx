import { siteConfig } from "@/config/site";
import { Instagram, Scissors } from "lucide-react";

export default function Footer() {
	return (
		<footer className='py-12 px-4 border-t border-white/5 bg-brand-dark'>
			<div className='max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8'>
				<div className='flex items-center gap-2 group'>
					<div className='p-2 rounded-lg bg-brand-gold/10 text-brand-gold group-hover:scale-110 transition-transform'>
						<Scissors size={20} />
					</div>
					<span className='font-black text-xl tracking-tighter uppercase'>
						{siteConfig.name}
					</span>
				</div>

				<p className='text-gray-500 text-sm'>
					© {new Date().getFullYear()} {siteConfig.name}. Todos los
					derechos reservados.
					<br className='md:hidden' />
					<span className='hidden md:inline'> | </span>
					Diseñado para barberos pro.
				</p>

				<div className='flex gap-4'>
					<a
						href={siteConfig.contact.instagram}
						target='_blank'
						rel='noopener noreferrer'
						className='p-3 rounded-full bg-brand-gray text-gray-400 hover:text-brand-gold hover:bg-brand-gold/5 transition-all'
						aria-label='Instagram'>
						<Instagram size={20} />
					</a>
				</div>
			</div>
		</footer>
	);
}
