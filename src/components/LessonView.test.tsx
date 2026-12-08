import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LESSONS } from '../data/lessons'
import { LessonView } from './LessonView'
import { RichText } from './RichText'

describe('RichText', () => {
  it('cifrão de dinheiro seguido de espaço é texto, não fórmula', () => {
    const { container } = render(
      <p>
        <RichText text={String.raw`Um produto de R$ 200 sobe 20% e cai 20%. $200 \cdot 1{,}2 \cdot 0{,}8 = 192$ Pronto.`} />
      </p>,
    )
    expect(container.textContent).toContain('R$ 200 sobe 20% e cai 20%.')
    expect(container.textContent).toContain('Pronto.')
    expect(container.querySelectorAll('.katex')).toHaveLength(1)
    expect(container.textContent).not.toContain('\\cdot')
  })

  it('fórmula dentro de negrito também é desenhada', () => {
    const { container } = render(<RichText text={String.raw`Veja a **linha $i$** e a **coluna $j$** da matriz.`} />)
    expect(container.querySelectorAll('strong .katex')).toHaveLength(2)
    expect(container.textContent).not.toContain('$')
  })

  it('negrito e fórmulas curtas funcionam juntos', () => {
    const { container } = render(<RichText text={'O valor de $x$ é **importante** e custa R$ 5,00.'} />)
    expect(container.querySelector('strong')?.textContent).toBe('importante')
    expect(container.querySelectorAll('.katex')).toHaveLength(1)
    expect(container.textContent).toContain('R$ 5,00.')
  })
})

describe('itálico', () => {
  it('*texto* vira itálico, sem sobrar asterisco, e convive com o negrito', () => {
    const { container } = render(<RichText text={'O livro é *hers*, e **não *her* book**.'} />)
    expect([...container.querySelectorAll('em')].map((e) => e.textContent)).toEqual(['hers', 'her'])
    expect(container.querySelector('strong')?.textContent).toBe('não her book')
    expect(container.textContent).not.toContain('*')
  })

  it('frase em itálico pode ter uma palavra em negrito dentro', () => {
    const { container } = render(<RichText text={"Veja: *I'm looking forward to **seeing** you.*"} />)
    expect(container.querySelector('em strong')?.textContent).toBe('seeing')
    expect(container.textContent).toBe("Veja: I'm looking forward to seeing you.")
  })

  it('asterisco solto, com espaço em volta, continua sendo texto', () => {
    const { container } = render(<RichText text={'Em planilhas, 2 * 3 * 4 = 24.'} />)
    expect(container.querySelector('em')).toBeNull()
    expect(container.textContent).toBe('Em planilhas, 2 * 3 * 4 = 24.')
  })
})

describe('todas as aulas', () => {
  it('não mostram marcas de itálico ou negrito como asteriscos soltos', () => {
    for (const lesson of LESSONS) {
      const { container, unmount } = render(<LessonView blocks={lesson.blocks} />)
      const clone = container.cloneNode(true) as HTMLElement
      for (const k of clone.querySelectorAll('.katex')) k.remove()
      expect(clone.textContent, `${lesson.slug}: asterisco visível`).not.toMatch(/\*(?![\s*])[^*]*[^\s*]\*|\*\*/)
      unmount()
    }
  })

  it('renderizam sem sobras de LaTeX cru nem fórmulas quebradas', () => {
    for (const lesson of LESSONS) {
      const { container, unmount } = render(<LessonView blocks={lesson.blocks} />)
      const text = container.textContent ?? ''
      expect(text, `${lesson.slug}: comando LaTeX visível`).not.toMatch(/\\[a-zA-Z]+/)
      expect(text, `${lesson.slug}: chaves de LaTeX visíveis`).not.toContain('{,}')
      // um "$" só pode sobrar em valores em reais, como "R$ 200"
      expect(text.replace(/R\$/g, ''), `${lesson.slug}: "$" sobrando (fórmula mal fechada)`).not.toContain('$')
      expect(container.querySelector('.katex-error'), `${lesson.slug}: erro do KaTeX`).toBeNull()
      unmount()
    }
  })
})
