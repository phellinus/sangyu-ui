<script setup lang="ts">
/** 绘制多色面性归档盒图标 */
defineOptions({ name: 'SyArchiveFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#6748cc"
		fill="currentColor"
	>
		<rect x="8" y="13" width="32" height="28" rx="5" />
		<rect x="4" y="7" width="40" height="11" rx="4" fill="var(--sy-icon-accent-color, #ad8cf6)" />
		<rect x="17" y="23" width="14" height="4" rx="2" fill="var(--sy-icon-detail-color, #f1e7ff)" />
	</svg>
</template>
