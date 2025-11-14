import { motion } from "motion/react";

export default function Regular() {
  return (
    <motion.div
      style={{
        padding: "1px",
        borderRadius: "10px",
        background:
          "linear-gradient(-45deg,rgb(125, 125, 125),rgb(0, 0, 0),rgb(66, 56, 56),rgb(0, 0, 0))",
        backgroundSize: "400% 400%", // Make the background 4x bigger
      }}
      animate={{
        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
      }}
      initial={{ x: -20, opacity: 0.2 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{
        backgroundPosition: {
          duration: 15,
          ease: "linear",
          repeat: Infinity,
        },
        // Settings for the 'scale' animation
        scale: {
          duration: 1,
          ease: "linear",
        },
        opacity: {
          duration: 1,
          ease: "linear",
        },
      }}
    >
      <div
        style={{
          width: "310px",
          height: "530px",
          padding: "10px",
          display: "flex",
          flexDirection: "column",
          borderRadius: "9px",
        }}
      >
        <section
          style={{
            width: "100%",
            padding: "10px 0",
            margin: "20px 0",
            borderBottom: "1px solid #606060",
          }}
        >
          <span
            style={{
              fontSize: "20px",
              fontWeight: "100",
              fontFamily: '"Inter", sans-serif',
            }}
          >
            Regular
          </span>
        </section>
        <ul>
          <li
            style={{
              fontSize: "20px",
              fontWeight: "100",
              fontFamily: '"Inter", sans-serif',
              listStyle: "none",
              marginBottom: "28px",
              display: "flex",
              gap: "10px",
            }}
          >
            <i className="fa-solid fa-check"></i>
            <span>UI / UX</span>
          </li>
          <li
            style={{
              fontSize: "20px",
              fontWeight: "100",
              fontFamily: '"Inter", sans-serif',
              listStyle: "none",
              marginBottom: "28px",
              display: "flex",
              gap: "10px",
            }}
          >
            <i className="fa-solid fa-check"></i>
            <span>App Development</span>
          </li>
          <li
            style={{
              fontSize: "20px",
              fontWeight: "100",
              fontFamily: '"Inter", sans-serif',
              listStyle: "none",
              marginBottom: "28px",
              display: "flex",
              gap: "10px",
            }}
          >
            <i className="fa-solid fa-check"></i>
            <span>User Guide</span>
          </li>
          <li
            style={{
              fontSize: "20px",
              fontWeight: "100",
              fontFamily: '"Inter", sans-serif',
              listStyle: "none",
              marginBottom: "28px",
              display: "flex",
              gap: "10px",
            }}
          >
            <i className="fa-solid fa-check"></i>
            <span>1 Week Maintenance</span>
          </li>
          <li
            style={{
              fontSize: "20px",
              fontWeight: "100",
              fontFamily: '"Inter", sans-serif',
              listStyle: "none",
              marginBottom: "28px",
              display: "flex",
              gap: "10px",
            }}
          >
            <i className="fa-solid fa-xmark"></i>
            <span>24/7 Support</span>
          </li>
          <li
            style={{
              fontSize: "20px",
              fontWeight: "100",
              fontFamily: '"Inter", sans-serif',
              listStyle: "none",
              marginBottom: "28px",
              display: "flex",
              gap: "10px",
            }}
          >
            <i className="fa-solid fa-xmark"></i>
            <span>Virtual Meetings</span>
          </li>
        </ul>

        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          style={{
            fontSize: "20px",
            fontWeight: "100",
            fontFamily: '"Inter", sans-serif',
            width: "fit-content",
            margin: "20px auto",
            padding: "8px 35px",
            borderRadius: "10px",
            border: "1px solid white",
            textDecoration: "none",
          }}
          href="https://wa.me/1554584095?text=I%27m%20inquiring%20about%20your%20regular%20offer"
          target="_blank"
        >
          Get This Offer
        </motion.a>
      </div>
    </motion.div>
  );
}
