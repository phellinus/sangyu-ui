<script setup lang="ts">
import { ref } from 'vue';

import { SyButton, SyCalendar, ThemeProvider } from 'sangyu-ui';
import type { CalendarEvent, ThemeMode } from 'sangyu-ui';

const EVENTS: readonly CalendarEvent[] = [
	{ id: 'review', date: '2026-05-20', title: '设计评审' },
	{ id: 'delivery', date: '2026-05-22', title: '交付截止' },
	{ id: 'check', date: '2026-05-27', title: '回归测试' },
];

const mode = ref<ThemeMode>('light');

function toggleTheme(): void {
	mode.value = mode.value === 'light' ? 'dark' : 'light';
}
</script>

<template>
	<div class="compact-demo">
		<div>
			<SyButton type="border" :aria-pressed="mode === 'dark'" @click="toggleTheme">深色主题</SyButton>
		</div>
		<ThemeProvider :mode="mode">
			<SyCalendar view="compact" default-value="2026-05-20" today="2026-05-18" :events="EVENTS" />
		</ThemeProvider>
	</div>
</template>

<style scoped>
.compact-demo {
	display: grid;
	gap: var(--sy-spacing-md);
	max-inline-size: 360px;
}
</style>
