import { motion } from "motion/react";

export default function PromotionBox({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <motion.div
      className="promotion-box"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h3>{title}</h3>
      <span>{description}</span>
    </motion.div>
  );
}
