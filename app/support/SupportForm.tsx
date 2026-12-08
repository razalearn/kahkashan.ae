"use client";

import { LeadCaptureForm } from "@/app/components/lead-capture-form";

export default function SupportForm() {
  return (
    <LeadCaptureForm
      sourceForm="support-page"
      variant="support"
      submitLabel="Submit Inquiry"
    />
  );
}
