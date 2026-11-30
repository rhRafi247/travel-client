"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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

export function DialogPage({ destination }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const destinationId = destination?._id ?? destination?.id;

  async function handleSubmit(e) {
    e.preventDefault();

    if (!destinationId) return;

    const formData = new FormData(e.currentTarget);
    const updatedData = Object.fromEntries(formData.entries());

    setSaving(true);
    setError("");

    try {
      const { data: jwtData, error } = await authClient.token();
      const token = jwtData?.token;

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/destination/${destinationId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updatedData),
      });

      if (!res.ok) {
        throw new Error("Could not save the changes. Please try again.");
      }

      setOpen(false);
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!destinationId) return;

    const confirmed = window.confirm(
      "Delete this travel package? This action cannot be undone.",
    );

    if (!confirmed) return;

    setDeleting(true);
    setError("");

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/destination/${destinationId}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error(
          "Could not delete this travel package. Please try again.",
        );
      }

      setOpen(false);
      router.push("/destinations");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            className="h-8 gap-1.5 rounded-[4px] border-border bg-white px-3 text-[12px] font-semibold text-neutral-900 shadow-none hover:bg-neutral-50"
          />
        }
      >
        <Pencil className="size-3.5" strokeWidth={1.8} />
        Edit
      </DialogTrigger>

      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit Details</DialogTitle>
          <DialogDescription>
            Update the travel package information, then click save when
            you&apos;re done.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="-mx-1 max-h-[60vh] overflow-y-auto px-1">
            <FieldGroup className="gap-5">
              <Field>
                <FieldLabel
                  htmlFor="destination-name"
                  className="text-[15px] font-semibold text-neutral-900"
                >
                  Destination Name
                </FieldLabel>
                <Input
                  id="destination-name"
                  name="destinationName"
                  placeholder="Bali Paradise"
                  defaultValue={destination?.destinationName ?? ""}
                  required
                  className={fieldClassName}
                />
              </Field>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field>
                  <FieldLabel
                    htmlFor="country"
                    className="text-[15px] font-semibold text-neutral-900"
                  >
                    Country
                  </FieldLabel>
                  <Input
                    id="country"
                    name="country"
                    placeholder="Indonesia"
                    defaultValue={destination?.country ?? ""}
                    required
                    className={fieldClassName}
                  />
                </Field>

                <Field>
                  <FieldLabel
                    htmlFor="category"
                    className="text-[15px] font-semibold text-neutral-900"
                  >
                    Category
                  </FieldLabel>
                  <Select
                    name="category"
                    defaultValue={destination?.category ?? "Beach"}
                    required
                  >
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

              <div className="grid gap-5 sm:grid-cols-2">
                <Field>
                  <FieldLabel
                    htmlFor="price"
                    className="text-[15px] font-semibold text-neutral-900"
                  >
                    Price (USD)
                  </FieldLabel>
                  <Input
                    id="price"
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="e.g., 1299"
                    defaultValue={destination?.price ?? ""}
                    required
                    className={fieldClassName}
                  />
                </Field>

                <Field>
                  <FieldLabel
                    htmlFor="duration"
                    className="text-[15px] font-semibold text-neutral-900"
                  >
                    Duration
                  </FieldLabel>
                  <Input
                    id="duration"
                    name="duration"
                    placeholder="e.g., 7 Days/6 Nights"
                    defaultValue={destination?.duration ?? ""}
                    required
                    className={fieldClassName}
                  />
                </Field>
              </div>

              <Field>
                <FieldLabel
                  htmlFor="departure-date"
                  className="text-[15px] font-semibold text-neutral-900"
                >
                  Departure Date
                </FieldLabel>
                <Input
                  id="departure-date"
                  name="departureDate"
                  type="date"
                  defaultValue={
                    destination?.departureDate
                      ? String(destination.departureDate).slice(0, 10)
                      : ""
                  }
                  required
                  className={cn(fieldClassName, "text-neutral-500")}
                />
              </Field>

              <Field>
                <FieldLabel
                  htmlFor="image-url"
                  className="text-[15px] font-semibold text-neutral-900"
                >
                  Image URL
                </FieldLabel>
                <Input
                  id="image-url"
                  name="imageUrl"
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  defaultValue={destination?.imageUrl ?? ""}
                  className={fieldClassName}
                />
              </Field>

              <Field>
                <FieldLabel
                  htmlFor="description"
                  className="text-[15px] font-semibold text-neutral-900"
                >
                  Description
                </FieldLabel>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Describe the travel experience..."
                  defaultValue={destination?.description ?? ""}
                  required
                  className="min-h-[150px] rounded-[4px] border-border bg-[#f9f9f9] px-3 py-2.5 text-sm shadow-none placeholder:text-neutral-400 focus-visible:border-[#17b6d4] focus-visible:bg-white focus-visible:ring-3 focus-visible:ring-[#17b6d4]/20"
                />
              </Field>
            </FieldGroup>
          </div>

          {error ? (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          ) : null}

          <DialogFooter>
            <DialogClose
              render={
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              }
            />

            <Button
              type="submit"
              disabled={saving || deleting}
              className="h-9 rounded-[4px] border-transparent bg-[#17b6d4] px-4 text-sm font-semibold text-white hover:bg-[#14a2bd] focus-visible:border-[#17b6d4] focus-visible:ring-[#17b6d4]/30"
            >
              {saving ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
