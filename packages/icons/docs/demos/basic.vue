<docs>
---
title: 图标库
---
搜索图标名称或按样式筛选，点击卡片复制注册名
</docs>

<script setup lang="ts">
import { SyIcon } from '@sangyu-ui/icons';
import { SyInput } from 'sangyu-ui';
import { computed, onBeforeUnmount, reactive, shallowRef, useId } from 'vue';
import { builtInIcons } from '../../src/built-in-icons';

const ICON_STYLE_OPTIONS = [
	{ value: 'all', label: '全部', suffix: '' },
	{ value: 'outline', label: '线形', suffix: '' },
	{ value: 'filled', label: '面性', suffix: '-filled' },
	{ value: 'duotone', label: '双线性', suffix: '-duotone' },
] as const;
const TOAST_DURATION_MS = 1200;

type IconStyle = (typeof ICON_STYLE_OPTIONS)[number]['value'];

interface CatalogIcon {
	name: string;
	style: IconStyle;
	searchTerms: string[];
}

const selectedStyle = shallowRef<IconStyle>();
const searchText = shallowRef('');
const styleGroupName = useId();

// 忽略大小写和分隔符，让注册名与组件名可以用同一种写法匹配
function normalizeSearchTerm(value: string): string {
	return value.toLowerCase().replace(/[\s_-]+/g, '');
}

const searchTerm = computed((): string => normalizeSearchTerm(searchText.value));
const activeStyle = computed<IconStyle>({
	get: (): IconStyle => selectedStyle.value ?? (searchTerm.value ? 'all' : 'outline'),
	set: (value): void => {
		selectedStyle.value = value;
	},
});

// 直接读取内置图标的注册名，避免展示别名或手动维护另一份清单
const catalog = Object.entries(builtInIcons)
	.map(([name, component]): CatalogIcon => {
		const style =
			ICON_STYLE_OPTIONS.find(({ suffix }): boolean => suffix !== '' && name.endsWith(suffix))?.value ??
			'outline';

		return {
			name,
			style,
			searchTerms: [normalizeSearchTerm(name), normalizeSearchTerm(component.name ?? '')],
		};
	})
	.sort((left, right): number => left.name.localeCompare(right.name, 'en'));

const visibleIcons = computed((): CatalogIcon[] => {
	return catalog.filter(({ style, searchTerms }): boolean => {
		const matchesStyle = activeStyle.value === 'all' || style === activeStyle.value;
		return matchesStyle && searchTerms.some((term): boolean => term.includes(searchTerm.value));
	});
});

const toast = reactive({ show: false, text: '' });
let toastTimer: number | undefined;

onBeforeUnmount((): void => {
	window.clearTimeout(toastTimer);
});

async function copyName(name: string): Promise<void> {
	// Clipboard API 需要安全上下文
	try {
		await navigator.clipboard.writeText(name);
	} catch {
		const input = document.createElement('textarea');
		input.value = name;
		input.readOnly = true;
		input.style.position = 'fixed';
		input.style.opacity = '0';
		document.body.appendChild(input);
		input.select();
		try {
			document.execCommand('copy');
		} finally {
			input.remove();
		}
	}

	toast.text = name;
	toast.show = true;
	window.clearTimeout(toastTimer);
	toastTimer = window.setTimeout((): void => {
		toast.show = false;
	}, TOAST_DURATION_MS);
}
</script>

