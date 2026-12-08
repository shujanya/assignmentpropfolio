"use client";
import { useState } from "react";
import Button from "./Button";
const validate = (v) => {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your name (at least 2 characters).";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Enter a valid email address, like name@example.com.";
  if (v.message.trim().length < 10) e.message = "Write a message of at least 10 characters.";
  return e;
};
export default function ContactForm() {
  const [v, setV] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const change = (e) => { setV({ ...v, [e.target.name]: e.target.value }); setSent(false); };
  const submit = (e) => {
    e.preventDefault();
    const err = validate(v); setErrors(err);
    if (Object.keys(err).length === 0) { setSent(true); setV({ name: "", email: "", message: "" }); }
    // To receive real messages, post `v` to Formspree or your own API route here.
  };
  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {name === "message"
        ? <textarea id={name} name={name} rows={5} value={v[name]} onChange={change} aria-invalid={!!errors[name]} />
        : <input id={name} name={name} value={v[name]} onChange={change} aria-invalid={!!errors[name]} {...props} />}
      {errors[name] && <span className="error" role="alert">{errors[name]}</span>}
    </div>
  );
  return (
    <form onSubmit={submit} noValidate className="form">
      {field("name", "Name")}
      {field("email", "Email", { type: "email" })}
      {field("message", "Message")}
      <Button type="submit">Send message</Button>
      {sent && <p className="success" role="status">Message sent. Thanks for reaching out!</p>}
    </form>
  );
}
