import FirstWorld from "../three-d/first-world/FirstWorlds";
import PromotionBox from "./PromotionBox";

export default function Features() {
  return (
    <section className="features">
      <FirstWorld />
      <section className="features-content">
        <PromotionBox title="100+" description="Satisfied Clients" />
        <PromotionBox title="5+" description="Years Of Experience" />
        <PromotionBox title="4.8" description="Average Rating" />
      </section>
    </section>
  );
}
