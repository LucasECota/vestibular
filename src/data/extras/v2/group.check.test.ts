import { describe, expect, it } from 'vitest'
import type { Exercise } from '../../exercises'
import type { Block } from '../../../domain/lesson'
import { GROUPS, NEEDS } from './needs'
import { similarity, SIMILARITY_LIMIT } from './similarity'

/**
 * Checagem de um grupo da versão 2, usada pelos subagentes enquanto escrevem:
 *   GROUP=g03 npx vitest run src/data/extras/v2/group.check.test.ts
 * Importa só o arquivo do grupo (não quebra se outro grupo estiver no meio da escrita).
 */
declare const process: { env: Record<string, string | undefined> }
const GROUP = process.env.GROUP
const LETTERS = ['A', 'B', 'C', 'D']

describe.skipIf(!GROUP)(`grupo ${GROUP} da versão 2`, () => {
  it('tem as tarefas certas, com as quantidades por nível e questões bem formadas', async () => {
    const mod = (await import(/* @vite-ignore */ `./${GROUP}.ts`)) as Record<string, Record<string, Exercise[]>>
    const set = Object.values(mod)[0]
    expect(Object.keys(set).sort()).toEqual([...GROUPS[GROUP!]].sort())
    for (const [slug, list] of Object.entries(set)) {
      const count = { facil: 0, media: 0, dificil: 0 }
      for (const e of list) count[e.difficulty ?? 'facil'] += 1
      expect(count, `${slug}: quantidade por nível`).toEqual(NEEDS[slug])
      expect(new Set(list.map((e) => e.id)).size, `${slug}: ids repetidos`).toBe(list.length)
      const letters = [0, 0, 0, 0]
      for (const e of list) {
        expect(e.id.startsWith(`les-${slug}-v2-`), e.id).toBe(true)
        expect(e.difficulty, `${e.id}: sem nível`).toBeDefined()
        expect(e.subject, e.id).toBe(slug.split('-')[0])
        expect(e.options, e.id).toHaveLength(4)
        expect(new Set(e.options.map((o) => o.trim().toLowerCase().replace(/\s+/g, ' '))).size, `${e.id}: alternativas repetidas`).toBe(4)
        for (const o of e.options) expect(o.trim().length, `${e.id}: alternativa vazia`).toBeGreaterThan(0)
        expect(e.statement.length, `${e.id}: enunciado curto`).toBeGreaterThan(20)
        expect(e.explanation?.startsWith(`Resposta ${LETTERS[e.answer]}`), `${e.id}: explicação não começa com "Resposta ${LETTERS[e.answer]}"`).toBe(true)
        for (const t of [e.statement, ...e.options]) {
          expect(t.includes('$') && !t.includes('R$'), `${e.id}: use Unicode, não $...$, nas questões`).toBe(false)
          expect(t.includes('**'), `${e.id}: sem negrito nas questões`).toBe(false)
        }
        letters[e.answer] += 1
      }
      expect(Math.max(...letters), `${slug}: gabarito concentrado em uma letra`).toBeLessThanOrEqual(Math.ceil(list.length / 2))
      for (let i = 0; i < list.length; i++)
        for (let j = i + 1; j < list.length; j++) {
          const s = similarity(list[i].statement, list[j].statement)
          expect(s, `${list[i].id} e ${list[j].id} parecem repetidas (${s.toFixed(2)})`).toBeLessThan(SIMILARITY_LIMIT)
        }
    }
  })

  it('os complementos de aula do grupo são blocos válidos e só de tarefas do grupo', async () => {
    const mod = (await import(/* @vite-ignore */ `../../lessons/additions/v2/${GROUP}.ts`)) as Record<string, Record<string, Block[]>>
    const add = Object.values(mod)[0]
    for (const [slug, blocks] of Object.entries(add)) {
      expect(GROUPS[GROUP!], `complemento de ${slug} fora do grupo`).toContain(slug)
      for (const b of blocks) expect(['h', 'p', 'list', 'math', 'table', 'callout']).toContain(b.type)
    }
  })
})
