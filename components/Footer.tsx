import { HugeiconsIcon } from "@hugeicons/react";
import {
  WhatsappIcon,
  Call02Icon,
  Location01Icon,
} from "@hugeicons/core-free-icons";
import {
  SCHOOL_ADDRESS,
  SCHOOL_PHONE_DISPLAY,
  SCHOOL_PHONE_TEL,
  WHATSAPP_URL,
} from "@/lib/site";

const quickLinks = [
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "News", href: "/news" },
];

const resources = [
  { label: "Portal login", href: "/portal/login" },
  { label: "Calendar & term dates", href: "/academics#calendar" },
  { label: "Fees & payments", href: "/admissions#fees" },
  { label: "Contact admissions", href: "/contact" },
];

export default function Footer() {
  return (
    <>
    <footer className="bg-navy pb-24 md:pb-0">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-lg font-medium text-white">Fairview Academy</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/60">
              A nursery, primary and secondary school in Warri, Delta State,
              building confident learners from foundation years to SS3.
            </p>
            <div className="mt-6">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-blue px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                <HugeiconsIcon icon={WhatsappIcon} size={18} />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-white">Quick links</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium text-white">Resources</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium text-white">Get in touch</h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-white/60">
              <li className="flex items-start gap-2.5">
                <HugeiconsIcon
                  icon={Location01Icon}
                  size={18}
                  className="mt-0.5 shrink-0"
                />
                <span>{SCHOOL_ADDRESS}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <HugeiconsIcon
                  icon={Call02Icon}
                  size={18}
                  className="shrink-0"
                />
                <a href={SCHOOL_PHONE_TEL} className="hover:text-white">
                  {SCHOOL_PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <HugeiconsIcon
                  icon={WhatsappIcon}
                  size={18}
                  className="shrink-0"
                />
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp admissions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Fairview Academy. All rights reserved.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-white/50 hover:text-white"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </footer>
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Fairview Academy on WhatsApp"
      className="fixed inset-x-4 bottom-4 z-50 flex items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/25 md:hidden"
    >
      <HugeiconsIcon icon={WhatsappIcon} size={20} />
      Chat on WhatsApp
    </a>
    </>
  );
}
