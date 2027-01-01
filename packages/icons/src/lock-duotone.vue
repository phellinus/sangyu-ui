<script setup lang="ts">
/** 绘制双色描边锁图标 */
defineOptions({ name: 'SyLockDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#6054bf"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path stroke="var(--sy-icon-accent-color, #b87416)" d="M15 21v-6a9 9 0 1 1 18 0v6" />
		<rect x="8" y="21" width="32" height="20" rx="5" />
		<g stroke="var(--sy-icon-accent-color, #b87416)">
			<circle cx="24" cy="29" r="2.3" />
			<path d="M24 31.5V35" />
		</g>
	</svg>
</template>
