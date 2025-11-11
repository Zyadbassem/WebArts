import Time from "../Helpers/Time";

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
    overflow: "auto",
    position: "relative",
    zIndex: 1,
    borderRadius: "30px", // Match parent's border radius
    boxSizing: "border-box", // Added for consistency
    // --- Added Image to Screen ---
    backgroundImage: "url(./laptopScreen/shopify-example.jpg)",
    backgroundSize: "cover",
    backgroundPosition: "0px 30px",
    backgroundRepeat: "no-repeat",
    backgroundColor: "#fff",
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
    marginTop: "12px",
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
} as const;

const iPhoneMockup = () => {
  return (
    <div style={styles.iphoneMockup}>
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
        </div>
      </div>
    </div>
  );
};

export default iPhoneMockup;
