<script setup lang="ts">
/** 绘制多色面性收件箱图标 */
defineOptions({ name: 'SyInboxFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#3862c6"
		fill="currentColor"
	>
		<path d="M9 12a4 4 0 0 1 3.8-2.6h22.4A4 4 0 0 1 39 12l5 15H4Z" />
		<rect x="13" y="6" width="22" height="27" rx="4" fill="var(--sy-icon-detail-color, #e7efff)" />
		<path
			d="M4 26h14l2.5 5h7l2.5-5h14v10a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6Z"
			fill="var(--sy-icon-accent-color, #7d9ef5)"
		/>
		<rect x="18" y="13" width="12" height="3" rx="1.5" />
		<rect x="18" y="19" width="8" height="3" rx="1.5" />
	</svg>
</template>
