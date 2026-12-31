<template>
	<div>
		<label :for="textareaId">项目备注</label>
		<SyTextarea :id="textareaId" v-model="notes" :rows="4" placeholder="输入背景信息或后续待办" />
	</div>
</template>

<script setup lang="ts">
import { ref, useId } from 'vue';

import { SyTextarea } from 'sangyu-ui';

const textareaId = useId();
const notes = ref('记录本周进度\n整理下周待办');
</script>
