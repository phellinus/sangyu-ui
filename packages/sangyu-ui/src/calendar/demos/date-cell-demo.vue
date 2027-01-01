<script setup lang="ts">
import { SyCalendar } from 'sangyu-ui';
import type { CalendarEvent } from 'sangyu-ui';

const EVENTS: readonly CalendarEvent[] = [
	{
		id: 'wireframes',
		date: '2026-05-18',
		title: '原型确认',
	},
	{
		id: 'check-in',
		date: '2026-05-20',
		title: '进度同步',
	},
	{
		id: 'feedback',
		date: '2026-05-20',
		title: '评审反馈',
	},
	{
		id: 'test',
		date: '2026-05-22',
		title: '回归测试',
	},
];
</script>

<template>
	<SyCalendar default-value="2026-05-20" today="2026-05-18" :events="EVENTS">
		<template #date-cell="{ events, outside, selected }">
			<span v-if="!outside && events.length" class="date-cell-count" :class="{ 'is-selected': selected }">
				{{ events.length }} 项任务
			</span>
		</template>
	</SyCalendar>
</template>

<style scoped>
.date-cell-count {
	max-inline-size: 100%;
	padding-inline: var(--sy-spacing-xs);
	overflow: hidden;
	border-radius: var(--sy-radius-sm);
	background: var(--sy-color-bg);
	color: var(--sy-color-text-secondary);
	font-size: var(--sy-font-size-sm);
	text-overflow: ellipsis;
	white-space: nowrap;
}

.date-cell-count.is-selected {
	background: var(--sy-color-surface);
	color: var(--sy-calendar-accent);
}
</style>
