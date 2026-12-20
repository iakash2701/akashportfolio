import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { toast } from "sonner";

const EMAIL = "akashmuthu27012007@gmail.com";
const WHATSAPP_URL = `https://api.whatsapp.com/send?phone=919751413133&text=${encodeURIComponent("Hi Akash, I'd like to connect regarding an opportunity.")}`;

type SubmitStatus = {
  type: "success" | "error";
  message: string;
} | null;

export function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const honey = String(formData.get("_honey") || "").trim();

    if (honey) {
      return;
    }

    if (!name || !email || !subject || !message) {
      const msg = "Please fill in all required fields.";
      setStatus({ type: "error", message: msg });
      toast.error(msg);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      const msg = "Please enter a valid email address.";
      setStatus({ type: "error", message: msg });
      toast.error(msg);
      return;
    }

    setSending(true);
    setStatus(null);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          _subject: `Portfolio Contact: ${subject}`,
          _replyto: email,
          _captcha: "false",
          _template: "table",
        }),
      });

      const data = await response.json().catch(() => null);
      const isSuccess =
        response.ok &&
        data &&
        (data.success === true || data.success === "true");

      if (isSuccess) {
        const okMsg = "Message sent successfully! I'll get back to you soon.";
        setStatus({ type: "success", message: okMsg });
        toast.success(okMsg);
        form.reset();
      } else {
        const errMsg =
          data?.message ||
          "Failed to send message. Please reach out via WhatsApp or Gmail.";
        setStatus({ type: "error", message: errMsg });
        toast.error(errMsg);
      }
    } catch {
      const netMsg =
        "Network error while sending message. Please reach out via WhatsApp or Gmail.";
      setStatus({ type: "error", message: netMsg });
      toast.error(netMsg);
    } finally {
      setSending(false);
    }
  };

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;

  const cards = [
    { Icon: Mail, label: "Email", value: EMAIL, href: gmailUrl },
    { Icon: Phone, label: "Phone", value: "+91 97514 13133", href: "tel:+919751413133" },
    { Icon: MapPin, label: "Location", value: "Arumbakkam, Chennai, Tamil Nadu, India", href: null },
    { Icon: MessageCircle, label: "WhatsApp", value: "+91 97514 13133", href: WHATSAPP_URL },
  ];

  return (
    <section id="contact" className="relative px-4 sm:px-6 py-16 sm:py-24 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Together"
          subtitle="Open to internships, collaborations, and freelance work."
          level="h1"
        />

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1fr,1.2fr]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-3.5 sm:space-y-4"
          >
            {cards.map((c) => {
              const inner = (
                <>
                  <div
                    className="grid h-10 w-10 sm:h-11 sm:w-11 place-items-center rounded-lg shrink-0"
                    style={{ background: "var(--gradient-aurora)" }}
                  >
                    <c.Icon className="h-4 w-4 sm:h-5 sm:w-5 text-primary-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
                      {c.label}
                    </div>
                    <div className="truncate text-xs sm:text-sm font-medium">{c.value}</div>
                  </div>
                </>
              );
              const cls = "glass hover-glow flex items-center gap-3.5 sm:gap-4 rounded-xl p-3.5 sm:p-4";
              return c.href ? (
                <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className={cls}>
                  {inner}
                </a>
              ) : (
                <div key={c.label} className={cls}>
                  {inner}
                </div>
              );
            })}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl px-5 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-white transition-transform hover:scale-105 active:scale-95"
                style={{
                  background: "linear-gradient(135deg, oklch(0.68 0.18 150), oklch(0.56 0.16 165))",
                  boxShadow: "0 0 25px oklch(0.68 0.18 150 / 0.45)",
                }}
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>WhatsApp</span>
              </a>

              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl px-5 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold transition-transform hover:scale-105 active:scale-95 border border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span>Gmail</span>
              </a>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={onSubmit}
            className="glass space-y-4 rounded-2xl p-5 sm:p-7 gradient-border"
          >
            {/* Honeypot for basic spam protection */}
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />
            <div>
              <label
                className="mb-1.5 block text-[11px] sm:text-xs uppercase tracking-wider text-muted-foreground font-medium"
                htmlFor="name"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                disabled={sending}
                className="w-full rounded-lg border border-border bg-input/50 px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/30 disabled:opacity-60"
              />
            </div>
            <div>
              <label
                className="mb-1.5 block text-[11px] sm:text-xs uppercase tracking-wider text-muted-foreground font-medium"
                htmlFor="email"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                disabled={sending}
                className="w-full rounded-lg border border-border bg-input/50 px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/30 disabled:opacity-60"
              />
            </div>
            <div>
              <label
                className="mb-1.5 block text-[11px] sm:text-xs uppercase tracking-wider text-muted-foreground font-medium"
                htmlFor="subject"
              >
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                disabled={sending}
                className="w-full rounded-lg border border-border bg-input/50 px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/30 disabled:opacity-60"
              />
            </div>
            <div>
              <label
                className="mb-1.5 block text-[11px] sm:text-xs uppercase tracking-wider text-muted-foreground font-medium"
                htmlFor="message"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                disabled={sending}
                className="w-full resize-none rounded-lg border border-border bg-input/50 px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/30 disabled:opacity-60"
              />
            </div>

            {status && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-start gap-2 rounded-lg border px-3.5 py-2.5 text-xs sm:text-sm ${
                  status.type === "success"
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                    : "border-red-500/40 bg-red-500/10 text-red-300"
                }`}
              >
                {status.type === "success" ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={sending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                background: "var(--gradient-aurora)",
                boxShadow: "0 0 25px oklch(0.65 0.26 295 / 0.45)",
              }}
            >
              {sending ? (
                <>
                  <Loader2 className="h-4 w-4 shrink-0 animate-spin" /> Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 shrink-0" /> Send Message
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
