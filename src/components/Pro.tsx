export default function Pro() {
  return (
    <div
      style={{
        width: "310px",
        height: "530px",
        padding: "10px",
        display: "flex",
        flexDirection: "column",
        border: "1px solid",
        borderImageSource: "linear-gradient(to bottom, #FF8181, #FF32F5)",
        borderImageSlice: "1",
      }}
    >
      <section
        style={{
          width: "100%",
          padding: "10px 0",
          margin: "20px 0",
          borderBottom: "1px solid #606060",
        }}
      >
        <span
          style={{
            fontSize: "20px",
            fontWeight: "100",
            fontFamily: '"Inter", sans-serif',
          }}
        >
          Regular
        </span>
      </section>
      <ul>
        <li
          style={{
            fontSize: "20px",
            fontWeight: "100",
            fontFamily: '"Inter", sans-serif',
            listStyle: "none",
            marginBottom: "28px",
            display: "flex",
            gap: "10px",
          }}
        >
          <i className="fa-solid fa-check"></i>
          <span>UI / UX</span>
        </li>
        <li
          style={{
            fontSize: "20px",
            fontWeight: "100",
            fontFamily: '"Inter", sans-serif',
            listStyle: "none",
            marginBottom: "28px",
            display: "flex",
            gap: "10px",
          }}
        >
          <i className="fa-solid fa-check"></i>
          <span>App Development</span>
        </li>
        <li
          style={{
            fontSize: "20px",
            fontWeight: "100",
            fontFamily: '"Inter", sans-serif',
            listStyle: "none",
            marginBottom: "28px",
            display: "flex",
            gap: "10px",
          }}
        >
          <i className="fa-solid fa-check"></i>
          <span>User Guid</span>
        </li>
        <li
          style={{
            fontSize: "20px",
            fontWeight: "100",
            fontFamily: '"Inter", sans-serif',
            listStyle: "none",
            marginBottom: "28px",
            display: "flex",
            gap: "10px",
          }}
        >
          <i className="fa-solid fa-check"></i>
          <span>1 Week Maintenance</span>
        </li>
        <li
          style={{
            fontSize: "20px",
            fontWeight: "100",
            fontFamily: '"Inter", sans-serif',
            listStyle: "none",
            marginBottom: "28px",
            display: "flex",
            gap: "10px",
          }}
        >
          <i className="fa-solid fa-check"></i>
          <span>24/7 Support</span>
        </li>
        <li
          style={{
            fontSize: "20px",
            fontWeight: "100",
            fontFamily: '"Inter", sans-serif',
            listStyle: "none",
            marginBottom: "28px",
            display: "flex",
            gap: "10px",
          }}
        >
          <i className="fa-solid fa-check"></i>
          <span>Virtual Meetings</span>
        </li>
      </ul>

      <a
        style={{
          fontSize: "20px",
          fontWeight: "100",
          fontFamily: '"Inter", sans-serif',
          width: "fit-content",
          margin: "20px auto",
          padding: "8px 35px",
          borderRadius: "10px",
          border: "1px solid white",
        }}
      >
        Get This Offer
      </a>
    </div>
  );
}
