"use client";

import { IconLocation, IconMail, IconPhone, type IconProps } from "@/components/icons";
import { telHref, useContact, whatsappHref } from "@/lib/contactStore";

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.6-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5 5 0 0 0 1 2.7 11.6 11.6 0 0 0 4.4 3.9c1.6.7 2.3.7 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.4Z"
      />
    </svg>
  );
}

type Card = { label: string; value: string; href?: string; Icon: (p: IconProps) => React.ReactElement; iconClass: string };

export function ContactDetails() {
  const { address, phone, whatsapp, email, hours } = useContact();
  // Anything left empty in the staff panel is simply not shown
  const cards: Card[] = [
    { label: "Visit us", value: address, Icon: IconLocation, iconClass: "h-6 w-6" },
    { label: "Call us", value: phone, href: telHref(phone), Icon: IconPhone, iconClass: "h-6 w-6" },
    { label: "Email us", value: email, href: `mailto:${email}`, Icon: IconMail, iconClass: "h-5 w-7" },
  ].filter((c) => c.value);

  return (
    <div className="space-y-4">
      {cards.map(({ label, value, href, Icon, iconClass }) => (
        <div key={label} className="flex gap-5 rounded-[20px] bg-mist-100 p-6">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-brand ring-1 ring-line">
            <Icon className={iconClass} />
          </span>
          <div className="min-w-0">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-navy-600">{label}</p>
            {href ? (
              <a href={href} className="mt-1 block break-words text-[15px] text-navy-900 hover:text-brand sm:text-[17px]">
                {value}
              </a>
            ) : (
              <p className="mt-1 text-[17px] leading-snug text-navy-900">{value}</p>
            )}
          </div>
        </div>
      ))}

      {whatsapp && (
        <a
          href={whatsappHref(whatsapp)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-5 rounded-[20px] bg-[#1f8f4e] p-6 text-white transition-opacity hover:opacity-90"
        >
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/15">
            <WhatsAppIcon className="h-6 w-6" />
          </span>
          <span>
            <span className="block text-[12px] font-bold uppercase tracking-[0.2em] text-white/75">WhatsApp</span>
            <span className="mt-1 block text-[17px]">Chat with us</span>
          </span>
        </a>
      )}

      {hours && (
        <div className="rounded-[20px] bg-navy-800 p-6 text-white">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/60">Opening hours</p>
          <p className="mt-1 text-[17px] font-light">{hours}</p>
        </div>
      )}
    </div>
  );
}
