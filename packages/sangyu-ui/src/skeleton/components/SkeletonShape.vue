<script setup lang="ts">
import type { SkeletonShapeProps } from '../Skeleton.type';

/** 渲染指定形状和尺寸的装饰性占位 */
defineOptions({ name: 'SySkeletonShape' });

const { shape = 'square', size = 'medium' } = defineProps<SkeletonShapeProps>();
</script>

<template>
	<div
		class="sy-skeleton-block sy-skeleton-shape"
		:class="[`sy-skeleton-shape--${shape}`, `sy-skeleton-shape--${size}`]"
		aria-hidden="true"
	/>
</template>
