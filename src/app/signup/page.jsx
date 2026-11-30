"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail, User, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Separator } from "@/components/ui/separator";
import { signUp, signIn } from "@/lib/auth-client";


const fields = [
  {
    id: "fullName",
    label: "Full Name",
    placeholder: "Enter your name",
    type: "text",
    autoComplete: "name",
    icon: User,
  },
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
    placeholder: "Create a password",
    type: "password",
    autoComplete: "new-password",
    icon: Lock,
  },
  {
    id: "confirmPassword",
    label: "Confirm Password",
    placeholder: "Confirm your password",
    type: "password",
    autoComplete: "new-password",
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

export default function SignUp() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    if (data.password !== data.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    if (data.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);

    try {
      const { data: resData, error: authError } = await signUp.email({
        name: data.fullName,
        email: data.email,
        password: data.password,
        callbackURL: "/",
      });

      if (authError) {
        setError(authError.message || "Failed to create account. Please try again.");
        setLoading(false);
        return;
      }

      window.location.href = "/";
    } catch {
      setError("An unexpected error occurred. Please try again.");
      setLoading(false);
    }
  }
  

  const handleGoogleSignUp = async () => {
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

  return (
    <main className="flex flex-1 justify-center bg-[#f8f9fa] px-5 py-14 sm:py-16">
      <div className="w-full max-w-[420px]">
        <div className="text-center">
          <h1 className="font-serif text-[34px] leading-none font-normal tracking-tight text-neutral-900 sm:text-[36px]">
            Create Account
          </h1>
          <p className="mt-3 text-[14px] text-neutral-500">
            Start your adventure with Wanderlust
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
                  {loading ? "Creating Account..." : "Create Account"}
                </Button>
              </FieldGroup>
            </form>

            <div className="relative my-6">
              <Separator />
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3 text-[12px] text-neutral-500">
                Or sign up with
              </span>
            </div>

            <Button
              type="button"
              variant="outline"
              disabled={loading || googleLoading}
              onClick={handleGoogleSignUp}
              className="h-10 w-full gap-2 rounded-[3px] border-border bg-white text-[13px] font-semibold text-neutral-800 shadow-none hover:bg-neutral-50 disabled:opacity-60"
            >
              {googleLoading ? (
                <Loader2 className="size-4 animate-spin text-neutral-500" />
              ) : (
                <GoogleIcon className="size-4" />
              )}
              {googleLoading ? "Connecting to Google..." : "Sign Up with Google"}
            </Button>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-[13px] text-neutral-500">
          Already have an account?{" "}
          <Link
            href="/signin"
            className="font-semibold text-[#17b6d4] hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </main>
  );
}
