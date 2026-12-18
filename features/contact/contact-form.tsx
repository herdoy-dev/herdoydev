"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { submitContact } from "@/actions/contact";
import type { ContactFormState } from "@/schemas/contact";
import { Button } from "@/components/ui/button";
import { Label, Input, Textarea, Select, FieldError } from "@/components/ui/field";
import { budgetOptions } from "@/constants/content";
import { services } from "@/constants/services";

const initialState: ContactFormState = { status: "idle" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
      {pending ? "Sending…" : "Send message"}
    </Button>
  );
}

export function ContactForm() {
  const [state, formAction] = useActionState(submitContact, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state.status]);

  if (state.status === "success") {
    return (
      <div role="status" className="card bg-lime">
        <h3 className="text-2xl">Message sent</h3>
        <p className="mt-2">{state.message}</p>
      </div>
    );
  }

  return (
    <form ref={formRef} action={formAction} className="flex flex-col gap-5" noValidate>
      {state.status === "error" && state.message && (
        <div
          role="alert"
          className="rounded-xl border-2 border-error bg-white px-4 py-3 font-bold text-error"
        >
          {state.message}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name" required>Name</Label>
          <Input id="name" name="name" placeholder="Jane Doe" autoComplete="name" error={!!state.errors?.name} />
          <FieldError>{state.errors?.name}</FieldError>
        </div>
        <div>
          <Label htmlFor="email" required>Email</Label>
          <Input id="email" name="email" type="email" placeholder="jane@company.com" autoComplete="email" error={!!state.errors?.email} />
          <FieldError>{state.errors?.email}</FieldError>
        </div>
      </div>

      <div>
        <Label htmlFor="company">Company</Label>
        <Input id="company" name="company" placeholder="Acme Inc. (optional)" autoComplete="organization" error={!!state.errors?.company} />
        <FieldError>{state.errors?.company}</FieldError>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="budget" required>Project budget</Label>
          <Select id="budget" name="budget" defaultValue="" error={!!state.errors?.budget}>
            <option value="" disabled>Select a range</option>
            {budgetOptions.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </Select>
          <FieldError>{state.errors?.budget}</FieldError>
        </div>
        <div>
          <Label htmlFor="service" required>Service</Label>
          <Select id="service" name="service" defaultValue="" error={!!state.errors?.service}>
            <option value="" disabled>Select a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>{s.title}</option>
            ))}
          </Select>
          <FieldError>{state.errors?.service}</FieldError>
        </div>
      </div>

      <div>
        <Label htmlFor="message" required>Message</Label>
        <Textarea id="message" name="message" placeholder="Tell me about your project, goals, and timeline…" error={!!state.errors?.message} />
        <FieldError>{state.errors?.message}</FieldError>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm">I&apos;ll reply within 24 hours.</p>
        <SubmitButton />
      </div>
    </form>
  );
}
