type Fits = (candidate: string) => boolean
type FitText = (fits: Fits) => string

const ELLIPSIS = '...'

let graphemeSegmenter: Intl.Segmenter | undefined

/**
 * 为一段溢出的原文创建可按实际宽度重复测量的截断函数
 * @param text 完整原文
 * @param suffixLength 优先保留的尾部字素数
 * @returns 接收候选文本宽度判定函数并返回显示文本的函数
 */
export function createTextFitter(text: string, suffixLength = 0): FitText {
    const requested = Number.isFinite(suffixLength) ? Math.max(0, Math.floor(suffixLength)) : 0
    let boundaries: number[] | undefined

    return (fits: Fits): string => {
        // 无法识别字素边界时保留原文 交给浏览器做末尾省略
        if (!text || typeof Intl === 'undefined' || typeof Intl.Segmenter !== 'function') {
            return text
        }

        if (!fits(ELLIPSIS)) {
            let dots = ELLIPSIS.slice(1)
            while (dots && !fits(dots)) {
                dots = dots.slice(1)
            }
            return dots
        }

        // 同一段文本在容器缩放时可以复用边界 也能避免切开组合音标和复合表情
        graphemeSegmenter ??= new Intl.Segmenter(undefined, { granularity: 'grapheme' })
        boundaries ??= Array.from(graphemeSegmenter.segment(text), ({ index }): number => index)
        let suffixSize = requested < boundaries.length ? requested : 0
        let suffix = suffixSize > 0 ? text.slice(boundaries[boundaries.length - suffixSize]) : ''

        // 完整尾部放不下时退回末尾省略 让文件名开头仍可辨认
        if (suffix && !fits(ELLIPSIS + suffix)) {
            suffix = ''
            suffixSize = 0
        }

        // 至少隐藏一个字素 使前缀与后缀不会重叠
        let low = 0
        let high = boundaries.length - suffixSize - 1
        while (low < high) {
            const middle = Math.ceil((low + high) / 2)
            const candidate = text.slice(0, boundaries[middle]) + ELLIPSIS + suffix
            if (fits(candidate)) {
                low = middle
            } else {
                high = middle - 1
            }
        }

        return text.slice(0, boundaries[low]) + ELLIPSIS + suffix
    }
}
