import { motion } from "motion/react";

export default function Bar() {
  return (
    <motion.section
      className="bar"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <i className="fa-brands fa-shopify"></i>
      <i className="fa-brands fa-figma"></i>
      <i className="fa-brands fa-wordpress"></i>
      <i className="fa-brands fa-react"></i>
      <i className="fa-brands fa-stripe-s"></i>
    </motion.section>
  );
}
