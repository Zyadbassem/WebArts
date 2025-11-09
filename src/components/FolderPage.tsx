import MacPageHeader from "./MacPageHeader";
import ReactPlayer from "react-player";

export default function FolderPage({ setIsShown }: { setIsShown: Function }) {
  return (
    <section className="contact folder">
      <MacPageHeader setIsShown={setIsShown} />
      <span className="folder-title">COME AND GET YOUR LOVE</span>
      <div className="video-container">
        <ReactPlayer
          src="https://www.youtube.com/watch?v=cbAfhBNQ2qU&t=30s"
          controls={false}
          autoPlay
        />
      </div>
    </section>
  );
}
