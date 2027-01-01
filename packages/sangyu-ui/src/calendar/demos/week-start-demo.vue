<script setup lang="ts">
import { ref } from 'vue';

import { SyCalendar } from 'sangyu-ui';
import type { CalendarWeekday } from 'sangyu-ui';

const weekStartsOn = ref<CalendarWeekday>(1);
</script>

<template>
	<label class="week-start-control">
		每周起始日
		<select v-model="weekStartsOn">
			<option :value="1">星期一</option>
			<option :value="0">星期日</option>
			<option :value="6">星期六</option>
		</select>
	</label>
	<SyCalendar view="compact" default-month="2026-05" today="2026-05-18" :week-starts-on="weekStartsOn" />
</template>

<style scoped>
.week-start-control {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: var(--sy-spacing-sm);
	margin-block-end: var(--sy-spacing-md);
}

.week-start-control select {
	padding: 4px 8px;
	border: 1px solid var(--sy-color-border);
	border-radius: var(--sy-radius-sm);
	background: var(--sy-color-surface);
	color: var(--sy-color-text);
	font: inherit;
}
</style>
