import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="hero">
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        BRING YOUR BUSINESS ONLINE
      </motion.h1>
      <motion.p
        initial={{ opacity: 0.3, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.5 }}
      >
        In everything we do at Web Arts, the client always comes first. We don't
        just build websites; we forge partnerships, ensuring every digital
        solution is precisely aligned with your unique business goals and
        audience needs. From the initial consultation where we deeply listen to
        your vision, through transparent development cycles, to post-launch
        support, your satisfaction and success are the metrics we value most.
        Our commitment to clear communication, proactive problem-solving, and
        delivering exceptional value means you get a powerful, tailored digital
        product that drives results and a trusted partner every step of the way
      </motion.p>
      <motion.a
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="btn"
        href="https://wa.me/1554584095?text=I%27m%20interested%20in%20your%20services"
        style={{ textDecoration: "none" }}
        target="_blank"
      >
        Get in touch
      </motion.a>
    </section>
  );
}
