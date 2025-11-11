import MacPageHeader from "./MacPageHeader";
import Project from "./ProjectBox";

export default function Projects({ setIsShown }: { setIsShown: Function }) {
  return (
    <section className="contact projects">
      <MacPageHeader setIsShown={setIsShown} />
      <span className="projects-title">Projects</span>
      <section className="projects-container">
        <Project
          title="Portfolio"
          image="./laptopScreen/screen3.jpg"
          link="https://salmoun-portfolio.vercel.app/"
        />
        <Project
          title="To-Do-List"
          image="./laptopScreen/screen5.jpg"
          link="https://to-do-list-phi-bay-93.vercel.app/"
        />
        <Project
          title="WhereToWatchThis"
          image="./laptopScreen/screen6.jpg"
          link="https://wheretowatchthis.vercel.app/"
        />
        <Project
          title="Porsche 911"
          image="./laptopScreen/screen4.jpg"
          link="https://porsche911byzyad.vercel.app/"
        />
      </section>
    </section>
  );
}
