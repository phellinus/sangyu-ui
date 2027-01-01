<script setup lang="ts">
import { ref } from 'vue';

import { SyCalendar } from 'sangyu-ui';
import type { CalendarDate, CalendarMonth, CalendarMonthChangeSource } from 'sangyu-ui';

const SOURCE_LABELS: Record<CalendarMonthChangeSource, string> = {
	navigation: '月份导航',
	keyboard: '键盘',
	today: '回到今天',
	select: '选择相邻月份日期',
};

const lastMonthChange = ref('尚未切换月份');
const lastSelection = ref('尚未激活日期');

function handleMonthChange(month: CalendarMonth, source: CalendarMonthChangeSource): void {
	lastMonthChange.value = `${month}（${SOURCE_LABELS[source]}）`;
}

function handleSelect(date: CalendarDate): void {
	lastSelection.value = date;
}
</script>

<template>
	<SyCalendar
		view="compact"
		default-month="2026-05"
		today="2026-05-18"
		@month-change="handleMonthChange"
		@select="handleSelect"
	/>
	<div role="status">
		<p>最近月份操作 {{ lastMonthChange }}</p>
		<p>最近激活日期 {{ lastSelection }}</p>
	</div>
</template>
