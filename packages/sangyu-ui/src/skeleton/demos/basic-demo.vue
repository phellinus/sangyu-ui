<script setup lang="ts">
import { shallowRef } from 'vue';

import { SySkeleton, SySkeletonLine, SySkeletonShape } from 'sangyu-ui';

const loading = shallowRef(true);
</script>

<template>
	<label>
		<input v-model="loading" type="checkbox" />
		加载中
	</label>
	<SySkeleton :loading="loading" animation>
		<div class="skeleton-demo-placeholder">
			<SySkeletonShape shape="circle" size="small" />
			<SySkeletonLine :rows="3" :widths="['70%', 160, '45%']" />
		</div>
		<template #content>
			<p>资料加载完成</p>
		</template>
	</SySkeleton>
</template>

<style scoped>
.skeleton-demo-placeholder {
	display: grid;
	gap: var(--sy-spacing-sm);
}
</style>
