import { useState } from "react";
import { sendEnquiry } from "../api";
import { useSite } from "../SiteContext";

const needs = [
  "Dance costumes",
  "Fancy dress",
  "Traditional & cultural",
  "Themed & event",
  "Costume rental",
  "Custom design",
];

export default function EnquiryForm() {
  const { site } = useSite();
  const collections = site?.collections || [];
  const options = collections.length ? collections.map((c) => c.title) : needs;
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setStatus("");
    setSending(true);
    const form = new FormData(e.currentTarget);
    try {
      const data = await sendEnquiry({
        name: form.get("name"),
        phone: form.get("phone"),
        need: form.get("need"),
        date: form.get("date"),
        message: form.get("message"),
      });
      setStatus("Enquiry saved. Opening WhatsApp so the shop can reply.");
      if (data.whatsapp) window.open(data.whatsapp, "_blank", "noopener");
      e.currentTarget.reset();
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="enquiry-form" onSubmit={onSubmit}>
      <div className="form-row">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" required placeholder="Your name" />
        </div>
        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" required placeholder="WhatsApp number" />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="need">Looking for</label>
          <select id="need" name="need" defaultValue="">
            <option value="">Select a collection</option>
            {options.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="date">Event date</label>
          <input id="date" name="date" type="date" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="message">Details</label>
        <textarea id="message" name="message" placeholder="Sizes, theme, how many costumes, school or stage…" />
      </div>
      <button className="btn btn-gold" type="submit" disabled={sending}>
        {sending ? "Sending…" : "Send enquiry on WhatsApp"}
      </button>
      {status && <p className="form-success">{status}</p>}
      {error && <p className="form-error">{error}</p>}
    </form>
  );
}