<template>
	<div>
		<div class="icon-toolbar">
			<SyInput
				v-model="searchText"
				class="icon-search"
				type="border"
				width="100%"
				placeholder="搜索图标名称或组件名"
				:input-attrs="{ 'aria-label': '搜索图标' }"
				clearable
			>
				<template #prefix>
					<SyIcon name="search" :size="16" aria-hidden="true" />
				</template>
			</SyInput>

			<div class="icon-style-switch" role="group" aria-label="图标样式">
				<label v-for="option in ICON_STYLE_OPTIONS" :key="option.value" class="icon-style-option">
					<input
						v-model="activeStyle"
						class="icon-style-input"
						type="radio"
						:name="styleGroupName"
						:value="option.value"
					/>
					<span class="icon-style-label">{{ option.label }}</span>
				</label>
			</div>
		</div>

		<p v-if="searchTerm" class="icon-feedback" role="status">
			{{ visibleIcons.length ? `找到 ${visibleIcons.length} 个图标` : '未找到匹配的图标' }}
		</p>

		<div v-if="visibleIcons.length" class="icon-grid">
			<button
				v-for="icon in visibleIcons"
				:key="icon.name"
				class="icon-card"
				type="button"
				:title="`点击复制：${icon.name}`"
				@click="copyName(icon.name)"
			>
				<div class="icon-preview" aria-hidden="true">
					<SyIcon :name="icon.name" />
				</div>
				<div class="icon-name">{{ icon.name }}</div>
			</button>
		</div>
		<div v-if="toast.show" class="toast" role="status">已复制：{{ toast.text }}</div>
	</div>
</template>

<style lang="less" scoped>
.icon-toolbar {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 12px;
	margin-bottom: 16px;
}

.icon-search {
	flex: 1 1 240px;
	min-width: 0;
	max-width: 320px;
}

.icon-style-switch {
	display: inline-flex;
	flex-wrap: wrap;
	gap: 4px;
	padding: 4px;
	border: 1px solid var(--vp-c-divider);
	border-radius: 10px;
	background: var(--vp-c-bg-soft);
}

.icon-style-option {
	position: relative;
	cursor: pointer;
}

.icon-style-input {
	position: absolute;
	width: 1px;
	height: 1px;
	opacity: 0;
}

.icon-style-label {
	display: block;
	padding: 4px 14px;
	border-radius: 6px;
	color: var(--vp-c-text-2);
	font-size: 14px;
	font-weight: 500;
}

.icon-style-input:checked + .icon-style-label {
	background: var(--vp-c-brand-soft);
	color: var(--vp-c-brand-1);
}

.icon-style-input:focus-visible + .icon-style-label {
	outline: 2px solid var(--vp-c-brand-1);
	outline-offset: 2px;
}

.icon-feedback {
	margin: 0 0 12px;
	font-size: 13px;
	color: var(--vp-c-text-2);
}

.icon-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(min(132px, 100%), 1fr));
	gap: 12px;
}

.icon-card {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;

	padding: 14px 10px;
	border-radius: 14px;
	border: 1px solid var(--vp-c-divider);
	background: var(--vp-c-bg);
	color: var(--vp-c-text-1);
	cursor: pointer;

	transition:
		transform 0.12s ease,
		box-shadow 0.12s ease,
		border-color 0.12s ease;
	user-select: none;

	&:hover {
		transform: translateY(-1px);
		border-color: var(--vp-c-brand-1);
		box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
	}

	&:active {
		transform: translateY(0px) scale(0.99);
		box-shadow: 0 6px 16px rgba(0, 0, 0, 0.07);
	}

	&:focus-visible {
		outline: 2px solid var(--vp-c-brand-1);
		outline-offset: 2px;
	}
}

.icon-preview {
	display: grid;
	place-items: center;
	width: 56px;
	height: 56px;
	border-radius: 12px;
	background: var(--vp-c-bg-soft);
	font-size: 26px;
}

.icon-name {
	margin-top: 10px;
	font-size: 12px;
	line-height: 1.2;
	color: var(--vp-c-text-2);
	overflow-wrap: anywhere;
	text-align: center;
}

.toast {
	position: fixed;
	z-index: 30;
	left: 50%;
	bottom: 22px;
	transform: translateX(-50%);
	padding: 10px 14px;
	border-radius: 999px;
	font-size: 13px;

	background: rgba(0, 0, 0, 0.82);
	color: #fff;
	box-shadow: 0 12px 28px rgba(0, 0, 0, 0.18);
}
</style>
