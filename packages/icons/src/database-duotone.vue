<script setup lang="ts">
/** 绘制双色描边数据库图标 */
defineOptions({ name: 'SyDatabaseDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#4062c1"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M7 13v22c0 4 7.6 7 17 7s17-3 17-7V13" />
		<g stroke="var(--sy-icon-accent-color, #14868d)">
			<ellipse cx="24" cy="13" rx="17" ry="7" />
			<path d="M7 24c0 4 7.6 7 17 7s17-3 17-7" />
		</g>
	</svg>
</template>
