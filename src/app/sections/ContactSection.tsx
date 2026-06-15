import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Send } from "lucide-react";
import { SectionLabel } from "../components/SectionLabel";

gsap.registerPlugin(ScrollTrigger);

const DISPLAY = { fontFamily: "'Outfit', sans-serif" } as const;
const MONO = { fontFamily: "'JetBrains Mono', monospace" } as const;

const INQUIRY_TYPES = [
  "Request a Meeting",
  "Partnership Inquiry",
  "Investor Conversation",
  "Career Application",
  "General Contact",
];

type FormData = { name: string; org: string; email: string; inquiry: string; message: string };
type FormState = "idle" | "loading" | "success";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const successCircleRef = useRef<HTMLDivElement>(null);
  const successTextRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState<FormData>({ name: "", org: "", email: "", inquiry: "", message: "" });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [formState, setFormState] = useState<FormState>("idle");

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;
      gsap.fromTo(
        sectionRef.current.querySelectorAll<HTMLElement>(".contact-col"),
        { autoAlpha: 0, y: 32 },
        {
          autoAlpha: 1, y: 0, stagger: 0.15, duration: 0.9, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  /* success state entrance */
  useEffect(() => {
    if (formState === "success") {
      if (successCircleRef.current) {
        gsap.fromTo(successCircleRef.current, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: "expo.out" });
      }
      if (successTextRef.current) {
        gsap.fromTo(successTextRef.current, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out", delay: 0.3 });
      }
    }
  }, [formState]);

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!formData.name.trim()) e.name = "Required";
    if (!formData.email.trim()) e.email = "Required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = "Enter a valid email";
    if (!formData.message.trim()) e.message = "Required";
    return e;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setFormState("loading");
    setTimeout(() => setFormState("success"), 1800);
  };

  const field = (key: keyof FormData) => ({
    value: formData[key],
    onChange: (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setFormData((p) => ({ ...p, [key]: ev.target.value })),
    onFocus: () => setFocusedField(key),
    onBlur: () => setFocusedField(null),
  });

  const borderColor = (key: keyof FormData) => {
    if (errors[key]) return "#d4183d";
    if (focusedField === key) return "rgba(0,216,255,0.6)";
    return "rgba(0,216,255,0.15)";
  };

  return (
    <section id="contact" ref={sectionRef} className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* left */}
          <div className="contact-col">
            <SectionLabel>Contact</SectionLabel>
            <h2
              className="text-white leading-tight mb-6"
              style={{ ...DISPLAY, fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300 }}
            >
              Start The<br />Conversation.
            </h2>
            <p className="text-[#AAB4C0] leading-relaxed mb-10" style={{ fontSize: "15px" }}>
              We work with governments, enterprises, and communities. If you are navigating decisions at scale, we want to hear from you.
            </p>
            <div className="flex flex-col gap-4">
              {INQUIRY_TYPES.map((type) => (
                <div key={type} className="flex items-center gap-3">
                  <div className="w-1 h-1 rounded-full bg-[#00D8FF]" />
                  <span className="text-[#AAB4C0]" style={{ fontSize: "14px" }}>{type}</span>
                </div>
              ))}
            </div>
          </div>

          {/* right */}
          <div className="contact-col">
            {formState === "success" ? (
              <div
                className="flex flex-col items-center justify-center h-full text-center py-16"
                style={{ border: "1px solid rgba(0,216,255,0.15)", background: "#0a0f24" }}
              >
                <div
                  ref={successCircleRef}
                  className="mb-6 rounded-full"
                  style={{
                    width: 60,
                    height: 60,
                    background: "radial-gradient(circle, rgba(0,216,255,0.3), transparent 70%)",
                    boxShadow: "0 0 40px rgba(0,216,255,0.25)",
                  }}
                />
                <div ref={successTextRef} style={{ opacity: 0 }}>
                  <h3 className="text-white mb-3" style={{ ...DISPLAY, fontSize: "22px", fontWeight: 400 }}>
                    Message Received.
                  </h3>
                  <p className="text-[#AAB4C0]" style={{ fontSize: "14px", maxWidth: 280 }}>
                    Thank you. We will be in touch shortly.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {(
                  [
                    { key: "name", label: "Name", type: "text", placeholder: "Your name" },
                    { key: "org", label: "Organization", type: "text", placeholder: "Your organization" },
                    { key: "email", label: "Email", type: "email", placeholder: "your@email.com" },
                  ] as const
                ).map(({ key, label, type, placeholder }) => (
                  <div key={key}>
                    <label className="block text-[#AAB4C0] mb-1.5" style={{ ...MONO, fontSize: "10px", letterSpacing: "0.25em" }}>
                      {label.toUpperCase()}
                    </label>
                    <input
                      type={type}
                      placeholder={placeholder}
                      {...field(key)}
                      className="w-full text-white placeholder-[#AAB4C0]/40 outline-none focus:ring-0"
                      style={{
                        background: "#0d1228",
                        border: `1px solid ${borderColor(key)}`,
                        padding: "12px 14px",
                        fontSize: "14px",
                        transition: "border-color 0.2s",
                      }}
                    />
                    {errors[key] && (
                      <p className="text-red-400 mt-1" style={{ fontSize: "11px" }}>{errors[key]}</p>
                    )}
                  </div>
                ))}

                <div>
                  <label className="block text-[#AAB4C0] mb-1.5" style={{ ...MONO, fontSize: "10px", letterSpacing: "0.25em" }}>
                    INQUIRY TYPE
                  </label>
                  <select
                    {...field("inquiry")}
                    className="w-full text-white outline-none appearance-none"
                    style={{
                      background: "#0d1228",
                      border: `1px solid ${borderColor("inquiry")}`,
                      padding: "12px 14px",
                      fontSize: "14px",
                      color: formData.inquiry ? "#fff" : "#AAB4C0",
                      transition: "border-color 0.2s",
                    }}
                  >
                    <option value="" style={{ background: "#0d1228" }}>Select an inquiry type</option>
                    {INQUIRY_TYPES.map((o) => (
                      <option key={o} value={o} style={{ background: "#0d1228" }}>{o}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[#AAB4C0] mb-1.5" style={{ ...MONO, fontSize: "10px", letterSpacing: "0.25em" }}>
                    MESSAGE
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell us about your context and what you're navigating..."
                    {...field("message")}
                    className="w-full text-white placeholder-[#AAB4C0]/40 outline-none resize-none"
                    style={{
                      background: "#0d1228",
                      border: `1px solid ${borderColor("message")}`,
                      padding: "12px 14px",
                      fontSize: "14px",
                      transition: "border-color 0.2s",
                    }}
                  />
                  {errors.message && (
                    <p className="text-red-400 mt-1" style={{ fontSize: "11px" }}>{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={formState === "loading"}
                  className="flex items-center justify-center gap-2 py-3.5 font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
                  style={{ background: "#00D8FF", color: "#050816", fontSize: "14px", letterSpacing: "0.06em", ...DISPLAY }}
                >
                  {formState === "loading" ? (
                    <>
                      <div className="rounded-full border-2 border-[#050816]/30 border-t-[#050816]"
                        style={{ width: 16, height: 16, animation: "spin 0.8s linear infinite" }} />
                      Sending...
                    </>
                  ) : (
                    <>Start The Conversation <Send size={14} /></>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
