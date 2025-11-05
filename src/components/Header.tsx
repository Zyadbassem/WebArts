import { motion } from "motion/react";

// variants for the parent H2
const logoVariants = {
  initial: {},
  hover: {
    transition: {
      staggerChildren: 0.08, // Stagger the children's "hover" animation
    },
  },
};

// Variants for each character SPAN
const charVariants = {
  initial: {
    color: "#FFFFFF",
    WebkitTextStroke: "0px rgba(255, 255, 255, 0)",
    textShadow: "0 0 0px rgba(255, 255, 255, 0)",
  },
  hover: {
    color: "#000000",
    WebkitTextStroke: "1px rgb(255, 255, 255)",
    textShadow: "0 0 8px rgba(255, 255, 255, 0.8)",
    transition: {
      duration: 0.3,
    },
  },
};

export default function Header() {
  const webChars = "Web".split("");
  const artsChars = "Arts".split("");
  return (
    <header>
      <motion.a
        className="logo"
        variants={logoVariants}
        initial="initial"
        whileHover="hover"
        style={{ cursor: "pointer" }}
        href="/"
      >
        <span style={{ display: "inline-block" }}>
          {webChars.map((char, index) => (
            <motion.span
              key={`web-${index}`}
              variants={charVariants}
              style={{ display: "inline-block" }}
            >
              {char}
            </motion.span>
          ))}
        </span>
        <span style={{ display: "inline-block", width: "0.5ch" }} />
        <span style={{ display: "inline-block" }}>
          {artsChars.map((char, index) => (
            <motion.span
              key={`arts-${index}`}
              variants={charVariants}
              style={{ display: "inline-block" }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      </motion.a>
      <nav>
        <ul>
          <a>
            <li>Clients</li>
          </a>
          <a>
            <li>Careers</li>
          </a>
          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
          >
            <li>Contact</li>
          </motion.a>
        </ul>
      </nav>
    </header>
  );
}
