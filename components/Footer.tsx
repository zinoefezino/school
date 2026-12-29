import Image from "next/image";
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

/**
 * Footer links, contact and copyright sit on plain navy. Only the last
 * strip at the very bottom — under the copyright line — carries a campus
 * photograph behind the huge stacked Fairview Academy name, Aurelia-style,
 * with a navy overlay on that strip only so the name stays readable. The
 * name is plain text (never animated) and sized in viewport units so it
 * cannot overflow a phone.
 */
export default function Footer() {
  return (
    <>
      <footer className="overflow-hidden bg-navy text-white">
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-10 sm:pt-20">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-lg font-semibold">Fairview Academy</p>
              <p className="mt-4 max-w-xs text-sm leading-6 text-white/75">
                A nursery, primary and secondary school in Warri, Delta
                State, building confident learners from foundation years to
                SS3.
              </p>
              <a
                href="/admissions"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-white bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-blue-light hover:bg-blue-light"
              >
                Apply now
              </a>
            </div>

            <nav aria-label="Footer quick links">
              <h3 className="text-sm font-semibold">Quick links</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/75 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Footer resources">
              <h3 className="text-sm font-semibold">Resources</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {resources.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/75 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className="text-sm font-semibold">Get in touch</h3>
              <ul className="mt-4 flex flex-col gap-3 text-sm text-white/75">
                <li className="flex items-start gap-2.5">
                  <HugeiconsIcon
                    icon={Location01Icon}
                    size={18}
                    className="mt-0.5 shrink-0 text-[#93c5fd]"
                  />
                  <span>{SCHOOL_ADDRESS}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <HugeiconsIcon
                    icon={Call02Icon}
                    size={18}
                    className="shrink-0 text-[#93c5fd]"
                  />
                  <a href={SCHOOL_PHONE_TEL} className="hover:text-white">
                    {SCHOOL_PHONE_DISPLAY}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-white/20 pt-6 text-xs leading-6 text-white/70 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p>
                © {new Date().getFullYear()} Fairview Academy. All rights
                reserved.
              </p>
              <p className="mt-2">
                Sample website by Zee Web Studio. Details shown are
                examples.
              </p>
            </div>
            <a
              href="https://www.zeewebstudio.com"
              className="font-medium text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Website by Zee Web Studio
            </a>
          </div>

        </div>

        {/* Bottom strip only: campus photo behind the huge name. */}
        <div className="relative isolate overflow-hidden">
          <Image
            src="https://images.pexels.com/photos/34211745/pexels-photo-34211745.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt=""
            fill
            sizes="100vw"
            className="absolute inset-0 -z-20 object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-b from-[#0a1f45]/88 via-[#123c82]/82 to-[#0a1f45]/92"
          />
          <p
            aria-hidden="true"
            className="mx-auto max-w-6xl px-6 py-10 text-left font-bold leading-[0.88] tracking-[-0.03em] text-white sm:py-14"
            style={{ fontFamily: "var(--font-jakarta), var(--font-inter), sans-serif" }}
          >
            <span className="block text-[16.5vw] lg:text-[10.5rem]">Fairview</span>
            <span className="block text-[16.5vw] text-white/85 lg:text-[10.5rem]">
              Academy
            </span>
          </p>
        </div>
      </footer>

      {/* WhatsApp: icon only, fixed clear of the footer content. */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Fairview Academy on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-[#25d366] bg-[#25d366] text-white shadow-lg shadow-black/25 transition-transform hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100"
      >
        <HugeiconsIcon icon={WhatsappIcon} size={28} />
      </a>
    </>
  );
}
