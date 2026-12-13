<script lang="ts" setup>
import type { Placement } from '@floating-ui/vue';
import { computed, inject, onBeforeUnmount, onMounted, ref, watchEffect, type CSSProperties } from 'vue';
import { getThemeScopeProps, themeContextKey } from '../../theme/context';
import { useTooltipFloating } from '../../tooltip/composables';
import { getArrowStyle } from '../../tooltip/helpers';
import { POPCONFIRM_ARROW_SIZE } from '../constants';
import type { PopconfirmProps } from '../Popconfirm.type';

/** 为当前触发器定位面板并管理打开期间的焦点 */
defineOptions({ name: 'PopconfirmLayer' });

const props = defineProps<{
	anchor: HTMLElement;
	panelId: string;
	placement: Placement;
	customStyle?: PopconfirmProps['customStyle'];
	popupContainer?: PopconfirmProps['popupContainer'];
}>();

const emit = defineEmits<{ dismiss: [] }>();
const theme = inject(themeContextKey, null);
const scope = computed(() => getThemeScopeProps(theme));
const halfSize = POPCONFIRM_ARROW_SIZE / 2;
const { reference, floating, floatingArrow, floatingStyles, middlewareData, resolvedPlacement } = useTooltipFloating(
	{
		get placement(): Placement {
			return props.placement;
		},
		arrowSize: halfSize,
	},
	ref(true),
);

watchEffect((): void => {
	reference.value = props.anchor;
});
const arrowStyle = computed(
	(): CSSProperties => ({
		...getArrowStyle(middlewareData.value, resolvedPlacement.value, halfSize),
		width: `${POPCONFIRM_ARROW_SIZE}px`,
		height: `${POPCONFIRM_ARROW_SIZE}px`,
	}),
);

const doc = props.anchor.ownerDocument;
let restoreFocus = true;

/**
 * 处理外部点击关闭事件
 * @param event
 */
const dismissOutside = (event: Event): void => {
	const path = event.composedPath();
	if (!floating.value || path.includes(floating.value) || path.includes(props.anchor)) {
		restoreFocus = true;
		return;
	}
	if (event.type === 'pointerdown' || restoreFocus) {
		restoreFocus = false;
		emit('dismiss');
	}
};

onMounted((): void => {
	floating.value?.querySelector<HTMLElement>('[data-sy-popconfirm-cancel]')?.focus();
	doc.addEventListener('pointerdown', dismissOutside, true);
	doc.addEventListener('focusin', dismissOutside, true);
});
onBeforeUnmount((): void => {
	doc.removeEventListener('pointerdown', dismissOutside, true);
	doc.removeEventListener('focusin', dismissOutside, true);
	const focusInPanel = floating.value?.contains(doc.activeElement) || doc.activeElement === doc.body;
	if (restoreFocus && props.anchor.isConnected && focusInPanel) {
		props.anchor.focus();
	}
});
</script>

<template>
	<Teleport :to="popupContainer ?? doc.body">
		<div ref="floating" class="sy-popconfirm-layer" v-bind="scope" :style="floatingStyles">
			<div
				:id="panelId"
				class="sy-popconfirm"
				role="dialog"
				:aria-labelledby="panelId + '-label'"
				:style="customStyle"
				@keydown.esc.stop.prevent="emit('dismiss')"
			>
				<span ref="floatingArrow" class="sy-popconfirm-arrow" :style="arrowStyle" aria-hidden="true" />
				<slot />
			</div>
		</div>
	</Teleport>
</template>
