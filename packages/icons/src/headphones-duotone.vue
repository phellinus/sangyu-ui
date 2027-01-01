<script setup lang="ts">
/** 绘制双色描边头戴式耳机图标 */
defineOptions({ name: 'SyHeadphonesDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#6352c4"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M6 30v-7a18 18 0 0 1 36 0v7" />
		<g stroke="var(--sy-icon-accent-color, #be4b86)">
			<rect x="6" y="25" width="11" height="16" rx="4" />
			<rect x="31" y="25" width="11" height="16" rx="4" />
		</g>
	</svg>
</template>
