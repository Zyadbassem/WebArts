import FirstWorld from "../three-d/first-world/FirstWorlds";
import PromotionBox from "./PromotionBox";
import { motion } from "motion/react";

export default function Features() {
  return (
    <section className="features">
      <FirstWorld />
      <section className="features-content">
        <PromotionBox title="100+" description="Satisfied Clients" />
        <PromotionBox title="5+" description="Years Of Experience" />
        <PromotionBox title="4.8" description="Average Rating" />
      </section>
      <motion.p
        className="phrase"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        "From scalable E-commerce platforms and robust SaaS applications to
        engaging interactive games and custom-coded software modules, we deliver
        the exact technical solution your vision requires."
      </motion.p>
    </section>
  );
}
