"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { isValidEmail } from "@/lib/validation";

type Status = { type: "idle" | "error" | "success"; message?: string };

/**
 * Footer newsletter signup.
 * TODO(backend): replace the simulated submit with a POST to the newsletter API.
 */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<Status>({ type: "idle" });

  const subscribe = async () => {
    if (!email.trim() || !isValidEmail(email)) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    setLoading(false);
    setEmail("");
    setStatus({ type: "success", message: "You've been added to our newsletter. 🎉" });
  };

  return (
    <div>
      <div className="flex gap-2">
        <Input
          placeholder="Your email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && subscribe()}
          className="bg-white/10 border-white/15 text-white placeholder:text-white/30 text-sm h-10"
        />
        <Button
          size="sm"
          onClick={subscribe}
          disabled={loading}
          className="bg-accent text-accent-foreground hover:bg-accent/90 flex-shrink-0 h-10 px-4"
        >
          {loading ? "..." : "Join"}
        </Button>
      </div>
      {status.message && (
        <p className={`mt-2 text-xs ${status.type === "error" ? "text-red-400" : "text-green-400"}`}>{status.message}</p>
      )}
    </div>
  );
}
