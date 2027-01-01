<script setup lang="ts">
/** 绘制多色面性剪贴板图标 */
defineOptions({ name: 'SyClipboardFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#3764c9"
		fill="currentColor"
	>
		<rect x="7" y="8" width="34" height="36" rx="6" />
		<rect x="11" y="12" width="26" height="28" rx="3" fill="var(--sy-icon-detail-color, #e8f0ff)" />
		<path
			d="M19 8a5 5 0 0 1 10 0h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2Z"
			fill="var(--sy-icon-accent-color, #27ae9d)"
		/>
		<rect x="16" y="21" width="16" height="3" rx="1.5" />
		<rect x="16" y="28" width="12" height="3" rx="1.5" />
	</svg>
</template>
