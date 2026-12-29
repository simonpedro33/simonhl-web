import React from 'react';

export default function Newsletter({ compact = false }) {
  if (compact) {
    return (
      <form
        id="seguir"
        action="https://buttondown.email/api/emails/embed-subscribe/simonhl"
        method="post"
        target="popupwindow"
        aria-label="Suscripción a Cartas desde el jardín"
        className="scroll-mt-24"
      >
        <label
          htmlFor="bd-email-compact"
          className="block font-mono text-xs uppercase tracking-wider text-lab-muted mb-1.5"
        >
          Cartas desde el jardín
        </label>
        <div className="flex items-center gap-1.5 p-1 rounded-lg border border-lab-ink/15 bg-white focus-within:border-lab-cobalt transition-colors">
          <input
            id="bd-email-compact"
            type="email"
            name="email"
            placeholder="Tu correo electrónico"
            required
            className="flex-1 min-w-0 min-h-[44px] px-2.5 py-2 text-xs bg-transparent text-lab-ink placeholder:text-lab-muted/70 outline-none"
          />
          <input type="hidden" value="1" name="embed" />
          <button
            type="submit"
            data-umami-event="newsletter-subscribe"
            data-umami-event-location="newsletter-compact"
            className="min-h-[44px] bg-lab-cobalt hover:bg-lab-ink text-white font-mono text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-md transition-colors cursor-pointer shrink-0"
          >
            Suscribirme
          </button>
        </div>
      </form>
    );
  }

  return (
    <div id="seguir" className="scroll-mt-24 max-w-2xl">
      <div className="font-mono text-lab-coral-text text-xs uppercase tracking-[0.14em] font-semibold mb-2">
        Cartas desde el jardín
      </div>
      <h2 className="text-2xl font-bold text-lab-ink mb-2 tracking-tight">
        Avances reales del laboratorio.
      </h2>
      <p className="text-lab-muted mb-5 text-[15px] leading-relaxed max-w-xl">
        Recibe nuevas herramientas abiertas, notas técnicas y aprendizajes cuando publique algo que merezca tu tiempo.
      </p>

      <form
        action="https://buttondown.email/api/emails/embed-subscribe/simonhl"
        method="post"
        target="popupwindow"
        aria-label="Suscripción a Cartas desde el jardín"
        className="flex flex-col sm:flex-row gap-2.5 max-w-lg"
      >
        <label htmlFor="bd-email" className="sr-only">
          Tu correo electrónico
        </label>
        <input
          id="bd-email"
          type="email"
          name="email"
          placeholder="Tu correo electrónico"
          required
          className="flex-1 min-h-[44px] px-4 py-2.5 bg-white border border-lab-ink/15 rounded-lg text-lab-ink placeholder:text-lab-muted/70 focus:border-lab-cobalt outline-none transition-colors text-sm"
        />
        <input type="hidden" value="1" name="embed" />
        <button
          type="submit"
          data-umami-event="newsletter-subscribe"
          data-umami-event-location="newsletter-inline"
          className="min-h-[44px] bg-lab-cobalt hover:bg-lab-ink text-white font-mono font-bold text-xs px-6 py-2.5 rounded-lg uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
        >
          Suscribirme
        </button>
      </form>
    </div>
  );
}
