
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MessageCircle,
  ArrowUpRight,
  Send,
  MapPin,
  Code2,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const emailAddress = "calebajadi@gmail.com";
    const emailSubject = encodeURIComponent(formData.subject);

    const emailBody = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n\n` +
      `${formData.message}`
    );

    window.location.href =
      `mailto:${emailAddress}?subject=${emailSubject}&body=${emailBody}`;
  };

  const contactLinks = [
    {
      icon: Mail,
      title: "Email",
      value: "calebajadi@gmail.com",
      link: "mailto:calebajadi@gmail.com",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: "Let's connect on WhatsApp",
      link: "https://wa.me/2349168020925",
    },
    {
      icon: Code2,
      title: "GitHub",
      value: "github.com/ajadi234",
      link: "https://github.com/ajadi234",
    },
    {
      icon: null,
      title: "LinkedIn",
      value: "Connect with me professionally",
      link: "https://www.linkedin.com/in/adebowale-oluwaseye-2b73a8447/",
      textIcon: "in",
    },
  ];

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-eyebrow">GET IN TOUCH</span>

          <h2>
            Have a project in mind?
            <br />
            Let's <span>talk about it.</span>
          </h2>

          <p>
            I'm open to meaningful opportunities, collaborations,
            freelance projects and conversations about technology.
            Feel free to reach out.
          </p>
        </motion.div>

        <div className="contact-content">

          <motion.div
            className="contact-information"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>Let's connect.</h3>

            <p>
              Whether you have an idea, an opportunity or just want
              to discuss software development, I'd be glad to hear
              from you.
            </p>

            <div className="contact-links">
              {contactLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    href={item.link}
                    key={item.title}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    <div className="contact-link-icon">
                      {Icon ? (
                        <Icon size={20} />
                      ) : (
                        <span className="social-text-icon">
                          {item.textIcon}
                        </span>
                      )}
                    </div>

                    <div className="contact-link-text">
                      <span>{item.title}</span>
                      <strong>{item.value}</strong>
                    </div>

                    <ArrowUpRight size={18} />
                  </a>
                );
              })}
            </div>

            <div className="contact-location">
              <MapPin size={17} />
              <span>
                Nigeria · Available for remote opportunities
              </span>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="contact-form-heading">
              <span>START A CONVERSATION</span>
              <h3>Send me a message</h3>
            </div>

            <div className="contact-form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="What would you like to discuss?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Tell me a little about your project or opportunity..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Message
              <Send size={17} />
            </button>

            <p className="contact-form-note">
              Your email application will open with your message ready
              to send.
            </p>
          </motion.form>

        </div>
      </div>
    </section>
  );
};

export default Contact;
