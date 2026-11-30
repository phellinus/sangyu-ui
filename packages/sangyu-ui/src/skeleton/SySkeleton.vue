<script setup lang="ts">
import type { SkeletonProps, SkeletonSlots } from './Skeleton.type';

import './style/index.less';

/** 根据加载状态切换占位和正文 */
defineOptions({ name: 'SySkeleton' });

const { loading = true, animation = false } = defineProps<SkeletonProps>();

defineSlots<SkeletonSlots>();
</script>

<template>
	<div class="sy-skeleton" :class="{ 'sy-skeleton--animated': loading && animation }" :aria-busy="loading">
		<slot v-if="loading" />
		<slot v-else name="content" />
	</div>
</template>
