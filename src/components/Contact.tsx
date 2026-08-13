import { FormEvent } from "react";

export default function Contact() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    console.log("Form submitted:", data);
    alert("Message sent! We will be in touch soon.");
    form.reset();
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Let's Talk</h2>
        <p>
          Ready to reclaim your time? Send us a message and we'll get back to
          you within 24 hours.
        </p>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea
            name="message"
            rows={4}
            placeholder="How can we help?"
            required
          />
          <button type="submit" className="btn-primary">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
