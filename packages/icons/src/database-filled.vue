<script setup lang="ts">
/** 绘制多色面性数据库图标 */
defineOptions({ name: 'SyDatabaseFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#3c5fc3"
		fill="currentColor"
	>
		<path d="M5 12h38v23c0 4.4-8.5 8-19 8S5 39.4 5 35Z" />
		<ellipse cx="24" cy="12" rx="19" ry="8" fill="var(--sy-icon-accent-color, #7b9df5)" />
		<path
			d="M7 22c3.4 2.8 9.5 4 17 4s13.6-1.2 17-4M7 30c3.4 2.8 9.5 4 17 4s13.6-1.2 17-4"
			fill="none"
			stroke="var(--sy-icon-detail-color, #cde1ff)"
			stroke-width="2.5"
			stroke-linecap="round"
		/>
	</svg>
</template>
