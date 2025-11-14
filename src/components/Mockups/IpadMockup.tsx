/** @jsxImportSource @emotion/react */

import Time from "../Helpers/Time";
import { motion } from "motion/react";

const styles = {
  iphoneMockup: {
    position: "relative",
    width: "500px",
    height: "704px",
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
      height: "500px",
    },
  },
  iphoneScreen: {
    width: "98%",
    height: "98%",
    backgroundColor: "#000",
    borderRadius: "30px",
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
    borderRadius: "30px", // Match parent's border radius
    boxSizing: "border-box", // Added for consistency
    padding: "10px",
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
    padding: "8px 10px",
    display: "flex",
    margin: "10px 0",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #000",
  },
  storeHeaderLogo: {
    fontFamily: '"Inter", sans-serif',
    fontWeight: "200",
    fontSize: "15px",
    color: "#000",
  },
  storeHeaderSection: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
} as const;

const IpadMockup = () => {
  return (
    <motion.div
      css={styles.iphoneMockup}
      whileHover={{
        boxShadow: "inset 0 0 0 2px rgb(0, 0, 0), 0 0 40px rgb(191, 29, 255)",
      }}
      initial={{ scale: 0.3 }}
      whileInView={{ scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      {/* Optional side buttons */}
      <div css={styles.powerButton}></div>
      {/* Combine base and modifier styles for volume buttons */}
      <div css={{ ...styles.volumeButton, ...styles.volumeUp }}></div>
      <div css={{ ...styles.volumeButton, ...styles.volumeDown }}></div>
      <div css={styles.muteSwitch}></div>

      {/* The main screen area where content is displayed */}
      <div css={styles.iphoneScreen}>
        {/* The Dynamic Island overlay */}
        <div css={styles.dynamicIsland}></div>

        <div css={styles.screenContent}>
          <div css={styles.screenHeader}>
            <Time
              isDate={false}
              styleClass="no-class"
              styleSheet={styles.time}
            />
            <section css={styles.headerSection}>
              <i className="fa-solid fa-wifi" css={{ color: "#000" }}></i>
              <i
                className="fa-solid fa-battery-three-quarters"
                css={{ color: "#000" }}
              ></i>
            </section>
          </div>
          <div css={styles.storeHeader}>
            <i className="fa-solid fa-bars" css={{ color: "#000" }} />
            <h3 css={styles.storeHeaderLogo}>WebArts store</h3>
            <section css={styles.storeHeaderSection}>
              <i
                className="fa-solid fa-magnifying-glass"
                css={{ color: "#000" }}
              ></i>
              <i
                className="fa-solid fa-cart-shopping"
                css={{ color: "#000" }}
              ></i>
            </section>
          </div>
          <div>
            <section css={{ position: "relative" }}>
              <img
                src="./laptopScreen/promotion-pic.jpg"
                alt="promotion picture"
                css={{ maxWidth: "100%" }}
              />
              <span
                css={{
                  position: "absolute",
                  top: "80%",
                  left: "100px",
                  transform: "translate(-50%, -50%)",
                  maxWidth: "150px",
                  fontFamily: '"Anton", sans serif',
                  fontSize: "30px",
                }}
              >
                Don't just run. FLY
              </span>
            </section>
            <section css={{ width: "100%", margin: "10px 0" }}>
              <span
                css={{
                  color: "#000",
                  fontSize: "10px",
                  fontFamily: '"Inter", sans-serif',
                }}
              >
                Shop by Category
              </span>
              <section
                css={{
                  display: "flex",
                  gap: "10px",
                  margin: "10px 0",
                  width: "100%",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <section css={{ position: "relative" }}>
                  <motion.img
                    src="./laptopScreen/comfort-shoes.jpg"
                    alt="comfort shoes"
                    css={{
                      width: "135px",
                      height: "250px",
                      borderRadius: "5px",
                    }}
                    initial={{ filter: "grayscale(0%)" }}
                    whileHover={{ filter: "grayscale(100%)" }}
                    transition={{ duration: 0.3 }}
                  />
                  <span
                    css={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    COMFORT
                  </span>
                </section>
                <section css={{ position: "relative" }}>
                  <motion.img
                    src="./laptopScreen/sport-shoes.jpg"
                    alt="comfort shoes"
                    css={{
                      width: "135px",
                      height: "250px",
                      borderRadius: "5px",
                    }}
                    initial={{ filter: "grayscale(0%)" }}
                    whileHover={{ filter: "grayscale(100%)" }}
                    transition={{ duration: 0.3 }}
                  />
                  <span
                    css={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    SPORT
                  </span>
                </section>
                <section css={{ position: "relative" }}>
                  <motion.img
                    src="./laptopScreen/formal-shoes.jpg"
                    alt="comfort shoes"
                    css={{
                      width: "135px",
                      height: "250px",
                      borderRadius: "5px",
                    }}
                    initial={{ filter: "grayscale(0%)" }}
                    whileHover={{ filter: "grayscale(100%)" }}
                    transition={{ duration: 0.3 }}
                  />
                  <span
                    css={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    FORMAL
                  </span>
                </section>
              </section>
            </section>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default IpadMockup;
