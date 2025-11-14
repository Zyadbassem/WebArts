import "./App.css";
import Bar from "./components/Bar";
import Computer from "./components/Computer";
import Features from "./components/Features";
import Header from "./components/Header";
import Hero from "./components/Hero";
import SelectionSection from "./components/SelectionSection";
import Pricing from "./components/Pricing";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Bar />
      <Features />
      <Computer />
      <SelectionSection />
      <Pricing />
      <ContactSection />
      <Footer />
    </>
  );
}

export default App;
