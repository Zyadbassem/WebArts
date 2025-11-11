export default function Project({
  title,
  image,
  link,
}: {
  title: string;
  image: string;
  link: string;
}) {
  return (
    <a href={link} className="project">
      <img src={image} alt={title} />
      <span>{title}</span>
    </a>
  );
}
