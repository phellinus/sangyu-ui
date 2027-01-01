<script setup lang="ts">
import { computed, ref } from 'vue';

import { SyCalendar } from 'sangyu-ui';
import type { CalendarDate, CalendarEvent } from 'sangyu-ui';

const EVENTS: readonly CalendarEvent[] = [
	{
		id: 'weekly',
		date: '2026-05-18',
		title: '项目周会',
	},
	{
		id: 'review',
		date: '2026-05-20',
		title: '设计走查',
	},
	{
		id: 'acceptance',
		date: '2026-05-20',
		title: '组件验收',
		tone: 'success',
	},
	{
		id: 'release',
		date: '2026-05-20',
		title: '版本发布',
		tone: 'warning',
	},
	{
		id: 'handoff',
		date: '2026-05-22',
		title: '交付截止',
		tone: 'warning',
	},
];

const selectedDate = ref<CalendarDate | null>('2026-05-20');
const agenda = computed((): readonly CalendarEvent[] => EVENTS.filter((event) => event.date === selectedDate.value));
</script>

<template>
	<div class="schedule-demo">
		<SyCalendar v-model="selectedDate" today="2026-05-18" :events="EVENTS" />
		<section class="schedule-demo-agenda" aria-label="选中日期的日程" aria-live="polite">
			<strong>{{ selectedDate ?? '请选择日期' }}</strong>
			<ul v-if="agenda.length">
				<li v-for="event in agenda" :key="event.id">{{ event.title }}</li>
			</ul>
			<p v-else-if="selectedDate">当天没有日程</p>
		</section>
	</div>
</template>

<style scoped>
.schedule-demo {
	display: grid;
	grid-template-columns: minmax(0, 3fr) minmax(10rem, 1fr);
	align-items: start;
	gap: var(--sy-spacing-md);
}

.schedule-demo-agenda {
	padding: var(--sy-spacing-md);
	border: 1px solid var(--sy-color-divider);
	border-radius: var(--sy-radius-lg);
	background: var(--sy-color-bg);
	color: var(--sy-color-text);
}

.schedule-demo-agenda ul,
.schedule-demo-agenda p {
	margin-block: var(--sy-spacing-sm) 0;
}

@media (max-width: 760px) {
	.schedule-demo {
		grid-template-columns: minmax(0, 1fr);
	}
}
</style>
