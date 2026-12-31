<template>
	<div class="state-demo">
		<div>
			<label :for="readonlyId">只读</label>
			<SyTextarea :id="readonlyId" model-value="已发布的备注，可以选中并复制。" readonly />
		</div>
		<div>
			<label :for="disabledId">禁用</label>
			<SyTextarea :id="disabledId" model-value="此字段暂不可编辑。" disabled />
		</div>
	</div>
</template>

<script setup lang="ts">
import { useId } from 'vue';

import { SyTextarea } from 'sangyu-ui';

const readonlyId = useId();
const disabledId = useId();
</script>

<style scoped>
.state-demo {
	display: flex;
	flex-wrap: wrap;
	gap: var(--sy-spacing-md);
}

.state-demo > div {
	min-width: 0;
	max-width: 100%;
}
</style>
