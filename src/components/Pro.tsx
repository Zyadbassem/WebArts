import { motion } from "motion/react";

export default function Pro() {
  return (
    <motion.div
      style={{
        padding: "1px",
        borderRadius: "10px",
        background:
          "linear-gradient(-45deg,rgb(214, 80, 80),rgb(182, 31, 174),rgb(169, 52, 52),rgb(167, 34, 160))",
        backgroundSize: "400% 400%",
      }}
      animate={{
        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
      }}
      initial={{ x: 20, opacity: 0.2 }}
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
            borderBottom: "1px solid rgb(255, 255, 255)",
          }}
        >
          <span
            style={{
              fontSize: "20px",
              fontWeight: "100",
              fontFamily: '"Inter", sans-serif',
            }}
          >
            PRO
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
            <i className="fa-solid fa-check"></i>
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
            <i className="fa-solid fa-check"></i>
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
          href="https://wa.me/1554584095?text=I%27m%20inquiring%20about%20your%20pro%20offer"
          target="_blank"
        >
          Get This Offer
        </motion.a>
      </div>
    </motion.div>
  );
}
