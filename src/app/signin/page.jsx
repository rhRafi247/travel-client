"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { signIn } from "@/lib/auth-client";

const fields = [
  {
    id: "email",
    label: "Email Address",
    placeholder: "Enter your email",
    type: "email",
    autoComplete: "email",
    icon: Mail,
  },
  {
    id: "password",
    label: "Password",
    placeholder: "Enter your password",
    type: "password",
    autoComplete: "current-password",
    icon: Lock,
  },
];

const inputGroupClassName =
  "h-10 rounded-[3px] border-border bg-[#f9f9f9] has-[[data-slot=input-group-control]:focus-visible]:border-[#17b6d4] has-[[data-slot=input-group-control]:focus-visible]:ring-[#17b6d4]/20";

function GoogleIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.11 0-5.74-2.1-6.68-4.92H1.31v3.09A11.99 11.99 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.32 14.33A7.2 7.2 0 0 1 4.94 12c0-.81.14-1.6.38-2.33V6.58H1.31A12 12 0 0 0 0 12c0 1.94.46 3.77 1.31 5.42l4.01-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.31 6.58l4.01 3.09C6.26 6.85 8.89 4.75 12 4.75z"
      />
    </svg>
  );
}

export default function SignIn() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());

    setLoading(true);

    try {
      const { data: resData, error: authError } = await signIn.email({
        email: data.email,
        password: data.password,
        rememberMe: true,
        callbackURL: "/",
      });

      if (authError) {
        setError(authError.message ?? "Invalid email or password.");
        setLoading(false);
        return;
      }

      window.location.href = "/";
    } catch {
      setError("An unexpected error occurred. Please try again.");
      setLoading(false);
    }
  }

  const handleGoogleSignIn = async () => {
    setError("");
    setGoogleLoading(true);

    try {
      const res = await signIn.social({
        provider: "google",
        callbackURL: "/",
      });

      if (res?.error) {
        setError(res.error.message || "Google sign-in failed. Please try again.");
        setGoogleLoading(false);
      }
    } catch (err) {
      setError(err?.message || "Google sign-in failed. Please try again.");
      setGoogleLoading(false);
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    alert(
      "Please contact support at info@wanderland.com to reset your password.",
    );
  };

  return (
    <main className="flex flex-1 justify-center bg-[#f8f9fa] px-5 py-14 sm:py-16">
      <div className="w-full max-w-[420px]">
        <div className="text-center">
          <h1 className="text-[34px] leading-none font-bold tracking-tight text-neutral-900 sm:text-[36px]">
            Welcome Back
          </h1>
          <p className="mt-3 text-[14px] text-neutral-500">
            Resume your adventure with Wanderlust
          </p>
        </div>

        <Card className="mt-7 gap-0 rounded-[4px] py-0 shadow-[0_1px_3px_rgba(0,0,0,0.06)] ring-black/5">
          <CardContent className="p-7">
            <form onSubmit={handleSubmit}>
              <FieldGroup className="gap-4">
                {fields.map((field) => {
                  const Icon = field.icon;

                  return (
                    <Field key={field.id}>
                      <FieldLabel
                        htmlFor={field.id}
                        className="text-[13px] font-medium text-neutral-900"
                      >
                        {field.label}
                      </FieldLabel>
                      <InputGroup className={inputGroupClassName}>
                        <InputGroupAddon className="pl-3">
                          <Icon
                            className="size-4 text-neutral-400"
                            strokeWidth={1.8}
                          />
                        </InputGroupAddon>
                        <InputGroupInput
                          id={field.id}
                          name={field.id}
                          type={field.type}
                          placeholder={field.placeholder}
                          autoComplete={field.autoComplete}
                          required
                        />
                      </InputGroup>
                    </Field>
                  );
                })}

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="remember"
                      name="remember"
                      className="border-neutral-400 data-checked:border-[#17b6d4] data-checked:bg-[#17b6d4]"
                    />
                    <Label
                      htmlFor="remember"
                      className="cursor-pointer text-[13px] font-normal text-neutral-700"
                    >
                      Remember me
                    </Label>
                  </div>

                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-[13px] font-semibold text-[#17b6d4] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-[13px] font-medium text-destructive"
                  >
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={loading}
                  className="mt-1 h-10 w-full rounded-[3px] border-transparent bg-[#17b6d4] text-[13px] font-semibold text-white hover:bg-[#14a2bd] focus-visible:border-[#17b6d4] focus-visible:ring-[#17b6d4]/30"
                >
                  {loading ? "Signing In..." : "Sign In"}
                </Button>
              </FieldGroup>
            </form>

            <div className="relative my-6">
              <Separator />
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3 text-[12px] text-neutral-500">
                Or continue with
              </span>
            </div>

            <Button
              type="button"
              variant="outline"
              disabled={loading || googleLoading}
              onClick={handleGoogleSignIn}
              className="h-10 w-full gap-2 rounded-[3px] border-border bg-white text-[13px] font-semibold text-neutral-800 shadow-none hover:bg-neutral-50 disabled:opacity-60"
            >
              {googleLoading ? (
                <Loader2 className="size-4 animate-spin text-neutral-500" />
              ) : (
                <GoogleIcon className="size-4" />
              )}
              {googleLoading ? "Connecting to Google..." : "Continue with Google"}
            </Button>

            <p className="mt-6 text-center text-[13px] text-neutral-500">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="font-semibold text-[#17b6d4] hover:underline"
              >
                Sign Up
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
