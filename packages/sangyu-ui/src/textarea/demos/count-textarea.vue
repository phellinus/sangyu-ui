<template>
	<div>
		<label :for="textareaId">简介</label>
		<SyTextarea
			:id="textareaId"
			v-model="introduction"
			:maxlength="MAX_LENGTH"
			placeholder="用几句话介绍你的项目"
			show-count
		/>
	</div>
</template>

<script setup lang="ts">
import { ref, useId } from 'vue';

import { SyTextarea } from 'sangyu-ui';

const MAX_LENGTH = 60;

const textareaId = useId();
const introduction = ref('');
</script>
