"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function WhatsAppButton() {
	const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
		siteConfig.contact.message,
	)}`;

	return (
		<a
			href={whatsappUrl}
			target='_blank'
			rel='noopener noreferrer'
			className='fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-transform hover:scale-110 active:scale-95 sm:h-16 sm:w-16'
			aria-label='Contactar por WhatsApp'>
			<MessageCircle size={32} />
		</a>
	);
}
