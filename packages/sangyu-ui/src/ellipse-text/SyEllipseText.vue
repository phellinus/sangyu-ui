<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import type { CSSProperties } from 'vue'
import { useTooltipVisible } from '../tooltip/composables/useTooltipVisible'
import EllipseTextTooltip from './components/EllipseTextTooltip.vue'
import { useEllipseText } from './composables/useEllipseText'
import type { EllipseTextProps } from './EllipseText.type'
import './style/index.less'

/** 在一行内按可用宽度展示文本并提供全文提示 */
defineOptions({ name: 'SyEllipseText' })

const props = withDefaults(defineProps<EllipseTextProps>(), {
    suffixLength: 0,
    showTooltip: true,
})
const { trackRef, sourceRef, probeRef, clipped } = useEllipseText(
    (): string => props.text,
    (): number => props.suffixLength,
)
const rootStyle = computed((): CSSProperties | undefined => {
    const width = props.maxWidth
    if (typeof width === 'number' && Number.isFinite(width)) {
        return { '--sy-ellipse-text-max-width': `${Math.max(0, width)}px` }
    }
    if (typeof width === 'string' && width.trim()) {
        return { '--sy-ellipse-text-max-width': width }
    }
    return undefined
})
const anchor = ref<HTMLElement | null>(null)
const tooltipId = useId()
const enabled = computed((): boolean => props.showTooltip && clipped.value !== null)
const { visible, show, hide, scheduleHide } = useTooltipVisible()
let focused = false
let hovered: 'text' | 'tooltip' | undefined

function enter(target: 'text' | 'tooltip'): void {
    hovered = target
    if (enabled.value) {
        show()
    }
}

function leave(): void {
    hovered = undefined
    // 给指针从文本移入浮层留出时间，键盘焦点仍在时保持可见
    if (!focused && visible.value) {
        scheduleHide()
    }
}

function focus(): void {
    focused = true
    if (enabled.value) {
        show()
    }
}

function blur(): void {
    focused = false
    if (!hovered) {
        hide()
    }
}

function dismiss(): void {
    // 移除指针下的浮层时浏览器不会再向它派发离开事件
    if (hovered === 'tooltip') {
        hovered = undefined
    }
    hide()
}

watch(enabled, (available): void => {
    if (!available) {
        dismiss()
    } else if (focused || hovered) {
        show()
    }
})
</script>

<template>
    <span class="sy-ellipse-text" :style="rootStyle">
        <span ref="trackRef" class="sy-ellipse-text__track" aria-hidden="true">
            <span ref="sourceRef" class="sy-ellipse-text__source">{{ text }}</span>
            <span ref="probeRef" class="sy-ellipse-text__probe" />
        </span>
        <span
            ref="anchor"
            class="sy-ellipse-text__content"
            :tabindex="enabled ? 0 : undefined"
            :aria-describedby="enabled && visible ? tooltipId : undefined"
            @mouseenter="enter('text')"
            @mouseleave="leave"
            @focus="focus"
            @blur="blur"
        >
            <template v-if="clipped !== null && clipped !== text">
                <span class="sy-ellipse-text__sr">{{ text }}</span>
                <span aria-hidden="true">{{ clipped }}</span>
            </template>
            <template v-else>{{ text }}</template>
        </span>
        <EllipseTextTooltip
            v-if="enabled && visible && anchor"
            :id="tooltipId"
            :anchor="anchor"
            :text="text"
            :placement="tooltipPlacement"
            @enter="enter('tooltip')"
            @leave="leave"
            @dismiss="dismiss"
        />
    </span>
</template>
