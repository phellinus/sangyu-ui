<script setup lang="ts">
import {
	computed,
	inject,
	onBeforeUnmount,
	onMounted,
	ref,
	useTemplateRef,
	watch,
	watchEffect,
	type CSSProperties,
} from 'vue';
import type { Placement } from '@floating-ui/vue';
import { getThemeScopeProps, themeContextKey } from '../../theme/context';
import { useTooltipFloating } from '../../tooltip/composables';
import { getArrowStyle } from '../../tooltip/helpers';
import type { PopoverProps } from '../Popover.type';
import { POPOVER_ARROW_HALF } from '../constants';

const props = defineProps<{
	anchor: HTMLElement;
	panelId: string;
	label: string;
	placement: Placement;
	showArrow: boolean;
	popupContainer?: PopoverProps['popupContainer'];
	customStyle?: PopoverProps['customStyle'];
}>();
const emit = defineEmits<{
	dismiss: [];
	restoreFocus: [];
}>();
const theme = inject(themeContextKey, null);
const scope = computed(() => getThemeScopeProps(theme));
const panel = useTemplateRef<HTMLElement>('panel');
const { reference, floating, floatingArrow, floatingStyles, middlewareData, resolvedPlacement, update } =
	useTooltipFloating(
		{
			get placement(): Placement {
				return props.placement;
			},
			get showArrow(): boolean {
				return props.showArrow;
			},
			arrowSize: POPOVER_ARROW_HALF,
		},
		ref(true),
	);
watchEffect((): void => {
	reference.value = props.anchor;
});
// 重新显示箭头时，需要等模板引用就绪后再定位
watch(floatingArrow, update, { flush: 'post' });

const arrowStyle = computed(
	(): CSSProperties => ({
		...getArrowStyle(middlewareData.value, resolvedPlacement.value, POPOVER_ARROW_HALF),
		width: `${POPOVER_ARROW_HALF * 2}px`,
		height: `${POPOVER_ARROW_HALF * 2}px`,
	}),
);

function focus(): void {
	panel.value?.focus({ preventScroll: true });
}
function hasFocus(): boolean {
	return panel.value?.matches(':focus-within') ?? false;
}
defineExpose({ focus, hasFocus });

let outside = false;
function dismissOutside(event: Event): void {
	const path = event.composedPath();
	outside = !path.includes(props.anchor) && !!floating.value && !path.includes(floating.value);
	if (outside) {
		emit('dismiss');
	}
}
function escape(event: KeyboardEvent): void {
	if (event.key !== 'Escape' || event.defaultPrevented) {
		return;
	}
	const path = event.composedPath();
	const ownsKeyboard = path.includes(props.anchor) || (floating.value && path.includes(floating.value));
	if (ownsKeyboard || props.anchor.matches(':hover') || floating.value?.matches(':hover')) {
		event.preventDefault();
		emit('dismiss');
	}
}
const doc = props.anchor.ownerDocument;
onMounted((): void => {
	doc.addEventListener('pointerdown', dismissOutside, true);
	doc.addEventListener('focusin', dismissOutside, true);
	doc.addEventListener('keydown', escape);
});
onBeforeUnmount((): void => {
	doc.removeEventListener('pointerdown', dismissOutside, true);
	doc.removeEventListener('focusin', dismissOutside, true);
	doc.removeEventListener('keydown', escape);
	if (!outside && hasFocus() && props.anchor.isConnected) {
		emit('restoreFocus');
	}
});
</script>

<template>
	<Teleport :to="popupContainer ?? doc.body">
		<div ref="floating" v-bind="scope" class="sy-popover-layer" :style="floatingStyles">
			<div
				:id="panelId"
				ref="panel"
				v-bind="$attrs"
				class="sy-popover"
				role="dialog"
				tabindex="-1"
				:aria-labelledby="$slots.title ? panelId + '-title' : undefined"
				:aria-label="$slots.title ? undefined : label"
				:style="customStyle"
			>
				<span
					v-if="showArrow"
					ref="floatingArrow"
					class="sy-popover-arrow"
					aria-hidden="true"
					:style="arrowStyle"
				/>
				<div v-if="$slots.title" :id="panelId + '-title'" class="sy-popover-title"><slot name="title" /></div>
				<div><slot /></div>
			</div>
		</div>
	</Teleport>
</template>
