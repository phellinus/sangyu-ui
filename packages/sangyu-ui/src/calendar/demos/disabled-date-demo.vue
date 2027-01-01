<script setup lang="ts">
import { ref } from 'vue';

import { SyCalendar } from 'sangyu-ui';
import type { CalendarDate } from 'sangyu-ui';

const BOOKING_START: CalendarDate = '2026-05-18';
const BOOKING_END: CalendarDate = '2026-05-24';
const UNAVAILABLE_DATES = new Set<CalendarDate>(['2026-05-21', '2026-05-23']);

const selectedDate = ref<CalendarDate | null>(null);

function isDateDisabled(date: CalendarDate): boolean {
	// 固定格式的日期可按字符串比较，避免引入时区转换
	return date < BOOKING_START || date > BOOKING_END || UNAVAILABLE_DATES.has(date);
}
</script>

<template>
	<p>预约日期 {{ BOOKING_START }} 至 {{ BOOKING_END }}，其中 21 日和 23 日已约满。</p>
	<SyCalendar
		v-model="selectedDate"
		view="compact"
		default-month="2026-05"
		:today="BOOKING_START"
		:disabled-date="isDateDisabled"
	/>
	<p role="status">已选择 {{ selectedDate ?? '无' }}</p>
</template>
