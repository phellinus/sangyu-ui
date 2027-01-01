<script setup lang="ts">
/** 绘制多色面性头戴式耳机图标 */
defineOptions({ name: 'SyHeadphonesFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#5847b9"
		fill="currentColor"
	>
		<path d="M24 5A19 19 0 0 0 5 24v11h6V24a13 13 0 1 1 26 0v11h6V24A19 19 0 0 0 24 5Z" />
		<g fill="var(--sy-icon-accent-color, #9d7ff4)">
			<rect x="5" y="24" width="13" height="18" rx="5" />
			<rect x="30" y="24" width="13" height="18" rx="5" />
		</g>
		<g fill="var(--sy-icon-detail-color, #eadcff)">
			<rect x="13" y="28" width="3" height="10" rx="1.5" />
			<rect x="32" y="28" width="3" height="10" rx="1.5" />
		</g>
	</svg>
</template>
