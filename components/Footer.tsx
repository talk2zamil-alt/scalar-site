import Link from "next/link";
import Logo from "@/components/Logo";
import WhatsAppLink from "@/components/WhatsAppLink";
import { email, instagram, navLinks, whatsappLink } from "@/lib/site";

// The big "contact us" band and the footer. Shown on every page.
export default function Footer() {
  return (
    <footer className="green footer">
      <div className="wide">
        <div className="contact">
          <div>
            <h2>
              Tell us what slows your business down. We will send you a plan.
            </h2>
            <p className="lead">
              Send a message and you get a written plan and price before you
              pay anything.
            </p>
            <div className="buttons">
              <WhatsAppLink className="button button-white">
                Get a price on WhatsApp
              </WhatsAppLink>
              <a className="button button-line-white" href={`mailto:${email}`}>
                Send an email
              </a>
            </div>
          </div>
          <dl className="contact-card">
            <div>
              <dt>Put in your message</dt>
              <dd>What you do, where you are and what you still do by hand</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{email}</dd>
            </div>
            <div>
              <dt>Where we work</dt>
              <dd>Across Nigeria</dd>
            </div>
          </dl>
        </div>
        <div className="footer-row">
          <Logo />
          <nav aria-label="Pages">
            <strong>Pages</strong>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Get in touch">
            <strong>Get in touch</strong>
            <a href={whatsappLink("Hello Scalar")} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            <a href={`mailto:${email}`}>Email</a>
            <a href={instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </nav>
          <p>Websites and automation for Nigerian businesses</p>
        </div>
      </div>
    </footer>
  );
}
