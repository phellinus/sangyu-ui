import { computed, onBeforeUnmount, onMounted, onUpdated, shallowRef, watch, type ShallowRef } from 'vue'
import { createTextFitter } from '../helpers/createTextFitter'

interface TextMeasurement {
    trackRef: ShallowRef<HTMLSpanElement | null>
    sourceRef: ShallowRef<HTMLSpanElement | null>
    probeRef: ShallowRef<HTMLSpanElement | null>
    clipped: Readonly<ShallowRef<string | null>>
}

/**
 * 根据容器可用宽度和当前字体测量单行文本
 * @param getText 读取响应式原文
 * @param getSuffixLength 读取优先保留的尾部字素数
 * @returns 模板中的三个测量节点与截断文本 原文可完整显示时结果为空值
 */
export function useEllipseText(getText: () => string, getSuffixLength: () => number | undefined): TextMeasurement {
    const trackRef = shallowRef<HTMLSpanElement | null>(null)
    const sourceRef = shallowRef<HTMLSpanElement | null>(null)
    const probeRef = shallowRef<HTMLSpanElement | null>(null)
    const clipped = shallowRef<string | null>(null)
    const fitter = computed((): ReturnType<typeof createTextFitter> => createTextFitter(getText(), getSuffixLength()))
    let observer: ResizeObserver | undefined

    function measure(): void {
        const track = trackRef.value
        const source = sourceRef.value
        const probe = probeRef.value
        if (!track || !source || !probe) {
            return
        }

        const width = track.getBoundingClientRect().width
        if (source.getBoundingClientRect().width <= width) {
            clipped.value = null
            return
        }

        // 整段候选文本继承真实字体 排版结果包含字距和连字的影响
        clipped.value = fitter.value((candidate): boolean => {
            probe.textContent = candidate
            return probe.getBoundingClientRect().width <= width
        })
    }

    watch(fitter, measure, { flush: 'post' })

    onMounted((): void => {
        measure()
        document.fonts?.addEventListener('loadingdone', measure)
        if (typeof ResizeObserver === 'undefined') {
            window.addEventListener('resize', measure)
        } else if (trackRef.value && sourceRef.value) {
            // 探针在每次二分测量时都会改变宽度 仅观察稳定的行宽和原文节点
            observer = new ResizeObserver(measure)
            observer.observe(trackRef.value)
            observer.observe(sourceRef.value)
        }
    })

    onUpdated((): void => {
        // 旧浏览器无法观察行宽变化 属性更新也可能改变最大宽度
        if (!observer) {
            measure()
        }
    })

    onBeforeUnmount((): void => {
        observer?.disconnect()
        window.removeEventListener('resize', measure)
        document.fonts?.removeEventListener('loadingdone', measure)
    })

    return {
        trackRef,
        sourceRef,
        probeRef,
        clipped,
    }
}
