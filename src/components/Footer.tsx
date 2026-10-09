import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa6";
import { getEvent } from "@/lib/events";
import {
  CONTACT,
  NAV_LINKS,
  PRIMARY_ACTION,
  SECONDARY_ACTION,
  SITE_NAME,
  SOCIAL_LINKS,
} from "@/lib/site";

const socialIcons = {
  Facebook: FaFacebookF,
  LinkedIn: FaLinkedinIn,
  Instagram: FaInstagram,
  YouTube: FaYoutube,
} as const;

// Links for the "For students" and "For companies" columns.
const studentLinks = [
  { href: PRIMARY_ACTION.href, text: "Submit your CV (Talent Hub)" },
  { href: SECONDARY_ACTION.href, text: SECONDARY_ACTION.text },
  { href: "/events/board-in", text: getEvent("board-in").name },
  { href: "/events/mic", text: getEvent("mic").name },
];

const companyLinks = [
  { href: "/affiliations", text: "Our partners" },
  {
    href: `mailto:${CONTACT.email}?subject=Partnership%20enquiry`,
    text: "Partner with us",
  },
  {
    href: `mailto:${CONTACT.email}?subject=Hiring%20BUP%20students`,
    text: "Hire BUP students",
  },
];

const linkClass =
  "inline-flex min-h-11 items-center text-sm text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline sm:min-h-9";

function Column({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">
        {title}
      </h2>
      <ul className="flex flex-col">{children}</ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="on-dark bg-secondary text-white">
      <div className="container-content py-12 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr]">
          {/* About */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image src="/logo.png" alt="" width={40} height={40} />
              <span className="text-lg font-bold">{SITE_NAME}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/85">
              The official career club of Bangladesh University of
              Professionals. We connect students with employers through events,
              a job portal and a talent hub.
            </p>
            <ul className="mt-5 flex gap-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = socialIcons[social.name];
                return (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${SITE_NAME} on ${social.name}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                    >
                      <Icon size={18} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <Column title="Quick links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.text}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="For students">
            {studentLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.text}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="For companies">
            {companyLinks.map((link) => (
              <li key={link.href}>
                {link.href.startsWith("mailto:") ? (
                  <a href={link.href} className={linkClass}>
                    {link.text}
                  </a>
                ) : (
                  <Link href={link.href} className={linkClass}>
                    {link.text}
                  </Link>
                )}
              </li>
            ))}
          </Column>

          <div>
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">
              Contact
            </h2>
            <address className="flex flex-col gap-3 text-sm not-italic text-white/85">
              <p className="flex gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {CONTACT.addressLines[0]}
                  <br />
                  {CONTACT.addressLines[1]}
                </span>
              </p>
              <p className="flex gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span className="flex flex-col">
                  {CONTACT.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="inline-flex min-h-9 items-center underline-offset-4 hover:text-white hover:underline"
                    >
                      {phone.label}
                    </a>
                  ))}
                </span>
              </p>
              <p className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex min-h-9 items-center break-all underline-offset-4 hover:text-white hover:underline"
                >
                  {CONTACT.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-sm text-white/75">
          <p>
            &copy; {new Date().getFullYear()} {SITE_NAME}, Bangladesh University
            of Professionals. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
