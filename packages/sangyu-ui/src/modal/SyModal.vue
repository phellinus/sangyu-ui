<script setup lang="ts">
import { computed, inject, onMounted, shallowRef, useId } from 'vue';
import { SyIcon } from '@sangyu-ui/icons';
import { SyButton } from '../button';
import { getThemeScopeProps, themeContextKey } from '../theme/context';
import type { ModalEmits, ModalProps, ModalSlots } from './Modal.type';
import { useModalLayer } from './composables/useModalLayer';
import './style/index.less';

/**
 * 展示由父组件控制显隐的模态对话框
 */
defineOptions({ name: 'SyModal', inheritAttrs: false });
const props = withDefaults(defineProps<ModalProps>(), {
	okText: '确定',
	cancelText: '取消',
	confirmLoading: false,
	closable: true,
	maskClosable: true,
	escToExit: true,
	footer: true,
});
const emit = defineEmits<ModalEmits>();
defineSlots<ModalSlots>();

const mounted = shallowRef(false);
const panel = shallowRef<HTMLElement>();
const titleId = useId();
const theme = inject(themeContextKey, null);
// 面板移动到 body 后，通过项目的主题作用域恢复最近一层 Provider 的变量
const themeScope = computed(() => getThemeScopeProps(theme));

function ok(): void {
	if (props.visible && !props.confirmLoading) {
		emit('ok');
	}
}

function cancel(): void {
	if (props.visible && !props.confirmLoading) {
		emit('cancel');
		emit('update:visible', false);
	}
}

function onMaskClick(): void {
	if (props.maskClosable) {
		cancel();
	}
}

useModalLayer(panel, (): boolean => props.escToExit && !props.confirmLoading, cancel);
onMounted((): void => {
	mounted.value = true;
});
</script>

<template>
	<Teleport v-if="mounted && visible" to="body">
		<div v-bind="themeScope" class="sy-modal">
			<div class="sy-modal__mask" aria-hidden="true" @click="onMaskClick" />
			<section
				ref="panel"
				v-bind="$attrs"
				class="sy-modal__panel"
				role="dialog"
				aria-modal="true"
				:aria-labelledby="titleId"
				:aria-busy="confirmLoading"
				tabindex="-1"
			>
				<header class="sy-modal__header">
					<h2 :id="titleId" class="sy-modal__title">
						<slot name="title">{{ title }}</slot>
					</h2>
					<button
						v-if="closable"
						type="button"
						class="sy-modal__close"
						aria-label="关闭对话框"
						:disabled="confirmLoading"
						@click="cancel"
					>
						<SyIcon name="close-small" size="var(--sy-modal-close-icon-size)" aria-hidden="true" />
					</button>
				</header>
				<div class="sy-modal__body"><slot /></div>
				<footer v-if="footer" class="sy-modal__footer">
					<slot name="footer" :ok="ok" :cancel="cancel" :loading="confirmLoading">
						<SyButton type="border" :disabled="confirmLoading" @click="cancel">{{ cancelText }}</SyButton>
						<SyButton :loading="confirmLoading" @click="ok">{{ okText }}</SyButton>
					</slot>
				</footer>
			</section>
		</div>
	</Teleport>
</template>
