<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue';

import { SyButton, SyCalendar } from 'sangyu-ui';
import type { CalendarDate, CalendarExpose, CalendarMonth, CalendarRangeHighlight } from 'sangyu-ui';

const SINGLE_MONTH = 1;
const DOUBLE_MONTHS = 2;
const FIRST_PANEL_INDEX = 0;

const calendar = useTemplateRef<CalendarExpose>('calendar');
const month = ref<CalendarMonth>('2026-05');
const monthsToShow = ref<typeof SINGLE_MONTH | typeof DOUBLE_MONTHS>(DOUBLE_MONTHS);
const committedRange = ref<CalendarRangeHighlight>({
	start: '2026-05-28',
	end: '2026-06-02',
});
const draftStart = ref<CalendarDate | null>(null);
const hoverDate = ref<CalendarDate | null>(null);

const rangeHighlight = computed<CalendarRangeHighlight>(() => {
	const start = draftStart.value;
	if (start === null) {
		return committedRange.value;
	}
	const end = hoverDate.value;
	// 早于起点的日期会开始新范围，所以只预览正序范围
	if (end !== null && end >= start) {
		return {
			start,
			end,
			preview: true,
		};
	}
	return { start };
});

function toggleMonths(): void {
	monthsToShow.value = monthsToShow.value === DOUBLE_MONTHS ? SINGLE_MONTH : DOUBLE_MONTHS;
}

async function focusCalendar(): Promise<void> {
	await calendar.value?.focus();
}

function handleSelect(date: CalendarDate): void {
	hoverDate.value = null;
	const start = draftStart.value;
	if (start === null || date < start) {
		draftStart.value = date;
		return;
	}

	committedRange.value = { start, end: date };
	draftStart.value = null;
}

function handlePreview(date: CalendarDate | null): void {
	hoverDate.value = draftStart.value === null ? null : date;
}
</script>

<template>
	<div class="picker-demo">
		<div class="picker-demo-controls">
			<SyButton type="border" size="small" @click="toggleMonths">
				{{ monthsToShow === DOUBLE_MONTHS ? '切换为单月' : '切换为双月' }}
			</SyButton>
			<SyButton type="border" size="small" @click="focusCalendar">聚焦日期</SyButton>
		</div>
		<p role="status">
			<template v-if="draftStart">起始日期 {{ draftStart }}，请选择结束日期</template>
			<template v-else>已选范围 {{ committedRange.start }} 至 {{ committedRange.end }}</template>
		</p>
		<div class="picker-demo-viewport">
			<SyCalendar
				ref="calendar"
				v-model:month="month"
				class="picker-demo-calendar"
				:class="{ 'picker-demo-calendar--dual': monthsToShow === DOUBLE_MONTHS }"
				view="picker"
				:months-to-show="monthsToShow"
				:model-value="null"
				:range-highlight="rangeHighlight"
				today="2026-05-18"
				@select="handleSelect"
				@date-preview="handlePreview"
			>
				<template #header="{ title, index, count, hasPrevious, hasNext, previousMonth, nextMonth }">
					<div class="picker-demo-heading">
						<SyButton
							v-if="index === FIRST_PANEL_INDEX"
							type="border"
							size="small"
							:disabled="!hasPrevious"
							@click="previousMonth"
						>
							上一月
						</SyButton>
						<strong aria-live="polite">{{ title }}</strong>
						<SyButton
							v-if="index === count - 1"
							type="border"
							size="small"
							:disabled="!hasNext"
							@click="nextMonth"
						>
							下一月
						</SyButton>
					</div>
				</template>
			</SyCalendar>
		</div>
	</div>
</template>

<style scoped>
.picker-demo {
	display: grid;
	gap: var(--sy-spacing-sm);
}

.picker-demo-controls {
	display: flex;
	flex-wrap: wrap;
	gap: var(--sy-spacing-sm);
}

.picker-demo-viewport {
	overflow-x: auto;
}

.picker-demo-calendar {
	inline-size: min(100%, 336px);
}

.picker-demo-calendar--dual {
	inline-size: 672px;
}

.picker-demo-heading {
	display: grid;
	grid-template-columns: 64px minmax(0, 1fr) 64px;
	align-items: center;
	gap: var(--sy-spacing-xs);
	min-block-size: 48px;
}

.picker-demo-heading strong {
	grid-column: 2;
	text-align: center;
}
</style>
