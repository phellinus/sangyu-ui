import { expect, it, vi } from 'vitest'
import { createTextFitter } from '../helpers/createTextFitter'

const GRAPHEMES = new Intl.Segmenter(undefined, { granularity: 'grapheme' })

function fitsUnits(width: number): (candidate: string) => boolean {
    return (candidate): boolean => Array.from(GRAPHEMES.segment(candidate)).length <= width
}

it('随可用宽度改变前缀并优先保留末尾五个汉字', (): void => {
    const fit = createTextFitter('测试省略这是一段较长的文字测试成功了', 5)
    expect(fit(fitsUnits(12))).toBe('测试省略...测试成功了')
    expect(fit(fitsUnits(8))).toBe('...测试成功了')
    expect(fit(fitsUnits(7))).toBe('测试省略...')
})

it('保持组合音标与由多个码点组成的表情完整', (): void => {
    const fit = createTextFitter('🇨🇳一二三四五六👨‍👩‍👧‍👦e\u0301', 2)
    expect(fit(fitsUnits(6))).toBe('🇨🇳...👨‍👩‍👧‍👦e\u0301')
})

it('极窄容器只显示能放下的句点', (): void => {
    const fit = createTextFitter('abcdefghij', 5)
    expect(fit(fitsUnits(3))).toBe('...')
    expect(fit(fitsUnits(2))).toBe('..')
    expect(fit(fitsUnits(1))).toBe('.')
    expect(fit(fitsUnits(0))).toBe('')
})

it('尾长取整数 非法尾长或覆盖全文时使用末尾省略', (): void => {
    expect(createTextFitter('abcdefghij', 2.8)(fitsUnits(6))).toBe('a...ij')
    for (const size of [-1, Number.NaN, 10]) {
        expect(createTextFitter('abcdefghij', size)(fitsUnits(6))).toBe('abc...')
    }
})

it('根据候选文本的实际宽度决定前缀', (): void => {
    const fit = createTextFitter('WWiiiiii.txt', 4)
    const fits = (candidate: string): boolean => candidate.replaceAll('W', 'ww').length <= 10
    expect(fit(fits)).toBe('W....txt')
})

it('无字素分段能力时交给浏览器显示完整原文的末尾省略', (): void => {
    vi.stubGlobal('Intl', Object.create(Intl, { Segmenter: { value: undefined } }))
    try {
        const fit = createTextFitter('abcdefg👩‍🚀', 1)
        expect(fit(fitsUnits(5))).toBe('abcdefg👩‍🚀')
    } finally {
        vi.unstubAllGlobals()
    }
})
