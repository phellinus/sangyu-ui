<script setup lang="ts">
import MessageBoxDialog from './components/MessageBoxDialog.vue';
import { useMessageBoxAction } from './composables/useMessageBoxAction';
import type { MessageBoxRequest } from './helpers/createMessageBoxQueue';
import type { MessageBoxResult } from './MessageBox.type';

const props = defineProps<{ request: MessageBoxRequest }>();
const emit = defineEmits<{ finish: [action: MessageBoxResult['action'], value: string] }>();
const { kind, options } = props.request;
const { value, pending, inputError, submitError, updateValue, confirm, dismiss } = useMessageBoxAction(
	options,
	kind === 'prompt',
	(action, text): void => emit('finish', action, text),
);
</script>

<template>
	<MessageBoxDialog
		:kind="kind"
		:options="options"
		:value="value"
		:pending="pending"
		:input-error="inputError"
		:submit-error="submitError"
		@update:value="updateValue"
		@confirm="confirm"
		@dismiss="dismiss"
	/>
</template>
