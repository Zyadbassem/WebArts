export default function StoreItem({
  image,
  title,
  price,
}: {
  image: string;
  title: string;
  price: string;
}) {
  return (
    <div
      className="store-item"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "start",
        gap: "5px",
      }}
    >
      <img src={image} alt={title} style={{ width: "120px" }} />
      <span
        style={{
          color: "#000",
          fontSize: "10px",
          fontFamily: '"Inter", sans-serif',
          fontWeight: "100",
        }}
      >
        {title}
      </span>
      <span
        style={{
          color: "#000",
          fontSize: "10px",
          fontFamily: '"Inter", sans-serif',
          fontWeight: "100",
        }}
      >
        {price} EGP
      </span>
    </div>
  );
}
