import { useState, useEffect } from "react";
import Contact from "./Contact";
import Projects from "./Projects";
import FolderPage from "./FolderPage";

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

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = formatCustomTime(currentTime);

  return (
    <div className="container">
      <div className="iMac">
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
              <span className="time">{formattedTime}</span>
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
      </div>
    </div>
  );
}

function formatCustomTime(date: Date) {
  // 1. Get Day of the Week (e.g., 'Thu')
  const dayOfWeek = date.toLocaleDateString("en-US", {
    weekday: "short",
  });

  // 2. Get Day of the Month (e.g., '6')
  const dayOfMonth = date.toLocaleDateString("en-US", {
    day: "numeric",
  });

  // 3. Get Month (e.g., 'Nov')
  const month = date.toLocaleDateString("en-US", {
    month: "short",
  });

  // 4. Get Time (e.g., '1:41 PM') and reformat
  const time = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  // Convert 'PM'/'AM' to lowercase ('pm'/'am')
  const formattedTime = time
    .replace(" AM", "am")
    .replace(" PM", "pm")
    .replace(" ", "");

  // 5. Combine all parts
  return `${dayOfWeek} ${dayOfMonth} ${month} ${formattedTime}`;
}
