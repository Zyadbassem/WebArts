import { motion } from "motion/react";
import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [state, handleSubmit] = useForm("xblqlbeo");

  const handling = (e: any) => {
    handleSubmit(e);
    setName("");
    setEmail("");
    setMessage("");
  };
  return (
    <div
      className="hero"
      style={{
        flexDirection: "row",
        justifyContent: "space-evenly",
        marginTop: "150px",
        marginBottom: "150px",
        alignItems: "start",
      }}
    >
      <h2
        style={{
          fontFamily: '"Anton", sans-serif',
          fontSize: "40px",
          maxWidth: "300px",
        }}
      >
        Ready to move your business to next level ?
      </h2>
      <form
        style={{
          width: "50%",
          minWidth: "300px",
          display: "flex",
          flexDirection: "column",
        }}
        onSubmit={handling}
      >
        <input
          style={{
            borderBottom: "1px solid #575757",
            padding: "4px 10px",
            color: "575757",
            fontSize: "20px",
            fontFamily: '"Inter", sans-serif',
            fontWeight: "100",
            margin: "10px",
          }}
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          name="name"
        />
        <ValidationError prefix="Name" field="name" errors={state.errors} />
        <input
          style={{
            borderBottom: "1px solid #575757",
            padding: "4px 10px",
            color: "575757",
            fontSize: "20px",
            fontFamily: '"Inter", sans-serif',
            fontWeight: "100",
            margin: "10px",
          }}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          name="email"
        />
        <ValidationError prefix="Email" field="email" errors={state.errors} />
        <textarea
          style={{
            padding: "4px 10px",
            color: "575757",
            fontSize: "20px",
            fontFamily: '"Inter", sans-serif',
            fontWeight: "100",
            margin: "10px",
            height: "300px",
          }}
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={3}
          name="message"
        ></textarea>
        <ValidationError
          prefix="Message"
          field="message"
          errors={state.errors}
        />
        <motion.button
          type="submit"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          style={{
            fontSize: "20px",
            fontWeight: "100",
            fontFamily: '"Inter", sans-serif',
            width: "fit-content",
            cursor: "pointer",
            padding: "8px 35px",
            borderRadius: "10px",
            border: "1px solid white",
            textDecoration: "none",
            backgroundColor: "black",
            marginLeft: "auto",
          }}
        >
          Send
        </motion.button>
      </form>
    </div>
  );
}
