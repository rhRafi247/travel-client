"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PlusCircle, Trash2, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

const categories = [
  "Beach",
  "Mountain",
  "City",
  "Adventure",
  "Cultural",
  "Desert",
  "Island",
];

const fieldClassName =
  "h-11 rounded-[4px] border-border bg-[#f9f9f9] px-3 text-sm shadow-none placeholder:text-neutral-400 focus-visible:border-[#17b6d4] focus-visible:bg-white focus-visible:ring-3 focus-visible:ring-[#17b6d4]/20";

export default function AddDestination() {
  const router = useRouter();
  const { data: session } = authClient.useSession();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!session?.user) {
      router.push("/signin?redirect=/add-destination");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData(event.currentTarget);
      const data = Object.fromEntries(formData.entries());

      const { data: jwtToken } = await authClient.token();
      const token = jwtToken?.token;

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/destination`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Failed to add travel package. Please try again.");
      }

      setSuccess(true);
      setTimeout(() => {
        router.push("/destinations");
        router.refresh();
      }, 1200);
    } catch (err) {
      setError(err.message || "Failed to add destination.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-full flex-1 flex-col bg-white">
      <main className="mx-auto w-full max-w-[1000px] flex-1 px-4 py-8 sm:px-6 sm:py-12 pb-16">
        <div className="text-center sm:text-left">
          <h1 className="font-serif text-3xl font-normal tracking-tight text-neutral-900 sm:text-4xl lg:text-[42px]">
            Add New Travel Package
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Publish a new curated destination for travelers worldwide
          </p>
        </div>

        <Card className="mx-auto mt-8 w-full max-w-[560px] gap-0 rounded-[4px] py-6 shadow-sm border border-neutral-200">
          <CardContent className="px-5 sm:px-7">
            {success ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto size-12 text-emerald-600" />
                <h3 className="mt-3 font-serif text-xl font-medium text-neutral-900">
                  Travel Package Added!
                </h3>
                <p className="mt-1 text-xs text-neutral-500">
                  Redirecting to destinations list...
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <FieldGroup className="gap-5">
                  <Field>
                    <FieldLabel
                      htmlFor="destination-name"
                      className="text-[14px] font-semibold text-neutral-900"
                    >
                      Destination Name
                    </FieldLabel>
                    <Input
                      id="destination-name"
                      name="destinationName"
                      placeholder="e.g. Bali Paradise"
                      required
                      className={fieldClassName}
                    />
                  </Field>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field>
                      <FieldLabel
                        htmlFor="country"
                        className="text-[14px] font-semibold text-neutral-900"
                      >
                        Country
                      </FieldLabel>
                      <Input
                        id="country"
                        name="country"
                        placeholder="e.g. Indonesia"
                        required
                        className={fieldClassName}
                      />
                    </Field>

                    <Field>
                      <FieldLabel
                        htmlFor="category"
                        className="text-[14px] font-semibold text-neutral-900"
                      >
                        Category
                      </FieldLabel>
                      <Select name="category" defaultValue="Beach" required>
                        <SelectTrigger
                          id="category"
                          className={cn(fieldClassName, "w-full")}
                        >
                          <SelectValue className="text-neutral-900" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field>
                      <FieldLabel
                        htmlFor="price"
                        className="text-[14px] font-semibold text-neutral-900"
                      >
                        Price (USD)
                      </FieldLabel>
                      <Input
                        id="price"
                        name="price"
                        type="number"
                        min="0"
                        step="1"
                        placeholder="e.g., 1299"
                        required
                        className={fieldClassName}
                      />
                    </Field>

                    <Field>
                      <FieldLabel
                        htmlFor="duration"
                        className="text-[14px] font-semibold text-neutral-900"
                      >
                        Duration
                      </FieldLabel>
                      <Input
                        id="duration"
                        name="duration"
                        placeholder="e.g., 7 Days / 6 Nights"
                        required
                        className={fieldClassName}
                      />
                    </Field>
                  </div>

                  <Field>
                    <FieldLabel
                      htmlFor="departure-date"
                      className="text-[14px] font-semibold text-neutral-900"
                    >
                      Departure Date
                    </FieldLabel>
                    <Input
                      id="departure-date"
                      name="departureDate"
                      type="date"
                      required
                      className={cn(fieldClassName, "text-neutral-700")}
                    />
                  </Field>

                  <Field>
                    <FieldLabel
                      htmlFor="image-url"
                      className="text-[14px] font-semibold text-neutral-900"
                    >
                      Image URL
                    </FieldLabel>
                    <Input
                      id="image-url"
                      name="imageUrl"
                      type="url"
                      placeholder="https://images.unsplash.com/..."
                      required
                      className={fieldClassName}
                    />
                  </Field>

                  <Field>
                    <FieldLabel
                      htmlFor="description"
                      className="text-[14px] font-semibold text-neutral-900"
                    >
                      Description
                    </FieldLabel>
                    <Textarea
                      id="description"
                      name="description"
                      placeholder="Describe the highlights and experience..."
                      required
                      className="min-h-[130px] rounded-[4px] border-border bg-[#f9f9f9] px-3 py-2.5 text-sm shadow-none placeholder:text-neutral-400 focus-visible:border-[#17b6d4] focus-visible:bg-white focus-visible:ring-3 focus-visible:ring-[#17b6d4]/20"
                    />
                  </Field>

                  {error && (
                    <div className="flex items-center gap-2 rounded-md bg-red-50 p-3 text-xs text-red-600">
                      <AlertCircle className="size-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="mt-2 flex flex-wrap items-center justify-end gap-3 pt-3">
                    <Link
                      href="/destinations"
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "h-10 rounded-[4px] border-neutral-300 px-4 text-xs font-semibold text-neutral-700 hover:bg-neutral-100"
                      )}
                    >
                      <Trash2 className="size-3.5 mr-1" />
                      Cancel
                    </Link>
                    <Button
                      type="submit"
                      disabled={loading}
                      className="h-10 rounded-[4px] border-transparent bg-[#17b6d4] px-5 text-xs font-semibold text-white hover:bg-[#14a2bd] focus-visible:border-[#17b6d4] focus-visible:ring-[#17b6d4]/30"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="size-3.5 mr-1 animate-spin" />
                          Publishing...
                        </>
                      ) : (
                        <>
                          <PlusCircle className="size-3.5 mr-1" />
                          Add Travel Package
                        </>
                      )}
                    </Button>
                  </div>
                </FieldGroup>
              </form>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
