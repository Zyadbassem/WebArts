import { useState } from "react";

export default function Contact({ setIsShown }: { setIsShown: Function }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleClose = () => {
    console.log("clicked");
    setIsShown({
      contact: false,
      projects: false,
      folder: false,
    });
  };

  const handleSend = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;
    if (name && email && subject && message) {
      const myMail = "web.arts.00@gmail.com";
      const subjectEnoded = encodeURIComponent(
        `Message from ${name} via Computer App and ${subject}`
      );
      const body = encodeURIComponent(
        `Sender Name: ${name}\n` +
          `Sender Email: ${email}\n\n` +
          `---\n\n` +
          `${message}`
      );

      const mailtoLink = `mailto:${myMail}?subject=${subjectEnoded}&body=${body}`;
      window.location.href = mailtoLink;

      // Optionally close the window after opening the mail client
      setIsShown(
        (previous: {
          contact: boolean;
          projects: boolean;
          folder: boolean;
        }) => {
          return { ...previous, contact: false };
        }
      );
      // Optionally reset the form fields
      setFormData({ name: "", email: "", subject: "", message: "" });
    }
  };

  return (
    <section className="contact">
      <div className="contact-header">
        <div className="close-btn" onClick={handleClose}></div>
        <div className="close-btn" onClick={handleClose}></div>
        <div className="close-btn" onClick={handleClose}></div>
      </div>
      <form className="contact-form" onSubmit={handleSend}>
        <div className="input-section">
          <span>Name: </span>
          <input
            type="text"
            value={formData.name}
            onChange={handleChange}
            name="name"
            required
          />
        </div>
        <div className="input-section">
          <span>To: </span>
          <input
            type="text"
            value="web.arts.00@gmail.com"
            onChange={handleChange}
            name="name"
            disabled
          />
        </div>
        <div className="input-section">
          <span>From: </span>
          <input
            type="email"
            value={formData.email}
            onChange={handleChange}
            name="email"
            required
          />
        </div>
        <div className="input-section">
          <span>Subject: </span>
          <input
            type="text"
            value={formData.subject}
            onChange={handleChange}
            name="subject"
            required
          />
        </div>
        <textarea
          placeholder="Message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          name="message"
          required
        ></textarea>
        <button>
          <i className="fa-solid fa-paper-plane"></i>
        </button>
      </form>
    </section>
  );
}
