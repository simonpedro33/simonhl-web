import React from 'react';

export default function Newsletter({ compact = false }) {
  if (compact) {
    return (
      <form
        id="seguir"
        action="https://buttondown.email/api/emails/embed-subscribe/simonhl"
        method="post"
        target="popupwindow"
        className="scroll-mt-24"
      >
        <label
          htmlFor="bd-email"
          className="block font-mono text-[10px] uppercase tracking-wider text-lab-muted mb-1.5"
        >
          Cartas desde el jardín
        </label>
        <div className="flex items-center gap-1.5 p-1 rounded-lg border border-lab-ink/15 bg-white focus-within:border-lab-cobalt transition-colors">
          <input
            id="bd-email"
            type="email"
            name="email"
            placeholder="tu@correo.com"
            required
            className="flex-1 min-w-0 px-2 py-1.5 text-xs bg-transparent text-lab-ink placeholder:text-lab-muted/70 outline-none"
          />
          <input type="hidden" value="1" name="embed" />
          <button
            type="submit"
            data-umami-event="newsletter-subscribe"
            data-umami-event-location="newsletter-compact"
            className="bg-lab-ink hover:bg-lab-cobalt text-white text-xs font-semibold px-3 py-1.5 rounded-md transition-colors cursor-pointer shrink-0"
          >
            Seguir
          </button>
        </div>
      </form>
    );
  }

  return (
    <div id="seguir" className="scroll-mt-24 max-w-2xl">
      <div className="font-mono text-lab-coral-text text-xs uppercase tracking-[0.14em] mb-2">
        Cartas desde el jardín
      </div>
      <h2 className="text-2xl font-bold text-lab-ink mb-2 tracking-tight">
        Solo cuando hay algo real que enseñar.
      </h2>
      <p className="text-lab-muted mb-5 text-sm leading-relaxed max-w-xl">
        Nuevas versiones de agentes, artefactos listos para usar y lecciones del
        laboratorio. Sin cadencia artificial.
      </p>

      <form
        action="https://buttondown.email/api/emails/embed-subscribe/simonhl"
        method="post"
        target="popupwindow"
        className="flex flex-col sm:flex-row gap-2.5 max-w-lg"
      >
        <label htmlFor="bd-email" className="sr-only">
          Correo electrónico
        </label>
        <input
          id="bd-email"
          type="email"
          name="email"
          placeholder="tu@correo.com"
          required
          className="flex-1 px-4 py-2.5 bg-white border border-lab-ink/15 rounded-lg text-lab-ink placeholder:text-lab-muted/70 focus:border-lab-cobalt outline-none transition-colors font-mono text-sm"
        />
        <input type="hidden" value="1" name="embed" />
        <button
          type="submit"
          data-umami-event="newsletter-subscribe"
          data-umami-event-location="newsletter-inline"
          className="bg-lab-cobalt hover:bg-lab-ink text-white font-mono font-bold text-xs px-6 py-2.5 rounded-lg uppercase tracking-widest transition-colors cursor-pointer whitespace-nowrap"
        >
          Suscribirme →
        </button>
      </form>
    </div>
  );
}
