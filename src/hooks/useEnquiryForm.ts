"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export type EnquirySource = "homepage" | "contact";

export function useEnquiryForm(source: EnquirySource) {
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{ success: boolean; text: string } | null>(null);

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setFeedback(null);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const values = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, source }),
      });
      const result: { ok?: boolean; error?: string; message?: string } = await response.json();
      if (!response.ok || !result.ok) {
        setFeedback({ success: false, text: result.error || "Unable to send. Please try again or email us." });
        return;
      }
      form.reset();
      setFeedback({ success: true, text: "Thank you. Your enquiry has been sent to our team." });
    } catch {
      setFeedback({ success: false, text: "Unable to connect. Please email info@ssinternationalpolymers.com directly." });
    } finally {
      setSending(false);
    }
  }

  return { sending, feedback, submitEnquiry };
}
