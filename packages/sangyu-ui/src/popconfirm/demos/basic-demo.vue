<script setup lang="ts">
import { ref } from 'vue';
import { SyButton, SyPopconfirm } from 'sangyu-ui';

const result = ref('等待操作');
</script>

<template>
	<SyPopconfirm
		content="要将这份草稿归档吗？"
		ok-text="归档"
		@ok="result = '已确认归档'"
		@cancel="result = '已取消归档'"
	>
		<SyButton>归档草稿</SyButton>
	</SyPopconfirm>
	<p role="status">上次操作：{{ result }}</p>
</template>
