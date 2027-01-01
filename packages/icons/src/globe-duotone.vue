<script setup lang="ts">
/** 绘制双色描边地球图标 */
defineOptions({ name: 'SyGlobeDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#3b65c5"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<ellipse stroke="var(--sy-icon-accent-color, #11868b)" cx="24" cy="24" rx="8" ry="18" />
		<path
			stroke="var(--sy-icon-accent-color, #11868b)"
			d="M8.5 18c3.8 1.8 9.5 2.8 15.5 2.8s11.7-1 15.5-2.8m-31 12c3.8-1.8 9.5-2.8 15.5-2.8s11.7 1 15.5 2.8"
		/>
		<circle cx="24" cy="24" r="18" />
	</svg>
</template>
