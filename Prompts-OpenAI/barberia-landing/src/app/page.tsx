import { Metadata } from "next";
import { siteConfig } from "@/config/site";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Location from "@/components/Location";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
	title: siteConfig.seo.title,
	description: siteConfig.seo.description,
	keywords: siteConfig.seo.keywords,
	openGraph: {
		title: siteConfig.seo.title,
		description: siteConfig.seo.description,
		type: "website",
		locale: "es_AR",
	},
};

export default function Home() {
	return (
		<main className='min-h-screen bg-brand-dark text-white selection:bg-brand-gold selection:text-brand-dark'>
			<Hero />
			<About />
			<Services />
			<Gallery />
			<Testimonials />
			<Location />
			<CTA />
			<Footer />
			<WhatsAppButton />
		</main>
	);
}
