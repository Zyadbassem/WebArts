import Regular from "./Regular";
import Pro from "./Pro";

export default function Pricing() {
  return (
    <section id="pricing" className="hero">
      <h1>Pricing</h1>
      <section
        className="pricing-section"
        style={{
          margin: "80px 0",
          display: "flex",
          width: "100%",
          alignItems: "center",
          justifyContent: "space-around",
        }}
      >
        <Regular />
        <Pro />
      </section>
    </section>
  );
}
