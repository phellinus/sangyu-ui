<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watchEffect } from 'vue'
import { getThemeScopeProps, useTheme } from '../../theme/context'
import { TooltipContent } from '../../tooltip/components'
import { useTooltipFloating } from '../../tooltip/composables'
import { DEFAULT_TOOLTIP_ARROW_SIZE } from '../../tooltip/constants'
import { getArrowStyle } from '../../tooltip/helpers'
import type { TooltipProps } from '../../tooltip/Tooltip.type'
import '../../tooltip/style/index.less'

/** 将全文浮层挂载到触发元素所在的文档并保留主题 */
defineOptions({ name: 'EllipseTextTooltip' })

const props = defineProps<{
    id: string
    anchor: HTMLElement
    text: string
    placement?: TooltipProps['placement']
}>()
const emit = defineEmits<{
    enter: []
    leave: []
    dismiss: []
}>()
const theme = useTheme()
const scope = computed(() => getThemeScopeProps(theme))
const arrowSize = computed((): number => {
    const value = Number.parseFloat(theme.variables.value['--sy-tooltip-arrow-size'])
    return Number.isFinite(value) ? value : DEFAULT_TOOLTIP_ARROW_SIZE
})
// 浮层仅在打开期间挂载，定位订阅也随之释放
const floating = useTooltipFloating(
    {
        get placement(): TooltipProps['placement'] {
            return props.placement
        },
        get arrowSize(): number {
            return arrowSize.value
        },
    },
    ref(true),
)
watchEffect((): void => {
    floating.reference.value = props.anchor
})
const { resolvedPlacement, floatingStyles } = floating
const arrowStyle = computed(() =>
    getArrowStyle(floating.middlewareData.value, resolvedPlacement.value, arrowSize.value),
)
const ownerDocument = props.anchor.ownerDocument

function dismissOnEscape(event: KeyboardEvent): void {
    // 指针打开浮层时，键盘焦点可能仍在文档中的其他元素上
    if (event.key === 'Escape') {
        emit('dismiss')
    }
}

onMounted((): void => ownerDocument.addEventListener('keydown', dismissOnEscape))
onBeforeUnmount((): void => ownerDocument.removeEventListener('keydown', dismissOnEscape))
</script>

<template>
    <Teleport :to="ownerDocument.body">
        <TooltipContent
            :id="id"
            v-bind="scope"
            class="sy-ellipse-text__tooltip"
            :content="text"
            :placement="resolvedPlacement"
            :floating-ref="floating.floating"
            :arrow-ref="floating.floatingArrow"
            :floating-style="floatingStyles"
            :arrow-size="arrowSize"
            :arrow-style="arrowStyle"
            @mouseenter="emit('enter')"
            @mouseleave="emit('leave')"
        />
    </Teleport>
</template>
