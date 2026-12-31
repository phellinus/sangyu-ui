<template>
	<form class="form-demo" @submit.prevent="handleSubmit">
		<div>
			<label :for="textareaId">反馈内容</label>
			<SyTextarea
				:id="textareaId"
				v-model="feedback"
				:name="FEEDBACK_FIELD"
				:minlength="MIN_LENGTH"
				:textarea-attrs="textareaAttrs"
				placeholder="描述遇到的问题"
				required
			/>
			<span :id="helpId" class="form-demo__help">请至少输入 {{ MIN_LENGTH }} 个字符。</span>
		</div>

		<SyButton native-type="submit">提交反馈</SyButton>

		<div v-if="submittedFeedback" class="form-demo__result" role="status">已提交：{{ submittedFeedback }}</div>
	</form>
</template>

<script setup lang="ts">
import { ref, useId } from 'vue';

import { SyButton, SyTextarea } from 'sangyu-ui';
import type { TextareaNativeAttrs } from 'sangyu-ui';

const FEEDBACK_FIELD = 'feedback';
const MIN_LENGTH = 8;

const textareaId = useId();
const helpId = useId();
const feedback = ref('');
const submittedFeedback = ref('');
const textareaAttrs: TextareaNativeAttrs = {
	'aria-describedby': helpId,
	spellcheck: false,
};

function handleSubmit(event: SubmitEvent): void {
	const form = event.currentTarget;

	if (!(form instanceof HTMLFormElement)) {
		return;
	}

	const value = new FormData(form).get(FEEDBACK_FIELD);

	if (typeof value === 'string') {
		submittedFeedback.value = value;
	}
}
</script>

<style scoped>
.form-demo {
	display: grid;
	justify-items: start;
	gap: var(--sy-spacing-sm);
}

.form-demo__help,
.form-demo__result {
	color: var(--sy-color-text-secondary);
	font-size: var(--sy-font-size-sm);
}

.form-demo__help {
	display: block;
	margin-top: var(--sy-spacing-xs);
}

.form-demo__result {
	overflow-wrap: anywhere;
	white-space: pre-wrap;
}
</style>
