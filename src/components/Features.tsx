import FirstWorld from "../three-d/first-world/FirstWorlds";
import PromotionBox from "./PromotionBox";
import { motion } from "motion/react";

export default function Features() {
  return (
    <section className="features">
      <FirstWorld />
      <section className="features-content">
        <PromotionBox
          title="100+"
          description="Satisfied Clients"
          backgroundGradient="linear-gradient(-45deg,rgb(214, 80, 80),rgb(182, 31, 174),rgb(169, 52, 52),rgb(167, 34, 160))"
        />
        <PromotionBox
          title="5+"
          description="Years Of Experience"
          backgroundGradient="linear-gradient(-45deg,rgb(142, 111, 0),rgb(157, 0, 0),rgb(150, 80, 0),rgb(0, 0, 0))"
        />
        <PromotionBox
          title="4.8"
          description="Average Rating"
          backgroundGradient="linear-gradient(-45deg,rgb(0, 0, 0),rgb(71, 0, 165),rgb(0, 40, 149),rgb(0, 73, 133))"
        />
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
