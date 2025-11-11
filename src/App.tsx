import "./App.css";
import Bar from "./components/Bar";
import Computer from "./components/Computer";
import Features from "./components/Features";
import Header from "./components/Header";
import Hero from "./components/Hero";
import SelectionSection from "./components/SelectionSection";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Bar />
      <Features />
      <Computer />
      <SelectionSection />
    </>
  );
}

export default App;
