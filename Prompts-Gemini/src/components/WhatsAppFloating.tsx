import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export const WhatsAppFloating = () => (
	<motion.a
		href='https://wa.me/5491122334455'
		target='_blank'
		whileHover={{ scale: 1.05 }}
		whileTap={{ scale: 0.95 }}
		className='whatsapp-btn'>
		<span className='hidden-mobile'>Reservá tu lugar</span>
		<FaWhatsapp size={28} />
	</motion.a>
);
