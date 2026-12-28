import { useState } from "react";

export default function Message() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const send = async () => {
    setStatus("sending");
    try {
      const res = await fetch("/api/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: text }) });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") return <p aria-live="polite" className="title">Your message is on its way to me ❤️</p>;

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <h2 className="title">If you want to tell me something</h2>
      <p className="max-w-md text-mute">Only if you feel like it. Write as much or as little as you want.</p>
      <textarea value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} rows={5} aria-label="Your message" placeholder="Write here..." className="w-full max-w-xl rounded-md bg-paper p-5 font-script text-2xl text-ink" />
      <button className="btn" disabled={!text.trim() || status === "sending"} onClick={send}>{status === "sending" ? "Sending..." : "Send Message"}</button>
      {status === "error" && <p aria-live="polite">It didn’t send. Your words are still here, so please try again.</p>}
    </div>
  );
}
