"use client";

import { FormEvent, useRef, useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";

const whatsappNumber = "9779804424395";
const formSubmitEmail = "tejnarayan1667@gmail.com";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const nextInputRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const payload = {
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      businessName: String(formData.get("businessName") ?? ""),
      monthlyAdBudget: String(formData.get("monthlyAdBudget") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    const whatsappMessage = [
      "Hi TPT, I want to book a free strategy call.",
      "",
      `Full name: ${payload.fullName}`,
      `Email: ${payload.email}`,
      `Business name: ${payload.businessName}`,
      `Monthly ad budget: ${payload.monthlyAdBudget}`,
      "",
      `Message: ${payload.message}`,
    ].join("\n");

    if (nextInputRef.current) {
      nextInputRef.current.value = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage,
      )}`;
    }
  }

  return (
    <form
      action={`https://formsubmit.co/${formSubmitEmail}`}
      method="POST"
      onSubmit={handleSubmit}
      className="mt-9 grid gap-4 text-left"
      aria-label="Strategy call form"
    >
      <input
        type="hidden"
        name="_subject"
        value="New Meta Ads strategy call request"
      />
      <input type="hidden" name="_template" value="table" />
      <input
        type="hidden"
        name="_autoresponse"
        value="Thank you for submitting your Meta Ads strategy call request. Your form has been received by Tejnarayan Prasad Tharu. You will receive a reply soon."
      />
      <input ref={nextInputRef} type="hidden" name="_next" value="" />
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-sm font-semibold text-stone-200">Full name</span>
          <input
            name="fullName"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            placeholder="Your full name"
            className="h-13 rounded-lg border border-white/10 bg-black/35 px-4 text-white outline-none transition placeholder:text-stone-500 focus:border-[#d4af37]/70 focus:ring-2 focus:ring-[#d4af37]/20"
          />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-semibold text-stone-200">Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            className="h-13 rounded-lg border border-white/10 bg-black/35 px-4 text-white outline-none transition placeholder:text-stone-500 focus:border-[#d4af37]/70 focus:ring-2 focus:ring-[#d4af37]/20"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-sm font-semibold text-stone-200">Business Name</span>
          <input
            name="businessName"
            type="text"
            autoComplete="organization"
            required
            minLength={2}
            placeholder="Your business name"
            className="h-13 rounded-lg border border-white/10 bg-black/35 px-4 text-white outline-none transition placeholder:text-stone-500 focus:border-[#d4af37]/70 focus:ring-2 focus:ring-[#d4af37]/20"
          />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-semibold text-stone-200">Monthly Ad Budget</span>
          <input
            name="monthlyAdBudget"
            type="text"
            inputMode="text"
            required
            placeholder="Example: $1,500"
            className="h-13 rounded-lg border border-white/10 bg-black/35 px-4 text-white outline-none transition placeholder:text-stone-500 focus:border-[#d4af37]/70 focus:ring-2 focus:ring-[#d4af37]/20"
          />
        </label>
      </div>

      <label className="grid gap-2">
        <span className="text-sm font-semibold text-stone-200">Additional message</span>
        <textarea
          name="message"
          required
          minLength={10}
          rows={5}
          placeholder="Tell me a bit about your business, current challenge or goal."
          className="resize-none rounded-lg border border-white/10 bg-black/35 px-4 py-3 text-white outline-none transition placeholder:text-stone-500 focus:border-[#d4af37]/70 focus:ring-2 focus:ring-[#d4af37]/20"
        />
      </label>

      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-13 items-center justify-center rounded-full bg-gradient-to-r from-[#c9a44c] via-[#d4af37] to-[#b8962e] px-7 font-bold text-black transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden="true" />
              Sending
            </>
          ) : (
            <>
              Book a Free Strategy Call
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </>
          )}
        </button>
        <p className="text-sm leading-6 text-stone-400">
          You will receive an email confirmation, and TPT will receive your form details.
        </p>
      </div>
    </form>
  );
}
