<script setup lang="ts">
import { ref, useId } from 'vue';
import { SyButton, SyInput, SyModal } from 'sangyu-ui';

// 用已存在的名称和固定延时模拟服务端校验
const EXISTING_NAME = '月报';
const SAVE_DELAY_MS = 500;

const visible = ref(false);
const saved = ref('周报草稿');
const draft = ref('');
const error = ref('');
const saving = ref(false);
const nameId = useId();
const errorId = useId();

function edit(): void {
	draft.value = saved.value;
	error.value = '';
	visible.value = true;
}

async function save(): Promise<void> {
	if (saving.value) {
		return;
	}
	const name = draft.value.trim();
	if (!name) {
		error.value = '请输入文档名称';
		return;
	}

	saving.value = true;
	error.value = '';
	try {
		// 模拟服务端重名检查，等待期间保留用户输入
		await new Promise<void>((resolve): void => {
			setTimeout(resolve, SAVE_DELAY_MS);
		});
		if (name === EXISTING_NAME) {
			error.value = '名称已被使用，请换一个';
			return;
		}
		saved.value = name;
		visible.value = false;
	} finally {
		saving.value = false;
	}
}
</script>

<template>
	<SyButton @click="edit">编辑名称</SyButton>
	<p role="status">当前名称：{{ saved }}</p>
	<SyModal v-model:visible="visible" title="编辑文档名称" ok-text="保存" :confirm-loading="saving" @ok="save">
		<label :for="nameId">文档名称</label>
		<SyInput
			:id="nameId"
			v-model="draft"
			:disabled="saving"
			:input-attrs="{ 'aria-invalid': !!error, 'aria-describedby': error ? errorId : undefined }"
		/>
		<p v-if="error" :id="errorId" role="alert">{{ error }}</p>
	</SyModal>
</template>
