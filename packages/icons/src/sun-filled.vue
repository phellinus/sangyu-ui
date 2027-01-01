<script setup lang="ts">
/** 绘制多色面性太阳图标 */
defineOptions({ name: 'SySunFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#f5a522"
		fill="currentColor"
	>
		<path
			d="M24 4v3m0 34v3M4 24h3m34 0h3M9.9 9.9l2.2 2.2m23.8 23.8 2.2 2.2m0-28.2-2.2 2.2M12.1 35.9l-2.2 2.2"
			fill="none"
			stroke="var(--sy-icon-accent-color, #e3712b)"
			stroke-width="4"
			stroke-linecap="round"
		/>
		<circle cx="24" cy="24" r="13" />
		<path
			d="M16.5 22a8 8 0 0 1 7.5-5.6"
			fill="none"
			stroke="var(--sy-icon-detail-color, #fff0b2)"
			stroke-width="3"
			stroke-linecap="round"
		/>
	</svg>
</template>
