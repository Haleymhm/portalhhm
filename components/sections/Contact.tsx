"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactInput } from "@/lib/schemas";
import { profile } from "@/data/profile";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactInput) => {
    setStatus("loading");
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error || "La solicitud falló");
      }
      setStatus("success");
      reset();
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Error inesperado");
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container section-title mx-auto">
        <h2>Contacto</h2>
        <p>¿Hablamos? Escríbeme para conversar sobre tu proyecto u oportunidad.</p>
      </div>

      <div className="container mx-auto grid gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="space-y-4">
            {[
              { icon: "bi-geo-alt", title: "Ubicación", value: profile.contact.address },
              { icon: "bi-telephone", title: "Teléfono", value: profile.contact.phone },
              { icon: "bi-envelope", title: "Correo", value: profile.contact.email },
            ]
              .filter((i) => i.value)
              .map((i) => (
                <InfoItem key={i.title} icon={i.icon} title={i.title} value={i.value} />
              ))}
          </div>
          <div className="mt-4">
            <iframe
              src={profile.contact.mapEmbedUrl}
              title="Mapa de ubicación de Gran Santiago"
              style={{ border: 0, width: "100%", height: 270 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        <div className="md:col-span-7">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
            noValidate
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field
                id="name-field"
                label="Tu nombre"
                autoComplete="name"
                error={errors.name?.message}
                {...register("name")}
              />
              <Field
                id="email-field"
                label="Tu correo"
                type="email"
                autoComplete="email"
                error={errors.email?.message}
                {...register("email")}
              />
            </div>
            <Field
              id="subject-field"
              label="Asunto"
              error={errors.subject?.message}
              {...register("subject")}
            />
            {/* Honeypot anti-spam: oculto para personas, visible para bots. */}
            <div
              className="absolute left-[-9999px] h-px w-px overflow-hidden"
              aria-hidden="true"
            >
              <label htmlFor="website-field">No rellenar este campo</label>
              <input
                id="website-field"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                {...register("website")}
              />
            </div>
            <TextAreaField
              id="message-field"
              label="Mensaje"
              rows={10}
              error={errors.message?.message}
              {...register("message")}
            />

            <div className="text-center">
              {status === "loading" && (
                <div className="text-sm" role="status">
                  Enviando…
                </div>
              )}
              {status === "error" && (
                <div className="text-sm text-red-600" role="alert">
                  {serverError || "Ocurrió un error. Inténtalo de nuevo."}
                </div>
              )}
              {status === "success" && (
                <div className="text-sm text-green-600" role="status">
                  Mensaje enviado. ¡Gracias!
                </div>
              )}
              <button
                type="submit"
                disabled={status === "loading"}
                className="mt-4 inline-block rounded bg-[var(--accent)] px-6 py-3 text-white transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                Enviar mensaje
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function InfoItem({
  icon,
  title,
  value,
}: {
  icon: string;
  title: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <i className={`bi ${icon} text-2xl text-[var(--accent)]`} aria-hidden="true" />
      <div>
        <h3 className="text-sm font-bold uppercase">{title}</h3>
        <p className="text-sm text-gray-600">{value}</p>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  ...input
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
  const errorId = input.id ? `${input.id}-error` : undefined;
  return (
    <div>
      <label className="mb-2 block pb-2 text-sm font-medium" htmlFor={input.id}>
        {label}
      </label>
      <input
        {...input}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded border px-3 py-2 text-sm outline-none focus:border-[var(--accent)] ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
      {error && (
        <p id={errorId} className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

function TextAreaField({
  label,
  error,
  ...input
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; error?: string }) {
  const errorId = input.id ? `${input.id}-error` : undefined;
  return (
    <div>
      <label className="mb-2 block pb-2 text-sm font-medium" htmlFor={input.id}>
        {label}
      </label>
      <textarea
        {...input}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded border px-3 py-2 text-sm outline-none focus:border-[var(--accent)] ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
      {error && (
        <p id={errorId} className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
