<script setup lang="ts">
import { ref } from 'vue';
import { SyButton, SyModal } from 'sangyu-ui';

const visible = ref(false);
const published = ref(false);

function publish(): void {
	published.value = true;
	visible.value = false;
}
</script>

<template>
	<SyButton :disabled="published" @click="visible = true">发布周报</SyButton>
	<p role="status">{{ published ? '周报已发布' : '周报草稿' }}</p>
	<SyModal v-model:visible="visible" title="发布这份周报？" ok-text="发布" @ok="publish">
		发布后，团队成员就可以阅读这份周报。
	</SyModal>
</template>
