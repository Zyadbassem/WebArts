import IphoneMockup from "./Mockups/IphoneMockup";

export default function Selection() {
  return (
    <section className="hero selection-section">
      <h1>Why choose us ?</h1>
      <section className="hero mock-up-section">
        <IphoneMockup />
        <section className="mock-up-text">
          <h2>Affordable prices</h2>
          <p>
            At webarts, we believe a stunning, professional website shouldn't be
            a luxury. We deliver exceptional quality and design at affordable
            prices, ensuring you get the best possible return on your
            investment. Choose webarts to get a high-impact web presence that
            fits your budget without ever compromising on quality.
          </p>
        </section>
      </section>
    </section>
  );
}
