import { motion } from "motion/react";

export default function PromotionBox({
  title,
  description,
  backgroundGradient,
}: {
  title: string;
  description: string;
  backgroundGradient: string;
}) {
  return (
    <motion.div
      className="promotion-box"
      style={{
        background: backgroundGradient,
        backgroundSize: "200% 200%",
      }}
      animate={{
        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
      }}
      initial={{ scale: 0.3 }}
      whileInView={{ scale: 1 }}
      transition={{
        backgroundPosition: {
          duration: 15,
          ease: "linear",
          repeat: Infinity,
        },
        // Settings for the 'scale' animation
        scale: {
          duration: 0.5,
          ease: "easeOut",
          // No 'repeat' means it will run only once
        },
      }}
      viewport={{ once: true }}
    >
      <h3>{title}</h3>
      <span>{description}</span>
    </motion.div>
  );
}
