import React, { useEffect, useState } from 'react';
import { Send, MessageSquareQuote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import seedNotes from '../data/guestbook.json';
import {
  GuestNote,
  LIMITS,
  MAX_STORED_NOTES,
  loadStoredNotes,
  saveStoredNotes,
} from '../lib/guestbookStorage';

const SEED_NOTES = seedNotes as GuestNote[];

export const VowsAndGuestbook: React.FC = () => {
  const { lang, t } = useLanguage();

  // Mensagens deixadas pelos visitantes (salvas no localStorage deste navegador)
  const [storedNotes, setStoredNotes] = useState<GuestNote[]>(loadStoredNotes);
  const notes = [...storedNotes, ...SEED_NOTES];

  useEffect(() => {
    saveStoredNotes(storedNotes);
  }, [storedNotes]);

  const [authorInput, setAuthorInput] = useState('');
  const [locationInput, setLocationInput] = useState('');
  const [msgInput, setMsgInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorInput.trim() || !msgInput.trim()) return;

    setIsSubmitting(true);

    // canvas-confetti é carregado sob demanda (fora do bundle inicial)
    import('canvas-confetti').then(({ default: confetti }) =>
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#d4a359', '#F43F5E', '#FFFFFF', '#F59E0B'],
        disableForReducedMotion: true,
      })
    );

    const newNote: GuestNote = {
      id: Date.now(),
      author: authorInput.trim().slice(0, LIMITS.author),
      location:
        locationInput.trim().slice(0, LIMITS.location) ||
        (lang === 'th' ? 'บราซิล ⇄ ไทย' : 'Brasil ⇄ Tailândia'),
      text: msgInput.trim().slice(0, LIMITS.text),
      createdAt: new Date().toISOString(),
    };

    setStoredNotes((prev) => [newNote, ...prev].slice(0, MAX_STORED_NOTES));
    setAuthorInput('');
    setLocationInput('');
    setMsgInput('');
    setIsSubmitting(false);
  };

  return (
    <section id="votos" className="relative w-full py-28 px-6 text-white overflow-hidden">
      {/* Floating Golden Subtle Top Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-[#d4a359]/35 to-transparent pointer-events-none z-10" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Badge */}
        <div className="flex items-center space-x-3 mb-6">
          <span className="w-2.5 h-2.5 rotate-45 bg-[#d4a359]" />
          <span className="text-xs font-mono tracking-[0.25em] text-[#d4a359] uppercase">
            {t.vows.badge}
          </span>
          <span className="w-12 h-px bg-[#d4a359]/30" />
          <span className="text-xs font-mono text-stone-300">
            {t.vows.subBadge}
          </span>
        </div>

        {/* Section Title */}
        <div className="mb-14">
          <h2 className="font-cinzel text-3xl sm:text-5xl font-extrabold uppercase tracking-wide text-white">
            {t.vows.titleLine1} <br />
            <span className="text-gold-gradient">{t.vows.titleHighlight}</span>.
          </h2>
        </div>

        {/* Vows Side-by-Side (Vinicius & Tawan) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Vow Vinicius */}
          <div className="relative rounded-2xl bg-black/60 backdrop-blur-md border border-amber-500/40 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.6)] group hover:border-amber-400 transition-all duration-500">
            <div className="flex items-center justify-between pb-4 border-b border-[#d4a359]/20 mb-6">
              <div className="flex items-center space-x-2">
                <span className="text-xl" aria-hidden="true">🇧🇷</span>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-amber-400 font-bold">
                  {t.vows.viniciusTitle}
                </span>
              </div>
              <span className="text-[11px] font-mono text-amber-300/80">{t.vows.viniciusLocation}</span>
            </div>

            <p className="text-base sm:text-lg text-stone-100 font-serif italic leading-relaxed mb-6">
              {t.vows.viniciusText}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-[#d4a359]/15 text-xs font-mono text-stone-300/80">
              <span className="text-white font-cinzel font-bold">Vinicius Silva</span>
              <span className="text-amber-400">{t.vows.viniciusFromTo}</span>
            </div>
          </div>

          {/* Vow Tawan */}
          <div className="relative rounded-2xl bg-black/60 backdrop-blur-md border border-[#d4a359]/40 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.6)] group hover:border-[#d4a359] transition-all duration-500">
            <div className="flex items-center justify-between pb-4 border-b border-[#d4a359]/20 mb-6">
              <div className="flex items-center space-x-2">
                <span className="text-xl" aria-hidden="true">🇹🇭</span>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#d4a359] font-bold">
                  {t.vows.tawanTitle}
                </span>
              </div>
              <span className="text-[11px] font-mono text-[#d4a359]/80">{t.vows.tawanLocation}</span>
            </div>

            <p className="text-base sm:text-lg text-stone-100 font-serif italic leading-relaxed mb-6">
              {t.vows.tawanText}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-[#d4a359]/15 text-xs font-mono text-stone-300/80">
              <span className="text-white font-cinzel font-bold">Tawan Kannika</span>
              <span className="text-[#d4a359]">{t.vows.tawanFromTo}</span>
            </div>
          </div>
        </div>

        {/* Interactive Guestbook / Mural */}
        <div className="rounded-2xl bg-black/60 backdrop-blur-md border border-[#d4a359]/35 p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#d4a359]/20 mb-8">
            <div>
              <h3 className="text-lg font-cinzel font-bold text-white flex items-center gap-2">
                <MessageSquareQuote className="w-5 h-5 text-[#d4a359]" />
                {t.vows.muralTitle}
              </h3>
              <p className="text-xs text-stone-300/80 mt-1">
                {t.vows.muralSubtitle}
              </p>
            </div>
            <span aria-live="polite" className="text-xs font-mono text-[#d4a359] bg-[#1a122e] px-3.5 py-1.5 rounded-full border border-[#d4a359]/30 self-start sm:self-auto font-bold">
              {notes.length} {t.vows.registeredCount}
            </span>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-4 mb-8">
            <div className="sm:col-span-4">
              <label htmlFor="recado-nome" className="block text-[11px] font-mono text-[#d4a359] uppercase tracking-wider mb-1">
                {t.vows.nameLabel}
              </label>
              <input
                type="text"
                required
                id="recado-nome"
                maxLength={LIMITS.author}
                placeholder={t.vows.namePlaceholder}
                value={authorInput}
                onChange={(e) => setAuthorInput(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#07050a] border border-[#d4a359]/30 text-white placeholder-stone-400 text-xs focus:outline-none focus:border-[#d4a359] focus:ring-2 focus:ring-[#E5B869]/50 transition-colors"
              />
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="recado-origem" className="block text-[11px] font-mono text-[#d4a359] uppercase tracking-wider mb-1">
                {t.vows.originLabel}
              </label>
              <input
                type="text"
                id="recado-origem"
                maxLength={LIMITS.location}
                placeholder={t.vows.originPlaceholder}
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#07050a] border border-[#d4a359]/30 text-white placeholder-stone-400 text-xs focus:outline-none focus:border-[#d4a359] focus:ring-2 focus:ring-[#E5B869]/50 transition-colors"
              />
            </div>

            <div className="sm:col-span-5 flex items-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 px-6 rounded-xl bg-[#d4a359] text-[#090710] font-cinzel font-bold text-xs uppercase tracking-[0.15em] hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{t.vows.btnSubmit}</span>
              </button>
            </div>

            <div className="sm:col-span-12">
              <label htmlFor="recado-mensagem" className="block text-[11px] font-mono text-[#d4a359] uppercase tracking-wider mb-1">
                {t.vows.messageLabel}
              </label>
              <textarea
                required
                rows={2}
                id="recado-mensagem"
                maxLength={LIMITS.text}
                placeholder={t.vows.messagePlaceholder}
                value={msgInput}
                onChange={(e) => setMsgInput(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#07050a] border border-[#d4a359]/30 text-white placeholder-stone-400 text-xs focus:outline-none focus:border-[#d4a359] focus:ring-2 focus:ring-[#E5B869]/50 transition-colors resize-none"
              />
            </div>
          </form>

          {/* List of Messages */}
          <ul aria-label={t.vows.muralTitle} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {notes.map((note) => (
              <li
                key={note.id}
                className="p-5 rounded-xl bg-black/50 backdrop-blur-sm border border-[#d4a359]/25 flex flex-col justify-between hover:border-[#d4a359]/60 transition-all shadow-md"
              >
                <p className="text-xs text-stone-200/90 font-sans leading-relaxed mb-4 break-words whitespace-pre-line">
                  "{note.text}"
                </p>
                <div className="pt-3 border-t border-[#d4a359]/15 flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="text-white font-cinzel font-bold break-words min-w-0">{note.author}</span>
                  <span className="text-[#d4a359]/80 break-words min-w-0 text-right">{note.location}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
