"use client";
import { useState } from "react";
import { company, services } from "@/lib/content";

/* Static site → no server. The form opens the visitor's email app with the
   enquiry pre-filled, addressed to the email on the original site. */
export default function EnquiryForm() {
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) || "").trim();
    const body = [
      `Name: ${g("name")}`, `Email: ${g("email")}`, `Phone: ${g("phone")}`,
      `Company: ${g("company")}`, `Service required: ${g("service")}`, `Quantity / Volume: ${g("qty")}`,
      "", "Project details:", g("details"),
    ].join("\n");
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent("Enquiry: " + g("service"))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <form className="form" onSubmit={submit}>
      <h3>Fill Your Details</h3>
      <label>Your Name *<input name="name" required autoComplete="name" /></label>
      <div className="row2">
        <label>Email Address *<input name="email" type="email" required autoComplete="email" /></label>
        <label>Phone Number *<input name="phone" type="tel" required autoComplete="tel" /></label>
      </div>
      <div className="row2">
        <label>Company Name<input name="company" autoComplete="organization" /></label>
        <label>Service Required *
          <select name="service" required defaultValue="">
            <option value="" disabled>Select a service</option>
            {services.map((s) => <option key={s.id}>{s.title}</option>)}
          </select>
        </label>
      </div>
      <label>Quantity / Volume<input name="qty" /></label>
      <label>Project Details *<textarea name="details" rows={4} required /></label>
      <button className="btn" type="submit" data-magnetic><span className="btn-label">Submit Enquiry</span></button>
      {sent && <p className="note" role="status">Your email app should open with the enquiry ready to send to {company.email}.</p>}
    </form>
  );
}
