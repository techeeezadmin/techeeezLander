import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { FadeInUp } from "../components/FadeInUp";
import { ExternalButton, SubmitButton } from "../components/Buttons";
import { ContactSuccess } from "../components/ContactSuccess";
import { Seo, organizationJsonLd, breadcrumbJsonLd, faqJsonLd } from "../components/Seo";
import { siteConfig } from "../data/site";

const fieldClass =
  "peer mt-2 w-full rounded-none border-0 border-b border-white/25 bg-transparent px-0 py-3 text-white outline-none transition placeholder:text-transparent focus:border-white";

export function Contact() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [params] = useSearchParams();
  const intent = params.get("intent");
  const defaultMessage =
    intent === "seo-audit"
      ? "I would like an SEO audit covering technical health, search visibility, and growth opportunities."
      : intent === "visibility"
        ? "I would like to improve our search visibility across Google and AI-powered discovery."
        : "";

  useEffect(() => {
    if (status !== "sent") return undefined;
    document.getElementById("contact-sent")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "center",
    });
    return undefined;
  }, [status]);

  const onSubmit = async (event) => {
    event.preventDefault();
    const formEl = event.currentTarget;
    const data = new FormData(formEl);
    if (data.get("_gotcha")) return;
    data.set("_subject", `Project inquiry from ${data.get("name") || "techeeez.com"}`);
    setStatus("sending");
    setError("");
    try {
      const response = await fetch(siteConfig.formspree, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (response.ok) {
        setStatus("sent");
        formEl.reset();
        return;
      }
      const payload = await response.json().catch(() => ({}));
      setStatus("error");
      setError(
        payload.error ||
          "The message could not be sent. Use WhatsApp or email instead.",
      );
    } catch {
      setStatus("error");
      setError("The message could not be sent. Use WhatsApp or email instead.");
    }
  };

  return (
    <>
      <Seo
        title="Contact Tech Eeez | Build Your Next Digital Product"
        description="Talk to Tech Eeez, an international AI and software agency, about agents, automation, or software for teams in the UK, UAE, and India. Call or WhatsApp +91 9619118917."
        path="/contact"
        jsonLd={[
          organizationJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
          faqJsonLd(siteConfig.contactFaqs),
        ].filter(Boolean)}
      />
      <main className="mx-auto w-full max-w-7xl px-6 pb-20 pt-36">
        <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:items-start">
          <FadeInUp>
            <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
            <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#A1A1AA]">
              Contact
            </p>
            <h1 className="mt-5 text-[clamp(2.8rem,6vw,5.4rem)] font-medium leading-[0.95] tracking-tight">
              Let&apos;s build what&apos;s{" "}
              <span className="font-serif italic font-normal">next.</span>
            </h1>
            <p className="mt-6 max-w-md text-[16px] leading-7 text-[#D4D4D8]">
              Have a project in the UK, UAE, or India? Talk to Tech Eeez by email,
              phone, or WhatsApp.
            </p>
            <div className="mt-8">
              <ExternalButton href={siteConfig.whatsapp}>
                WhatsApp {siteConfig.phone}
              </ExternalButton>
            </div>
          </FadeInUp>

          <FadeInUp delay={80}>
            {status === "sent" ? (
              <ContactSuccess onReset={() => setStatus("idle")} />
            ) : (
            <form
              action={siteConfig.formspree}
              method="POST"
              onSubmit={onSubmit}
              noValidate={false}
            >
              <input type="hidden" name="_subject" value="Project inquiry from techeeez.com" />
              {intent ? <input type="hidden" name="intent" value={intent} /> : null}
              <div className="grid gap-6 md:grid-cols-2">
                <label className="relative block text-sm text-[#D4D4D8]">
                  Full Name *
                  <input required name="name" placeholder="Name" className={fieldClass} />
                </label>
                <label className="relative block text-sm text-[#D4D4D8]">
                  Email *
                  <input required type="email" name="email" placeholder="Email" className={fieldClass} />
                </label>
                <label className="relative block text-sm text-[#D4D4D8]">
                  Phone
                  <input name="phone" placeholder="Phone" className={fieldClass} />
                </label>
                <label className="relative block text-sm text-[#D4D4D8]">
                  Company
                  <input name="company" placeholder="Company" className={fieldClass} />
                </label>
              </div>
              <label className="hidden">
                Website
                <input name="_gotcha" tabIndex={-1} autoComplete="off" />
              </label>
              <label className="mt-6 block text-sm text-[#D4D4D8]">
                Message *
                <textarea
                  key={intent || "default"}
                  required
                  name="message"
                  rows={5}
                  minLength={10}
                  defaultValue={defaultMessage}
                  placeholder="Tell us about the work"
                  className={fieldClass}
                />
              </label>
              <SubmitButton loading={status === "sending"} className="mt-8">
                Send message
              </SubmitButton>
              {status === "error" ? (
                <p className="mt-4 text-sm text-[#F5A8A8]" role="alert">
                  {error}
                </p>
              ) : null}
            </form>
            )}
          </FadeInUp>
        </div>

        {siteConfig.contactFaqs?.length ? (
          <section className="mt-20 max-w-3xl border-t border-white/10 pt-16">
            <h2 className="text-2xl font-medium">Questions before you write</h2>
            <div className="mt-8 space-y-4">
              {siteConfig.contactFaqs.map((item) => (
                <details
                  key={item.question}
                  className="rounded-2xl border border-white/10 bg-[#18181c] px-5 py-4"
                >
                  <summary className="cursor-pointer text-lg font-medium">{item.question}</summary>
                  <p className="mt-3 text-sm leading-6 text-[#D4D4D8]">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        ) : null}

        <address className="mt-24 grid gap-6 border-t border-white/10 pt-10 text-sm not-italic text-[#D4D4D8] md:grid-cols-4">
          <p>
            {siteConfig.name}
            <br />
            {siteConfig.address.line1}
            <br />
            {siteConfig.address.line2}
            <br />
            {siteConfig.address.city}
          </p>
          <p>
            Phone
            <br />
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="text-white">
              {siteConfig.phone}
            </a>
          </p>
          <p>
            WhatsApp
            <br />
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white"
            >
              {siteConfig.phone}
            </a>
          </p>
          <p>
            Email
            <br />
            <a href={`mailto:${siteConfig.email}`} className="text-white">
              {siteConfig.email}
            </a>
          </p>
        </address>
      </main>
    </>
  );
}
