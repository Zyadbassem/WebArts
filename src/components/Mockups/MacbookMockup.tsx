/** @jsxImportSource @emotion/react */

import Time from "../Helpers/Time";
import { motion } from "motion/react";

const styles = {
  iphoneMockup: {
    position: "relative",
    width: "580px",
    height: "380px",
    borderRadius: "40px",
    padding: "12px",
    boxShadow: "inset 0 0 0 2px rgb(0, 0, 0), 0 0 40px rgb(142, 142, 142)",
    boxSizing: "border-box",
    flexShrink: 0,
    color: "#000",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    "@media (max-width: 600px)": {
      width: "350px",
      height: "220px",
    },
  },
  iphoneScreen: {
    width: "98%",
    height: "98%",
    borderRadius: "0px",
    overflow: "hidden",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box", // Added for consistency
  },
  screenContent: {
    flexGrow: 1,
    width: "100%",
    height: "100%",
    overflow: "hidden",
    position: "relative",
    zIndex: 1,
    borderRadius: "5px", // Match parent's border radius
    boxSizing: "border-box", // Added for consistency
    backgroundColor: "#fff",
    overFlow: "hidden",
  },
  dynamicIsland: {
    position: "absolute",
    display: "none",
    top: "8px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "80px",
    height: "26px",
    backgroundColor: "#000",
    borderRadius: "15px",
    zIndex: 10,
    boxSizing: "border-box",
  },
  powerButton: {
    position: "absolute",
    top: "220px",
    right: "-3px",
    width: "3px",
    height: "70px",
    backgroundColor: "rgb(0, 0, 0)",
    borderRadius: "0 2px 2px 0",
  },
  volumeButton: {
    position: "absolute",
    left: "-3px",
    width: "3px",
    height: "50px",
    backgroundColor: "rgb(0, 0, 0)",
    borderRadius: "2px 0 0 2px",
  },
  volumeUp: {
    top: "180px",
  },
  volumeDown: {
    top: "250px",
  },
  muteSwitch: {
    position: "absolute",
    left: "-3px",
    top: "120px",
    width: "3px",
    height: "25px",
    backgroundColor: "rgb(0, 0, 0)",
    borderRadius: "2px 0 0 2px",
  },
  screenHeader: {
    width: "100%",
    height: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "5px 10px",
  },
  time: {
    color: "#000",
    fontWeight: "bold",
    fontFamily: '"Inter", sans-serif"',
    fontSize: "15px",
  },
  headerSection: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "#000",
  },
  storeHeader: {
    padding: "4px 5px",
    display: "flex",
    margin: "10px 0",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #000",
  },
  storeHeaderLogo: {
    fontFamily: '"Inter", sans-serif',
    fontWeight: "200",
    fontSize: "10px",
    color: "#000",
  },
  storeHeaderSection: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
} as const;

const MacbookMockup = () => {
  return (
    <motion.div
      css={styles.iphoneMockup}
      whileHover={{
        boxShadow: "inset 0 0 0 2px rgb(0, 0, 0), 0 0 40px rgb(29, 180, 255)",
      }}
      initial={{ scale: 0.3 }}
      whileInView={{ scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div
        css={{
          width: "110%",
          height: "20px",
          backgroundColor: "rgb(35, 35, 35)",
          position: "absolute",
          bottom: "-10px",
          zIndex: "10",
          borderRadius: "50px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          css={{
            width: "20%",
            height: "8px",
            backgroundColor: "rgb(53, 53, 53)",
            borderRadius: "0 0 10px 10px",
          }}
        />
      </div>
      {/* The main screen area where content is displayed */}
      <div css={styles.iphoneScreen}>
        {/* The Dynamic Island overlay */}
        <div css={styles.dynamicIsland}></div>

        <div css={styles.screenContent}>
          <div
            className="screen-header"
            style={{
              backgroundColor: "#000",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "3px 15px",
            }}
          >
            <section className="right-div">
              <i className="fa-brands fa-apple"></i>
              <span>system</span>
              <ul>
                <li>file</li>
                <li>edit</li>
                <li>view</li>
                <li>go</li>
              </ul>
            </section>
            <Time
              isDate={true}
              styleClass="time"
              styleSheet={{ fontSize: "10px" }}
            />
          </div>

          <div css={styles.storeHeader}>
            <h3 css={styles.storeHeaderLogo}>WebArts store</h3>
            <section css={styles.storeHeaderSection}>
              <span
                style={{
                  color: "#000",
                  fontSize: "8px",
                  fontFamily: '"Inter", sans serif',
                  fontWeight: "100",
                }}
              >
                Shop
              </span>
              <span
                style={{
                  color: "#000",
                  fontSize: "8px",
                  fontFamily: '"Inter", sans serif',
                  fontWeight: "100",
                }}
              >
                About
              </span>
              <span
                style={{
                  color: "#000",
                  fontSize: "8px",
                  fontFamily: '"Inter", sans serif',
                  fontWeight: "100",
                }}
              >
                Contact
              </span>
            </section>
          </div>
          <div>
            <section css={{ position: "relative", margin: "auto" }}>
              <img
                src="./laptopScreen/shopify-lap-exp.jpg"
                alt="promotion picture"
                css={{ maxWidth: "100%" }}
              />
            </section>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MacbookMockup;
