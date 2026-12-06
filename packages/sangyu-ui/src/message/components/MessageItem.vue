<script setup lang="ts">
import { computed, shallowRef } from 'vue';
import { SyIcon } from '@sangyu-ui/icons';
import { getThemeScopeProps } from '../../theme/context';
import { useMessageTimer } from '../composables/useMessageTimer';
import { MESSAGE_ICONS } from '../constants';
import type { MessageRecord } from '../Message.type';

/**
 * 渲染一条提示并处理该条目的计时与交互
 */
defineOptions({ name: 'SyMessageItem' });

const props = defineProps<{ item: MessageRecord }>();
const emit = defineEmits<{ close: [] }>();
const hovered = shallowRef(false);
const focused = shallowRef(false);
const themeScope = computed((): ReturnType<typeof getThemeScopeProps> => getThemeScopeProps(props.item.theme));
const iconName = computed((): string => MESSAGE_ICONS[props.item.type]);
const paused = computed((): boolean => focused.value || (hovered.value && props.item.resetOnHover === true));

useMessageTimer(
	(): number => props.item.duration,
	(): number => props.item.timerRevision,
	(): boolean => paused.value,
	(): void => emit('close'),
);
</script>

<template>
	<div
		class="sy-message"
		:data-type="item.type"
		v-bind="themeScope"
		@mouseenter="hovered = true"
		@mouseleave="hovered = false"
		@focusin="focused = true"
		@focusout="focused = false"
	>
		<span v-if="item.showIcon !== false && (item.icon || iconName)" class="sy-message__icon" aria-hidden="true">
			<component :is="item.icon" v-if="item.icon" />
			<SyIcon v-else :name="iconName" :spin="item.type === 'loading'" />
		</span>
		<div class="sy-message__content" :role="item.type === 'error' ? 'alert' : 'status'" aria-atomic="true">
			<template v-if="typeof item.content === 'string'">{{ item.content }}</template>
			<component :is="item.content" v-else />
		</div>
		<button
			v-if="item.closable"
			class="sy-message__close"
			type="button"
			aria-label="关闭提示"
			@click="emit('close')"
		>
			<SyIcon name="close-small" aria-hidden="true" />
		</button>
	</div>
</template>
