import { ExternalButton } from "./Buttons";
import { siteConfig } from "../data/site";

export function ContactSuccess({ onReset }) {
  return (
    <div id="contact-sent" className="contact-sent" role="status" aria-live="polite">
      <div className="contact-sent__art">
        <span className="contact-sent__glow" aria-hidden="true" />
        <img
          src="/contact/message-sent.jpg"
          width={640}
          height={640}
          alt="A sealed envelope, confirming your message is on its way"
        />
      </div>
      <p className="mt-7 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#A1A1AA]">
        Enquiry received
      </p>
      <h2 className="mt-3 text-[clamp(1.8rem,4vw,2.6rem)] font-medium leading-[1.1] tracking-tight">
        Thank you. Your message is{" "}
        <span className="font-serif italic font-normal">with us.</span>
      </h2>
      <p className="mt-4 max-w-md text-[16px] leading-7 text-[#D4D4D8]">
        We have received your enquiry and will be in touch shortly. If the matter
        is time-sensitive, WhatsApp is the fastest way to reach the team.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ExternalButton href={siteConfig.whatsapp}>WhatsApp {siteConfig.phone}</ExternalButton>
        <button
          type="button"
          data-cursor="button"
          onClick={onReset}
          className="inline-flex items-center px-5 py-2.5 text-sm text-[#D4D4D8] hover:text-white"
        >
          Send another message
        </button>
      </div>
    </div>
  );
}
