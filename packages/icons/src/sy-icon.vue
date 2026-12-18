<template>
	<component :is="resolvedIcon" v-if="resolvedIcon" v-bind="mergedAttrs" />
	<span v-else class="sy-icon sy-icon--placeholder" :style="iconStyle">
		<slot />
	</span>
</template>

<script setup lang="ts">
import type { Component, CSSProperties, PropType, StyleValue } from 'vue';
import { computed, useAttrs, watchEffect } from 'vue';
import { getIconComponent } from './registry';
import { getColor } from '@sangyu-ui/utils';

declare const __DEV__: boolean | undefined;

defineOptions({
	name: 'SyIcon',
	inheritAttrs: false,
});

type IconComponent = Component;

const props = defineProps({
	name: {
		type: String,
		default: '',
	},
	component: {
		type: Object as PropType<IconComponent | null>,
		default: null,
	},
	size: {
		type: [String, Number],
		default: '1em',
	},
	color: {
		type: String,
		default: undefined,
	},
	strokeWidth: {
		type: Number,
		default: undefined,
	},
	spin: {
		type: Boolean,
		default: false,
	},
});

const attrs = useAttrs();

// 明确默认插槽类型以生成稳定的声明文件
defineSlots<{
	default?: () => unknown;
}>();

const normalizedSize = computed((): string => {
	const size = String(props.size).trim();
	// 数字字符串在插槽的 HTML 根元素上也需要显式的像素单位
	if (/^(?:\d+\.?\d*|\.\d+)$/.test(size)) {
		return `${size}px`;
	}

	return size || '1em';
});

const iconStyle = computed((): CSSProperties => {
	const size = normalizedSize.value;
	// 字体相对长度只在字号上换算一次，百分比宽高仍由外层容器决定
	const boxSize = size.includes('%') ? size : '1em';
	const style: CSSProperties = {
		fontSize: size,
		width: boxSize,
		height: boxSize,
	};

	if (props.color) {
		style.color = getColor(props.color);
	}

	return style;
});

const resolvedIcon = computed<IconComponent | undefined>(() => {
	if (props.component) {
		return props.component;
	}

	if (!props.name) {
		return undefined;
	}

	return getIconComponent(props.name);
});

const isDev = typeof __DEV__ !== 'undefined' ? __DEV__ : false;

watchEffect(() => {
	if (isDev && props.name && !resolvedIcon.value) {
		console.warn(`[SyIcon] icon "${props.name}" was not found in the registry.`);
	}
});

const mergedAttrs = computed(() => {
	const { class: classAttr, style: styleAttr, strokeWidth, 'stroke-width': strokeWidthKebab, ...restAttrs } = attrs;
	const styleList: StyleValue[] = [];

	if (styleAttr) {
		styleList.push(styleAttr as StyleValue);
	}

	styleList.push(iconStyle.value);

	const resolvedStrokeWidth =
		props.strokeWidth ??
		(strokeWidth as number | string | undefined) ??
		(strokeWidthKebab as number | string | undefined);

	return {
		...restAttrs,
		class: ['sy-icon', classAttr, props.spin ? 'sy-icon--spin' : null],
		style: styleList.length === 1 ? styleList[0] : styleList,
		...(resolvedStrokeWidth !== undefined ? { 'stroke-width': resolvedStrokeWidth } : {}),
	};
});
</script>
