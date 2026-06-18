"use client";
import { createContact } from "@/app/actions/contact.action";
import styles from "./contact.module.css";
import { toast } from "sonner";
import SubmitButton from "./SubmitButton";
import { useRef } from "react";

export default function Contact() {
  const formRef = useRef();

  async function handleSubmit(formData) {
    const result = await createContact(formData);

    if (result.success) {
      toast.success(result.message);
      formRef.current?.reset();
    } else {
      toast.error(result.message);
    }
  }
  return (
    <section id="contact" className={styles.contact}>
      <span className={styles.label}>CONTACT</span>

      <h2>Let&#39;s discuss your next project.</h2>

      <p>Tell us about your idea and we&#39;ll get back to you shortly.</p>

      <form className={styles.form} action={handleSubmit} ref={formRef}>
        <input type="text" placeholder="Your Name" name="name" required />

        <input type="email" placeholder="Email Address" name="email" required />

        <input
          type="text"
          placeholder="Company / Organization"
          name="company"
          required
        />

        <textarea
          rows={6}
          placeholder="Tell us about your project..."
          name="message"
          required
        />

        <SubmitButton />
      </form>
    </section>
  );
}
