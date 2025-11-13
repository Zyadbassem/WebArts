import IphoneMockup from "./Mockups/IphoneMockup";
import IpadMockup from "./Mockups/IpadMockup";
import MacbookMockup from "./Mockups/MacbookMockup";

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
      <section className="hero mock-up-section reversed">
        <section className="mock-up-text">
          <h2>Ongoing Support</h2>
          <p>
            Our relationship doesn't end when your website launches. webarts
            provides dedicated, ongoing support to ensure your site runs
            smoothly, stays secure, and evolves with your business needs. With
            webarts, you gain peace of mind knowing our team is always here to
            help you succeed.
          </p>
        </section>
        <IpadMockup />
      </section>
      <section className="hero mock-up-section" style={{ margin: "100px 0" }}>
        <MacbookMockup />
        <section className="mock-up-text">
          <h2>High quality web apps</h2>
          <p>
            Quality is the foundation of everything we build at webarts. Our
            team is dedicated to creating high-quality, cutting-edge web apps
            that are not only visually impressive but also secure, fast, and
            reliable. Choose webarts for a flawless digital product that sets
            you apart from the competition.
          </p>
        </section>
      </section>
    </section>
  );
}
