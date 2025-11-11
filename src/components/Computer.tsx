import { useState } from "react";
import Contact from "./Contact";
import Projects from "./Projects";
import FolderPage from "./FolderPage";
import { motion } from "motion/react";
import Time from "./Helpers/Time";

export default function Computer() {
  const [isShown, setIsShown] = useState({
    contact: false,
    projects: false,
    folder: false,
  });

  const handleClick = (e: React.MouseEvent) => {
    const id = (e.currentTarget as HTMLElement).id;
    setIsShown(() => {
      return {
        contact: false,
        projects: false,
        folder: false,
        [id]: true,
      };
    });

    console.log("clicked");
  };

  return (
    <div className="container">
      <motion.div
        className="iMac"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <div className="body">
          <div className="screen">
            <div className="screen-header">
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
              <Time isDate={true} styleClass="time" styleSheet={{}} />
            </div>
            <div className="apps">
              <div className="app" id="contact" onClick={handleClick}>
                <i className="fa-solid fa-envelope"></i>
                <span>Contact</span>
              </div>
              <div className="app" id="projects" onClick={handleClick}>
                <i className="fa-solid fa-folder"></i>
                <span>Projects</span>
              </div>
              <div className="app" id="folder" onClick={handleClick}>
                <i className="fa-solid fa-folder"></i>
                <span>Folder</span>
              </div>
            </div>

            {/* PopUps */}
            {isShown.contact && <Contact setIsShown={setIsShown} />}
            {isShown.projects && <Projects setIsShown={setIsShown} />}
            {isShown.folder && <FolderPage setIsShown={setIsShown} />}
          </div>
          <div className="logo">
            <i className="fa-brands fa-apple"></i>
          </div>
        </div>
        <div className="stand"></div>
      </motion.div>
    </div>
  );
}
