import { motion } from "framer-motion";
import { Mail, Send, MapPin, Phone, MessageCircle, Download, X } from "lucide-react";
import { useState } from "react";
import "../styles/Contact.css";

function LinkedInIcon({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const contactCards = [
  {
    name: "Email Me",
    value: "Have an opportunity? Let's start a conversation.",
    href: "mailto:venkiede225@gmail.com",
    icon: Mail,
    buttonText: "Email Me",
    external: false,
  },
  {
    name: "LinkedIn",
    value: "Connect, collaborate and grow.",
    href: "https://www.linkedin.com/in/2001venki/",
    icon: LinkedInIcon,
    buttonText: "LinkedIn",
    external: true,
  },
  {
    name: "GitHub",
    value: "Ideas transformed into code.",
    href: "https://github.com/venkiede",
    icon: GitHubIcon,
    buttonText: "GitHub",
    external: true,
  },
  {
    name: "WhatsApp",
    value: "Let's discuss ideas and build something meaningful",
    href: "https://wa.me/919492876993",
    icon: MessageCircle,
    buttonText: "Message on WhatsApp",
    external: true,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

function Contact() {
  const [resumeFormOpen, setResumeFormOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [downloadMessage, setDownloadMessage] = useState("");
  const resumePath = "/resume.pdf";

  const handleResumeSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatusMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
          ,
          subject: "New Resume Download on Your Portfolio",
          from_name: "Portfolio Notification",
          name: name,
          email: email,
          message: `${name} (${email}) just downloaded your resume.`,
        }),
      });

      const result = await response.json();

      if (result.success) {
        const downloaderName = name.trim();
        const link = document.createElement("a");
        link.href = resumePath;
        link.download = "Resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setDownloadMessage(`Thanks for downloading my resume, ${downloaderName}!`);
        setName("");
        setEmail("");
        setResumeFormOpen(false);
      } else {
        setStatusMessage("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setStatusMessage("Failed to send request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="portfolio-section contact-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-eyebrow">Get In Touch</span>
        <h2 className="section-title">
          Let&apos;s <span>Connect</span>
        </h2>
      </motion.div>

      <motion.div
        className="section-card contact-banner-card"
        custom={0}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        <div className="contact-banner-icon">
          <Send size={26} />
        </div>
        <p className="contact-banner-message">
          Have an opportunity or an interesting project in mind? Let&apos;s
          connect and build something meaningful together.
        </p>
        <div className="contact-quick-meta">
          <span>
            <MapPin size={15} /> Hyderabad, India
          </span>
          <span>
            <Phone size={15} /> +91 9492876993
          </span>
        </div>
      </motion.div>

      {resumeFormOpen && (
        <div
          className="resume-dialog-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setResumeFormOpen(false);
          }}
        >
          <form
            className="resume-dialog section-card"
            onSubmit={handleResumeSubmit}
          >
            <button
              className="resume-dialog-close"
              type="button"
              aria-label="Close"
              onClick={() => setResumeFormOpen(false)}
            >
              <X size={20} />
            </button>

            <h3>Get my resume</h3>
            <p>Enter your details to download the resume.</p>

            <label htmlFor="resume-name">Name</label>
            <input
              id="resume-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
            />

            <label htmlFor="resume-email">Email</label>
            <input
              id="resume-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />

            {statusMessage && <p className="resume-form-error" role="alert">{statusMessage}</p>}

            <button
              className="contact-action-btn"
              type="submit"
              disabled={isSubmitting}
            >
              <Download size={16} />{" "}
              {isSubmitting ? "Processing..." : "Download Resume"}
            </button>
          </form>
        </div>
      )}

      <div className="contact-cards-grid">
        {contactCards.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.name}
              className="section-card contact-card"
              custom={index + 1}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              <div className="contact-icon-wrapper">
                <Icon size={26} />
              </div>
              <h3>{item.name}</h3>
              <p className="contact-value">{item.value}</p>
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="contact-action-btn"
              >
                <Icon size={16} />
                {item.buttonText}
              </a>
            </motion.div>
          );
        })}
        <motion.div
          className="section-card contact-card resume-contact-card"
          custom={contactCards.length + 1}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <div className="contact-icon-wrapper"><Download size={26} /></div>
          <h3>Resume</h3>
          <p className="contact-value">A closer look at my skills, experience and work.</p>
          <button
            className="contact-action-btn"
            type="button"
            onClick={() => {
              setStatusMessage("");
              setResumeFormOpen(true);
            }}
          >
            <Download size={16} /> Download Resume
          </button>
        </motion.div>
      </div>
      {downloadMessage && (
        <div
          className="resume-thanks-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDownloadMessage("");
          }}
        >
          <div className="resume-thanks-dialog section-card" role="dialog" aria-modal="true" aria-labelledby="resume-thanks-title">
            <button
              className="resume-dialog-close"
              type="button"
              aria-label="Close thank you message"
              onClick={() => setDownloadMessage("")}
            >
              <X size={20} />
            </button>
            <div className="resume-thanks-icon"><Download size={26} /></div>
            <h3 id="resume-thanks-title">Thank you!</h3>
            <p role="status">{downloadMessage}</p>
            <button
              className="resume-thanks-button"
              type="button"
              onClick={() => setDownloadMessage("")}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Contact;
