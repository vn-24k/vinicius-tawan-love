// Persistência local (localStorage) das mensagens deixadas no mural de recados.
// As mensagens ficam salvas apenas no navegador de quem escreveu.

export interface GuestNote {
  id: number;
  author: string;
  location: string;
  text: string;
  /** Data de criação em ISO 8601 (ausente nas mensagens iniciais) */
  createdAt?: string;
}

const STORAGE_KEY = 'vt_guestbook_notes_v1';
export const MAX_STORED_NOTES = 50;
export const LIMITS = { author: 60, location: 60, text: 500 } as const;

const isValidNote = (value: unknown): value is GuestNote => {
  if (!value || typeof value !== 'object') return false;
  const n = value as Record<string, unknown>;
  return (
    typeof n.id === 'number' &&
    typeof n.author === 'string' &&
    typeof n.location === 'string' &&
    typeof n.text === 'string' &&
    n.author.trim().length > 0 &&
    n.text.trim().length > 0
  );
};

const sanitize = (n: GuestNote): GuestNote => ({
  id: n.id,
  author: n.author.slice(0, LIMITS.author),
  location: n.location.slice(0, LIMITS.location),
  text: n.text.slice(0, LIMITS.text),
  createdAt: typeof n.createdAt === 'string' ? n.createdAt : undefined,
});

/** Lê as mensagens salvas, ignorando dados corrompidos ou inválidos. */
export function loadStoredNotes(): GuestNote[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidNote).map(sanitize).slice(0, MAX_STORED_NOTES);
  } catch {
    return [];
  }
}

/** Salva as mensagens (mais recentes primeiro), respeitando o limite máximo. */
export function saveStoredNotes(notes: GuestNote[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes.slice(0, MAX_STORED_NOTES)));
  } catch {
    // Armazenamento cheio ou bloqueado: a mensagem continua visível nesta sessão
  }
}
