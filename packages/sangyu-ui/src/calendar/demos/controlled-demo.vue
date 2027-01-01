<script setup lang="ts">
import { ref } from 'vue';

import { SyButton, SyCalendar } from 'sangyu-ui';
import type { CalendarDate, CalendarMonth } from 'sangyu-ui';

const selectedDate = ref<CalendarDate | null>('2026-05-20');
const visibleMonth = ref<CalendarMonth>('2026-05');
</script>

<template>
	<div class="calendar-controls">
		<SyButton type="border" @click="visibleMonth = '2026-06'">浏览 6 月</SyButton>
		<SyButton type="border" @click="selectedDate = null">清空选中日期</SyButton>
	</div>
	<p role="status">可见月份 {{ visibleMonth }}，选中日期 {{ selectedDate ?? '无' }}</p>
	<SyCalendar v-model="selectedDate" v-model:month="visibleMonth" today="2026-05-18" />
</template>

<style scoped>
.calendar-controls {
	display: flex;
	flex-wrap: wrap;
	gap: var(--sy-spacing-sm);
}
</style>
