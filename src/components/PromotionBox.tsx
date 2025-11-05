export default function PromotionBox({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="promotion-box">
      <h3>{title}</h3>
      <span>{description}</span>
    </div>
  );
}
