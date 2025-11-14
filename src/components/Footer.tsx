import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#0A0A0A",
        color: "#fff",
        fontFamily: '"Inter", sans-serif',
        padding: "10px",
      }}
    >
      <section
        className="footer-content"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "20px",
          padding: "10px",
        }}
      >
        <motion.a
          className="logo"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          href="/"
        >
          WebArts
        </motion.a>
        <p style={{ textAlign: "center", fontSize: "10px" }}>
          At Web Arts, we're passionate about crafting exceptional digital
          experiences. From innovative web design to robust development, we
          transform your vision into a captivating online reality.
        </p>
        <div className="social-icons">
          <a href="https://www.facebook.com" target="_blank">
            <i
              className="fa-brands fa-facebook-f"
              style={{ color: "#fff", fontSize: "20px", margin: "5px" }}
            ></i>
          </a>

          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i
              className="fa-brands fa-instagram"
              style={{ color: "#fff", fontSize: "20px", margin: "5px" }}
            ></i>
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i
              className="fa-brands fa-linkedin-in"
              style={{ color: "#fff", fontSize: "20px", margin: "5px" }}
            ></i>
          </a>
        </div>
      </section>

      <div className="footer-bottom">
        <p style={{ textAlign: "center", fontSize: "10px" }}>
          &copy; {new Date().getFullYear()} Web Arts. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
