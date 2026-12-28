import Link from "next/link";
import Logo from "@/components/Logo";
import PhoneMenu from "@/components/PhoneMenu";
import WhatsAppLink from "@/components/WhatsAppLink";
import { navLinks } from "@/lib/site";

export default function Header() {
  return (
    <header className="header">
      <div className="wide header-row">
        <Link href="/" className="home-link">
          <Logo />
        </Link>
        <nav aria-label="Main">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <WhatsAppLink className="button button-small">Chat</WhatsAppLink>
        <PhoneMenu />
      </div>
    </header>
  );
}
