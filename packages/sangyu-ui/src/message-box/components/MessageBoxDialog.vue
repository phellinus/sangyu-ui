<script setup lang="ts">
import { nextTick, useId, useTemplateRef, watch } from 'vue';
import { SyIcon } from '@sangyu-ui/icons';

import { SyButton } from '../../button';
import { SyInput } from '../../input';
import { SyModal } from '../../modal';
import { MESSAGE_BOX_LABELS, MESSAGE_BOX_WARNING_ICON } from '../constants';
import type { MessageBoxDismissAction, MessageBoxPromptOptions } from '../MessageBox.type';
import '../style/index.less';

const props = defineProps<{
	kind: 'alert' | 'confirm' | 'prompt';
	options: MessageBoxPromptOptions;
	value: string;
	pending: boolean;
	inputError?: string;
	submitError?: string;
}>();
const emit = defineEmits<{
	'update:value': [value: string];
	confirm: [];
	dismiss: [action: MessageBoxDismissAction];
}>();

const descriptionId = useId();
const formId = useId();
const errorId = useId();
const input = useTemplateRef('input');
const form = useTemplateRef('form');

watch(
	input,
	async (field): Promise<void> => {
		// 等待 Modal 保存打开前的焦点，再在当前面板内转移到输入框
		await nextTick();
		await nextTick();
		const panel = form.value?.closest('.sy-modal__panel');
		if (field && field === input.value && panel === document.activeElement) {
			field.focus();
		}
	},
	{ flush: 'post' },
);

function handleConfirmClick(): void {
	if (props.kind !== 'prompt') {
		emit('confirm');
	}
}
</script>

<template>
	<SyModal
		:visible="true"
		:title="options.title ?? MESSAGE_BOX_LABELS[kind]"
		:closable="options.showClose ?? kind !== 'alert'"
		:mask-closable="options.closeOnClickModal ?? false"
		:esc-to-exit="options.closeOnPressEscape ?? kind !== 'alert'"
		:confirm-loading="pending"
		:aria-describedby="typeof options.message === 'string' ? descriptionId : undefined"
		class="sy-message-box"
		:style="options.style"
		@cancel="emit('dismiss', 'close')"
	>
		<template #title>
			<span class="sy-message-box__title">
				<SyIcon
					v-if="options.showWarningIcon ?? kind === 'confirm'"
					:name="MESSAGE_BOX_WARNING_ICON"
					size="var(--sy-message-box-icon-size)"
					class="sy-message-box__warning"
					aria-hidden="true"
				/>
				{{ options.title ?? MESSAGE_BOX_LABELS[kind] }}
			</span>
		</template>

		<div class="sy-message-box__body">
			<div :id="descriptionId" class="sy-message-box__message">
				<template v-if="typeof options.message === 'string'">{{ options.message }}</template>
				<component :is="options.message" v-else />
			</div>

			<form v-if="kind === 'prompt'" :id="formId" ref="form" @submit.prevent="emit('confirm')">
				<SyInput
					ref="input"
					type="border"
					width="100%"
					:model-value="value"
					:placeholder="options.inputPlaceholder"
					:readonly="pending"
					:input-attrs="{
						'aria-label': options.inputLabel ?? MESSAGE_BOX_LABELS.input,
						'aria-invalid': Boolean(inputError),
						'aria-describedby': inputError ? errorId : undefined,
					}"
					@update:model-value="emit('update:value', $event)"
				/>
			</form>

			<p v-if="inputError || submitError" :id="errorId" class="sy-message-box__error" role="alert">
				{{ inputError ?? submitError }}
			</p>
			<p v-if="pending" class="sy-message-box__pending" role="status">{{ MESSAGE_BOX_LABELS.pending }}</p>
		</div>

		<template #footer>
			<SyButton
				v-if="kind !== 'alert'"
				radius="large"
				class="sy-message-box__cancel"
				:disabled="pending"
				@click="emit('dismiss', 'cancel')"
			>
				{{ options.cancelButtonText ?? MESSAGE_BOX_LABELS.cancelButton }}
			</SyButton>
			<SyButton
				radius="large"
				:loading="pending"
				:native-type="kind === 'prompt' ? 'submit' : 'button'"
				:form="kind === 'prompt' ? formId : undefined"
				@click="handleConfirmClick"
			>
				{{ options.confirmButtonText ?? MESSAGE_BOX_LABELS.okButton }}
			</SyButton>
		</template>
	</SyModal>
</template>
