<docs>
---
title: 图标库
---
选择图标样式，点击卡片复制名称
</docs>

<script setup lang="ts">
import { SyIcon } from '@sangyu-ui/icons';
import { computed, onBeforeUnmount, reactive, shallowRef, useId } from 'vue';
import { builtInIcons } from '../../src/built-in-icons';

const ICON_STYLE_OPTIONS = [
	{ value: 'outline', label: '线形', suffix: '' },
	{ value: 'filled', label: '面性', suffix: '-filled' },
	{ value: 'duotone', label: '双线性', suffix: '-duotone' },
] as const;
const TOAST_DURATION_MS = 1200;

type IconStyle = (typeof ICON_STYLE_OPTIONS)[number]['value'];

const activeStyle = shallowRef<IconStyle>('outline');
const styleGroupName = useId();
// 直接读取内置图标的注册名，避免展示别名或手动维护另一份清单
const iconNames = Object.keys(builtInIcons).sort();
const visibleIconNames = computed((): string[] => {
	return iconNames.filter((name): boolean => {
		const style =
			ICON_STYLE_OPTIONS.find(({ suffix }): boolean => suffix !== '' && name.endsWith(suffix))?.value ??
			'outline';
		return style === activeStyle.value;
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

		<div class="icon-grid">
			<button
				v-for="name in visibleIconNames"
				:key="name"
				class="icon-card"
				type="button"
				:title="`点击复制：${name}`"
				@click="copyName(name)"
			>
				<div class="icon-preview" aria-hidden="true">
					<SyIcon :name="name" />
				</div>
				<div class="icon-name">{{ name }}</div>
			</button>
		</div>
		<div v-if="toast.show" class="toast" role="status">已复制：{{ toast.text }}</div>
	</div>
</template>

<style lang="less" scoped>
.icon-style-switch {
	display: inline-flex;
	gap: 4px;
	margin-bottom: 16px;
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
