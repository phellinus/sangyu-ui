<script setup lang="ts">
/** 绘制双色描边上传图标 */
defineOptions({ name: 'SyUploadDuotone' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#5060bf"
		fill="none"
		stroke="currentColor"
		stroke-width="3.5"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M6 29v8a5 5 0 0 0 5 5h26a5 5 0 0 0 5-5v-8" />
		<path stroke="var(--sy-icon-accent-color, #108773)" d="M24 32V6m-9 9 9-9 9 9" />
	</svg>
</template>
