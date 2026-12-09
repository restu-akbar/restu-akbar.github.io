import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { useContent } from "../../content/ContentContext";

import "./Contact.css";
import "react-toastify/dist/ReactToastify.css";

const Contact = (props) => {
    const { name: siteName, role, email: siteEmail } = useContent().settings;
    const [copied, setCopied] = useState(false);
    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(siteEmail);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${siteEmail}`;
        }
    };
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const submitHandler = async (e) => {
        e.preventDefault();
        if (!name || !email || !subject || !message) {
            return toast.error("Please complete the form above");
        }

        setLoading(true);

        const data = {
            name,
            email,
            subject,
            message,
        };

        import("@emailjs/browser")
            .then(({ default: emailjs }) => emailjs.send(
                process.env.REACT_APP_EMAILJS_SERVICE_ID,
                process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
                data,
                process.env.REACT_APP_EMAILJS_PUBLIC_API
            ))
            .then(
                (result) => {
                    setLoading(false);
                    setName("");
                    setEmail("");
                    setSubject("");
                    setMessage("");
                    toast.success(`Successfully sent email.`);
                },
                (error) => {
                    setLoading(false);
                    console.log(error);
                    toast.error(error.text);
                }
            );
    };

    return (
        <section className="contact container section" id="contact" aria-labelledby="contact-title">
            <span className="section__eyebrow">09 / Contact</span>
            <h2 className="section__title" id="contact-title">Tell me what you&apos;re trying to solve.</h2>

            <div className="contact__container">
                <div className="contact__cta">
                    <p className="contact__lead">
                        Bringing AI into a real workflow, or running something that has to stay up? A half-formed problem is fine.
                    </p>
                    {siteEmail && (
                        <div className="contact__email">
                            <a className="contact__mail mono" href={`mailto:${siteEmail}`}>{siteEmail}</a>
                            <button type="button" className="btn btn--ghost" onClick={copyEmail}>
                                {copied ? "Copied" : "Copy email"}
                            </button>
                            <span className="sr-only" role="status">{copied ? "Email copied to clipboard" : ""}</span>
                        </div>
                    )}
                    <p className="contact__or mono">or send a note with the form</p>
                </div>

                <form onSubmit={submitHandler} className="contact__form">
                    <div className="contact__form-group">
                        <div className="contact__form-div">
                            <label htmlFor="contact-name">Name</label>
                            <input
                                id="contact-name"
                                type="text"
                                className="contact__form-input"
                                
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="contact__form-div">
                            <label htmlFor="contact-email">Email</label>
                            <input
                                id="contact-email"
                                type="email"
                                className="contact__form-input"
                                
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="contact__form-div">
                        <label htmlFor="contact-subject">What do you need help with?</label>
                        <input
                            id="contact-subject"
                            type="text"
                            className="contact__form-input"
                            
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            required
                        />
                    </div>

                    <div className="contact__form-div contact__form-area">
                        <label htmlFor="contact-message">Details</label>
                        <textarea
                            name="message"
                            id="contact-message"
                            cols="30"
                            rows="6"
                            className="contact__form-input"
                            
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            required
                        ></textarea>
                    </div>

                    <button type="submit" className="btn" disabled={loading}>
                        {loading ? "Sending..." : "Send message"}
                    </button>
                </form>
                <ToastContainer position="bottom-right" theme={props.theme} />
            </div>
            <p className="foot mono">© {new Date().getFullYear()} {siteName} · {role}</p>
        </section>
    );
};

export default Contact;
