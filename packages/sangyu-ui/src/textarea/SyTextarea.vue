<template>
	<div :class="[c(), attrs.class]" :style="attrs.style">
		<textarea
			v-bind="getControlAttrs()"
			:id="props.id"
			ref="textarea"
			v-model="model"
			:class="c(ce('control'))"
			:style="{ resize: props.resize }"
			:name="props.name"
			:placeholder="props.placeholder"
			:rows="props.rows"
			:maxlength="props.maxlength"
			:minlength="props.minlength"
			:disabled="disabled"
			:readonly="props.readonly"
		></textarea>

		<span v-if="props.showCount" :id="countId" :class="c(ce('count'))">
			{{ countText }}
		</span>
	</div>
</template>

<script setup lang="ts">
import { computed, mergeProps, nextTick, useAttrs, useId, useTemplateRef } from 'vue';

import { useClassnames } from '@sangyu-ui/utils';

import { useFormItemContext } from '../form/composable/useFormItemContext';
import { mergeAriaIds, resolveAriaInvalid } from '../form/utils/aria';

import type { SyTextareaInstance, TextareaEmits, TextareaProps } from './Textarea.type';

import './style/index.less';

defineOptions({
	name: 'SyTextarea',
	inheritAttrs: false,
});

const DEFAULT_ROWS = 3;

const props = withDefaults(defineProps<TextareaProps>(), {
	modelValue: '',
	rows: DEFAULT_ROWS,
	resize: 'vertical',
});
const emit = defineEmits<TextareaEmits>();

const { c, ce } = useClassnames('textarea');
const attrs = useAttrs();
const formItem = useFormItemContext();
const textareaRef = useTemplateRef<HTMLTextAreaElement>('textarea');
const countId = `sy-textarea-${useId()}-count`;

const disabled = computed((): boolean => Boolean(props.disabled || formItem?.disabled.value));
const viewValue = computed((): string => {
	// textarea 会把 CRLF 和 CR 转成 LF，计数需要与原生控件使用同一份文本
	return props.modelValue.replace(/\r\n?/g, '\n');
});

const model = computed<string>({
	get: (): string => viewValue.value,
	set: (value: string): void => {
		if (disabled.value || props.readonly) {
			return;
		}

		emit('update:modelValue', value);

		// 父层有机会拒绝或转换输入，等父层渲染完成后再同步显示值
		void nextTick(syncNativeValue);
	},
});

const countText = computed((): string => {
	const length = viewValue.value.length;

	if (props.maxlength === undefined) {
		return String(length);
	}

	return `${length} / ${props.maxlength}`;
});

function syncNativeValue(): void {
	const textarea = textareaRef.value;

	if (textarea && textarea.value !== viewValue.value) {
		textarea.value = viewValue.value;
	}
}

function getControlAttrs(): Record<string, unknown> {
	const {
		class: _class,
		style: _style,
		value: _value,
		defaultValue: _defaultValue,
		'default-value': _kebabDefaultValue,
		...nativeAttrs
	} = attrs;
	const explicitAttrs = props.textareaAttrs ?? {};
	const merged = mergeProps(nativeAttrs, explicitAttrs);

	return {
		...merged,
		'aria-invalid': resolveAriaInvalid(merged['aria-invalid'], formItem?.ariaInvalid.value),
		'aria-describedby': mergeAriaIds(
			nativeAttrs['aria-describedby'],
			explicitAttrs['aria-describedby'],
			formItem?.ariaDescribedby.value,
			props.showCount ? countId : undefined,
		),
	};
}

function focus(): void {
	textareaRef.value?.focus();
}

function blur(): void {
	textareaRef.value?.blur();
}

function select(): void {
	textareaRef.value?.select();
}

defineExpose<SyTextareaInstance>({
	focus,
	blur,
	select,
});
</script>
