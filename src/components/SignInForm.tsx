"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import toast from "react-hot-toast";
import Button from "./Button";
import Input from "./Input";
import Label from "./Label";
import { LuAsterisk } from "react-icons/lu";

interface Props {
  demoEnabled: boolean;
  demoEmails: string[];
  oauthEnabled: boolean;
}

export const SignInForm = ({ demoEnabled, demoEmails, oauthEnabled }: Props) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!demoEnabled) {
      toast.error(
        oauthEnabled
          ? "Use Google or GitHub to sign in."
          : "No sign-in method is configured."
      );
      return;
    }

    setLoading(true);
    try {
      const result = await signIn("credentials", {
        email,
        redirect: false,
      });

      if (result?.error) {
        toast.error("That email is not one of the demo accounts.");
        return;
      }

      toast.success("Signed in");
      window.location.href = "/";
    } finally {
      setLoading(false);
    }
  };

  if (!demoEnabled) {
    return (
      <div className="mt-5 border-t border-lineSoft pt-4 text-sm text-inkMuted">
        Credential sign-in is disabled. Use one of the OAuth providers above.
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-[20px] font-medium text-ink">Demo sign in</h2>
      <p className="mt-1 text-sm text-inkMuted">
        Enter one of the demo account emails. No password is required.
      </p>
      <form onSubmit={handleSignIn} className="py-3 flex flex-col gap-3">
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">
            Demo account email <LuAsterisk className="text-brandRed text-xs" />
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {demoEmails.length > 0 && (
            <p className="text-xs text-inkSubtle break-all">
              Available: {demoEmails.join(", ")}
            </p>
          )}
        </div>
        <Button className="mt-3 w-full" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </div>
  );
};
