<script setup lang="ts">
/** 绘制多色面性音符图标 */
defineOptions({ name: 'SyMusicNoteFilled' });
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="1em"
		height="1em"
		viewBox="0 0 48 48"
		color="#a33daa"
		fill="currentColor"
	>
		<path
			d="M16 12a3 3 0 0 1 2.4-2.9l20-4.3A3 3 0 0 1 42 7.7V32c0 4-3.8 7-8.5 7-3.6 0-6.5-2.1-6.5-5 0-3.5 3.8-6 8-6 .7 0 1.4.1 2 .2V15l-16 3.4V37c0 4-3.8 7-8.5 7C8.9 44 6 41.9 6 39c0-3.5 3.8-6 8-6 .7 0 1.4.1 2 .2Z"
		/>
		<path
			d="M16 12a3 3 0 0 1 2.4-2.9l20-4.3A3 3 0 0 1 42 7.7V13l-26 5.5Z"
			fill="var(--sy-icon-accent-color, #e86cae)"
		/>
		<path
			d="M12 38a3 3 0 0 1 2-1m19-4a3 3 0 0 1 2-1"
			fill="none"
			stroke="var(--sy-icon-detail-color, #ffdbed)"
			stroke-width="2.5"
			stroke-linecap="round"
		/>
	</svg>
</template>
