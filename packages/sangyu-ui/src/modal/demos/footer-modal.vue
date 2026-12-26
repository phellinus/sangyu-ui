<script setup lang="ts">
import { ref } from 'vue';
import { SyButton, SyModal } from 'sangyu-ui';

const visible = ref(false);
const archived = ref(false);

function archive(): void {
	archived.value = true;
	visible.value = false;
}
</script>

<template>
	<SyButton :disabled="archived" @click="visible = true">归档项目</SyButton>
	<p role="status">{{ archived ? '项目已归档' : '项目进行中' }}</p>
	<SyModal
		v-model:visible="visible"
		title="核对归档项目"
		:mask-closable="false"
		:esc-to-exit="false"
		:closable="false"
		@ok="archive"
	>
		<template #title>归档「冬季刊」？</template>
		归档后，成员仍可查看已有稿件。请确认本期内容已定稿。
		<template #footer="{ ok, cancel }">
			<SyButton type="border" @click="cancel">继续编辑</SyButton>
			<SyButton @click="ok">确认归档</SyButton>
		</template>
	</SyModal>
</template>
