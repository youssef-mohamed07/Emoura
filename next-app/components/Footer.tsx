"use client";

import Link from "next/link";
import { EMAIL, PHONE, WHATSAPP } from "@/lib/data";
import { track } from "@/lib/track";
import { waLink } from "@/lib/utils";
import BrandLogo from "./BrandLogo";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import { useStore } from "./StoreProvider";

export default function Footer() {
  const { t } = useStore();
  const year = new Date().getFullYear();

  const links: Array<[string, string]> = [
    ["/", t.navHome],
    ["/#products", t.navShop],
    ["/favorites", t.navFavorites],
    ["/about", t.navAbout],
    ["/contact", t.navContact],
  ];

  return (
    <footer className="mt-6 bg-rosedark text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <BrandLogo dark />
          <p className="mt-5 max-w-sm text-sm font-semibold leading-7 text-roselight/75">
            {t.aboutTextShort}
          </p>
        </div>

        <nav aria-label={t.footerLinks}>
          <h2 className="font-body text-sm font-black text-gold">{t.footerLinks}</h2>
          <ul className="mt-4 space-y-2.5">
            {links.map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm font-bold text-roselight/85 transition hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-body text-sm font-black text-gold">{t.footerContact}</h2>
          <ul className="mt-4 space-y-3 text-sm font-bold text-roselight/85">
            <li>
              <a
                href={waLink("Hello Emoura")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track({ eventName: "Contact" })}
                className="inline-flex items-center gap-2.5 transition hover:text-white"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] text-gold" />
                <span dir="ltr">{PHONE}</span>
              </a>
            </li>
            <li>
              <a
                href={`tel:+${WHATSAPP}`}
                className="inline-flex items-center gap-2.5 transition hover:text-white"
              >
                <PhoneIcon className="h-[18px] w-[18px] text-gold" />
                <span dir="ltr">{PHONE}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2.5 break-all transition hover:text-white"
              >
                <MailIcon className="h-[18px] w-[18px] shrink-0 text-gold" />
                <span dir="ltr">{EMAIL}</span>
              </a>
            </li>
            <li className="text-xs font-semibold text-roselight/60">
              {t.workingHoursValue}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs font-bold text-roselight/60">
        © {year} Emoura · {t.rights}
      </div>
    </footer>
  );
}
