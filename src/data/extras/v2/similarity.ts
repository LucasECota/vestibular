/** Ferramentas para achar questões repetidas ou quase iguais. */
export const normalize = (s: string): string =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()

const tokens = (s: string): Set<string> => new Set(normalize(s).split(' ').filter((w) => w.length > 0))

/** Semelhança de Jaccard entre os conjuntos de palavras e números de dois textos (0 a 1). */
export const similarity = (a: string, b: string): number => {
  const ta = tokens(a)
  const tb = tokens(b)
  let inter = 0
  for (const w of ta) if (tb.has(w)) inter += 1
  const union = ta.size + tb.size - inter
  return union === 0 ? 1 : inter / union
}

/** Limite acima do qual duas questões da mesma tarefa são consideradas repetidas. */
export const SIMILARITY_LIMIT = 0.8
