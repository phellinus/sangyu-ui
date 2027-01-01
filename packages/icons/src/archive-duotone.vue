<script setup lang="ts">
/** 绘制双色描边归档盒图标 */
defineOptions({ name: 'SyArchiveDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#5e54bd"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M8 17v18a5 5 0 0 0 5 5h22a5 5 0 0 0 5-5V17" />
		<g stroke="var(--sy-icon-accent-color, #b05a86)">
			<rect x="5" y="7" width="38" height="10" rx="3" />
			<path d="M18 25h12" />
		</g>
	</svg>
</template>
