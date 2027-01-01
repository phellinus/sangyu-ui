<script setup lang="ts">
/** 绘制双色描边设置图标 */
defineOptions({ name: 'SySettingDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#535bbd"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path
			d="M20 4h8l1 5 3 1.3 4.3-2.8 5.2 5.2-2.8 4.3 1.3 3 5 1v6l-5 1-1.3 3 2.8 4.3-5.2 5.2-4.3-2.8-3 1.3-1 5h-8l-1-5-3-1.3-4.3 2.8-5.2-5.2 2.8-4.3-1.3-3-5-1v-6l5-1 1.3-3-2.8-4.3 5.2-5.2 4.3 2.8 3-1.3Z"
		/>
		<circle stroke="var(--sy-icon-accent-color, #ba5389)" cx="24" cy="24" r="6.5" />
	</svg>
</template>
