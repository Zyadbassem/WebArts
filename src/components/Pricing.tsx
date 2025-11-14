/** @jsxImportSource @emotion/react */

import Regular from "./Regular";
import Pro from "./Pro";

export default function Pricing() {
  return (
    <section id="pricing" className="hero">
      <h1>Pricing</h1>
      <section
        className="pricing-section"
        css={{
          margin: "80px 0",
          display: "flex",
          width: "100%",
          alignItems: "center",
          justifyContent: "space-around",
          "@media (max-width: 600px)": {
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "20px",
          },
        }}
      >
        <Regular />
        <Pro />
      </section>
    </section>
  );
}
