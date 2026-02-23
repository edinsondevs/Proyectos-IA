import { About, Footer, Hero, Location, Navbar, Reviews, Services, WhatsAppFloating } from "./components";

function App() {
	return (
		<div>
			<Navbar />
			<Hero />
			<About />
			<Services />
			<Reviews />
			<Location />
			<Footer />
			<WhatsAppFloating />
		</div>
	);
}

export default App;
