import React from 'react';

export default function Newsletter() {
  return (
    <section
      id="seguir"
      className="scroll-mt-24 w-full max-w-4xl mx-auto p-8 sm:p-12 bg-blueprint-blue-deep border border-white/10 rounded-sm shadow-2xl relative overflow-hidden group text-left"
    >
      {/* Accent corner */}
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-blueprint-gold/30 group-hover:border-blueprint-gold transition-colors duration-500 pointer-events-none"></div>

      <div className="relative z-10">
        <div className="font-mono text-blueprint-gold text-xs uppercase tracking-widest mb-3">
          / Seguir el laboratorio
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-blueprint-white mb-4 tracking-tight">
          Cartas desde el jardín
        </h2>
        <p className="text-blueprint-gray mb-8 text-base sm:text-lg leading-relaxed max-w-2xl">
          Cuando lance una nueva versión de un agente, publique un artefacto
          reutilizable o saque una lección importante del laboratorio, te
          contaré qué ocurrió y qué cambió. Sin relleno ni cadencia artificial.
        </p>

        <form
          action="https://buttondown.email/api/emails/embed-subscribe/simonhl"
          method="post"
          target="popupwindow"
          className="flex flex-col sm:flex-row gap-3 max-w-2xl"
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
            className="flex-1 px-5 py-3.5 bg-blueprint-blue border border-white/20 rounded-sm text-blueprint-white placeholder:text-blueprint-gray/60 focus:border-blueprint-gold outline-none transition-all font-mono text-sm"
          />
          <input type="hidden" value="1" name="embed" />
          <button
            type="submit"
            className="bg-blueprint-gold text-blueprint-blue font-mono font-bold text-xs px-8 py-3.5 rounded-sm uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all cursor-pointer"
          >
            Suscribirme
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-wider text-blueprint-gray">
          <a
            href="/rss.xml"
            className="text-blueprint-white/80 hover:text-blueprint-gold transition-colors no-underline"
          >
            RSS
          </a>
          <span className="text-white/20" aria-hidden="true">·</span>
          <a
            href="https://www.linkedin.com/in/simonloyal/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blueprint-white/80 hover:text-blueprint-gold transition-colors no-underline"
          >
            LinkedIn
          </a>
          <span className="text-white/20" aria-hidden="true">·</span>
          <a
            href="https://x.com/SimonLoyal"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blueprint-white/80 hover:text-blueprint-gold transition-colors no-underline"
          >
            X.com
          </a>
          <span className="text-white/20" aria-hidden="true">·</span>
          <a
            href="https://bsky.app/profile/simonloyal.bsky.social"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blueprint-white/80 hover:text-blueprint-gold transition-colors no-underline"
          >
            Bluesky
          </a>
          <span className="text-white/20" aria-hidden="true">·</span>
          <a
            href="https://mastodon.social/@simonloyal"
            target="_blank"
            rel="me noopener noreferrer"
            className="text-blueprint-white/80 hover:text-blueprint-gold transition-colors no-underline"
          >
            Mastodon
          </a>
          <span className="text-white/20" aria-hidden="true">·</span>
          <a
            href="https://github.com/simonpedro33"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blueprint-white/80 hover:text-blueprint-gold transition-colors no-underline"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
