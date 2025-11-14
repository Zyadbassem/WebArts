import Time from "../Helpers/Time";
import StoreItem from "../StoreItem";
import { motion } from "motion/react";

const styles = {
  iphoneMockup: {
    position: "relative",
    width: "300px",
    height: "614px",
    borderRadius: "40px",
    padding: "12px",
    boxShadow: "inset 0 0 0 2px rgb(0, 0, 0), 0 0 40px rgb(142, 142, 142)",
    boxSizing: "border-box",
    flexShrink: 0,
    color: "#000",
  },
  iphoneScreen: {
    width: "100%",
    height: "100%",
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
    marginTop: "10px",
    display: "flex",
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

const iPhoneMockup = () => {
  return (
    <motion.div
      style={styles.iphoneMockup}
      whileHover={{
        boxShadow: "inset 0 0 0 2px rgb(0, 0, 0), 0 0 40px rgb(255, 195, 29)",
      }}
      initial={{ scale: 0.3 }}
      whileInView={{ scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      {/* Optional side buttons */}
      <div style={styles.powerButton}></div>
      {/* Combine base and modifier styles for volume buttons */}
      <div style={{ ...styles.volumeButton, ...styles.volumeUp }}></div>
      <div style={{ ...styles.volumeButton, ...styles.volumeDown }}></div>
      <div style={styles.muteSwitch}></div>

      {/* The main screen area where content is displayed */}
      <div style={styles.iphoneScreen}>
        {/* The Dynamic Island overlay */}
        <div style={styles.dynamicIsland}></div>

        <div style={styles.screenContent}>
          <div style={styles.screenHeader}>
            <Time
              isDate={false}
              styleClass="no-class"
              styleSheet={styles.time}
            />
            <section style={styles.headerSection}>
              <i className="fa-solid fa-wifi" style={{ color: "#000" }}></i>
              <i
                className="fa-solid fa-battery-three-quarters"
                style={{ color: "#000" }}
              ></i>
            </section>
          </div>
          <div style={styles.storeHeader}>
            <h3 style={styles.storeHeaderLogo}>WebArts store</h3>
            <section style={styles.storeHeaderSection}>
              <i
                className="fa-solid fa-magnifying-glass"
                style={{ color: "#000" }}
              ></i>
              <i
                className="fa-solid fa-cart-shopping"
                style={{ color: "#000" }}
              ></i>
            </section>
          </div>
          <div>
            <section
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                margin: "10px 0",
                overflow: "hidden",
              }}
            >
              <span style={{ color: "#000", fontSize: "10px" }}>ALL</span>
              <span style={{ color: "#000", fontSize: "10px" }}>T-SHIRTS</span>
              <span style={{ color: "#000", fontSize: "10px" }}>
                POLO SHIRTS
              </span>
              <span style={{ color: "#000", fontSize: "10px" }}>SHIRTS</span>
              <span style={{ color: "#000", fontSize: "10px" }}>TROUSERS</span>
            </section>
            <section
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: "10px",
                overflow: "hidden",
              }}
            >
              <StoreItem
                image="./laptopScreen/item-example.jpg"
                title="Leather Jacket"
                price="2200"
              />
              <StoreItem
                image="./laptopScreen/item-example2.jpg"
                title="QUARTER ZIP"
                price="1650"
              />
              <StoreItem
                image="./laptopScreen/item-example3.jpg"
                title="FIT JEANS"
                price="1200"
              />
              <StoreItem
                image="./laptopScreen/item-example4.jpg"
                title="BLACK HOODIE"
                price="800"
              />
              <StoreItem
                image="./laptopScreen/item-example5.jpg"
                title="BASIC HOODIE"
                price="1000"
              />
            </section>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default iPhoneMockup;
