<docs>
---
title: SyIcon 参数示例
---
`SyIcon` 支持以下核心参数：

- `name`: 内置图标的注册名，和上方列表一致。
- `component`: 直接传入一个 SVG/Vue 组件，跳过 name 解析。
- `size`: 数字（px）或字符串（如 `1.5em`），用于控制宽高与字体大小。
- `color`: 传入任意 CSS 颜色，内部使用 `currentColor` 统一驱动 stroke/fill。
- `strokeWidth`: 覆盖原始 SVG 的描边粗细。
- `spin`: 让图标以 1s 线性动画旋转（适合 loading）。
- `default slot`: 当 `name` / `component` 都缺失时可渲染占位内容。
</docs>

<template>
	<div class="icon-use">
		<section class="demo-card">
			<header>
				<h3>属性联动</h3>
				<p>通过 v-model 控制 name / size / color / strokeWidth / spin。</p>
			</header>

			<div class="live-preview">
				<SyIcon
					:name="controls.name"
					:size="previewSize"
					:color="previewColor"
					:stroke-width="previewStrokeWidth"
					:spin="controls.spin"
					class="live-icon"
				/>
				<div class="preview-meta">
					<div>
						<strong>name:</strong>
						{{ controls.name }}
					</div>
					<div>
						<strong>size:</strong>
						{{ previewSize }}px
					</div>
					<div>
						<strong>stroke:</strong>
						{{ previewStrokeWidth ?? '默认' }}
					</div>
					<div>
						<strong>spin:</strong>
						{{ controls.spin ? '是' : '否' }}
					</div>
				</div>
			</div>

			<SyForm :model="controls" layout="vertical" class="control-panel">
				<SyFormItem name="name" label="名称">
					<SySelect
						v-model="controls.name"
						:options="NAME_OPTIONS"
						:virtual="false"
						placeholder="选择图标"
						aria-label="图标名称"
						width="100%"
					/>
				</SyFormItem>
				<SyFormItem name="size" label="尺寸（px）">
					<SyInput
						v-model="controls.size"
						native-type="number"
						:input-attrs="SIZE_INPUT_ATTRS"
						width="100%"
						@blur="controls.size = String(previewSize)"
					/>
				</SyFormItem>
				<SyFormItem name="color" label="颜色">
					<SyInput
						v-model="controls.color"
						:input-attrs="{ 'aria-label': '颜色' }"
						placeholder="输入 CSS 颜色"
						width="100%"
					>
						<template #prefix>
							<span class="color-swatch" :style="{ backgroundColor: previewColor }" aria-hidden="true" />
						</template>
					</SyInput>
				</SyFormItem>
				<SyFormItem name="strokeWidth" label="描边宽度">
					<SyInput
						v-model="controls.strokeWidth"
						native-type="number"
						:input-attrs="STROKE_INPUT_ATTRS"
						placeholder="默认"
						width="100%"
						@blur="controls.strokeWidth = String(previewStrokeWidth ?? '')"
					/>
				</SyFormItem>
				<SyFormItem name="spin" :show-label="false" class="spin-field">
					<SySwitch :model-value="controls.spin" @update:model-value="controls.spin = $event === true">
						启用旋转
					</SySwitch>
				</SyFormItem>
			</SyForm>
		</section>

		<section class="demo-card">
			<header>
				<h3>component / slot</h3>
				<p>直接传组件或使用默认插槽自定义占位。</p>
			</header>

			<div class="example-row">
				<div class="example">
					<p class="label">component</p>
					<SyIcon :component="SyLike" size="40" color="#FF6B6B" />
				</div>
				<div class="example">
					<p class="label">name + spin</p>
					<SyIcon name="loading" :size="36" color="#165DFF" :stroke-width="4" spin />
				</div>
				<div class="example">
					<p class="label">slot fallback</p>
					<SyIcon :size="40">
						<span class="slot-fallback">?</span>
					</SyIcon>
				</div>
			</div>
		</section>
	</div>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue';
import { SyIcon, SyLike } from '@sangyu-ui/icons';
import { SyForm, SyFormItem, SyInput, SySelect, SySwitch, type SelectOption } from 'sangyu-ui';

const NAME_OPTIONS = ['aim', 'loading', 'loading-four', 'search', 'share', 'like', 'close', 'tag'].map(
	(name): SelectOption => ({ label: name, value: name }),
);

const DEFAULT_SIZE = 44;
const SIZE_INPUT_ATTRS = { min: 16, max: 120, 'aria-label': '图标尺寸' };
const STROKE_INPUT_ATTRS = { min: 1, max: 8, 'aria-label': '描边宽度' };

const controls = reactive({
	name: 'loading',
	size: String(DEFAULT_SIZE),
	color: '#000000',
	strokeWidth: '4',
	spin: true,
});

// 数字输入框保留正在编辑的文本，预览只使用合法的数值
function readPreviewNumber(value: string, limits: { min: number; max: number }): number | undefined {
	const parsed = value.trim() === '' ? NaN : Number(value);
	if (!Number.isFinite(parsed)) {
		return undefined;
	}

	return Math.min(limits.max, Math.max(limits.min, parsed));
}

const previewSize = computed((): number => readPreviewNumber(controls.size, SIZE_INPUT_ATTRS) ?? DEFAULT_SIZE);
const previewColor = computed((): string | undefined => controls.color.trim() || undefined);
const previewStrokeWidth = computed((): number | undefined =>
	readPreviewNumber(controls.strokeWidth, STROKE_INPUT_ATTRS),
);
</script>

<style lang="less" scoped>
.icon-use {
	display: flex;
	flex-direction: column;
	gap: 24px;
}

.demo-card {
	padding: 20px;
	border: 1px solid rgba(0, 0, 0, 0.08);
	border-radius: 16px;
	background: #fff;

	header {
		margin-bottom: 16px;

		h3 {
			margin: 0;
			font-size: 16px;
		}

		p {
			margin: 4px 0 0;
			font-size: 13px;
			color: rgba(0, 0, 0, 0.55);
		}
	}
}

.live-preview {
	display: flex;
	align-items: center;
	gap: 18px;
	margin-bottom: 18px;
}

.live-icon {
	font-size: 0;
	width: 72px;
	height: 72px;
	display: grid;
	place-items: center;
	border-radius: 16px;
	background: rgba(22, 93, 255, 0.08);
}

.preview-meta {
	font-size: 13px;
	line-height: 1.6;
}

.control-panel {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(min(160px, 100%), 1fr));
	gap: 12px 16px;

	:deep(.sy-form-item) {
		min-width: 0;
		margin-bottom: 0;
	}
}

.spin-field {
	align-self: end;
}

.color-swatch {
	display: block;
	width: 14px;
	height: 14px;
	border: 1px solid var(--sy-color-border);
	border-radius: 4px;
}

.example-row {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
	gap: 16px;
}

.example {
	border: 1px dashed rgba(0, 0, 0, 0.1);
	border-radius: 12px;
	padding: 16px;
	text-align: center;
}

.label {
	margin-bottom: 10px;
	font-size: 13px;
	color: rgba(0, 0, 0, 0.6);
}

.slot-fallback {
	font-size: 18px;
	font-weight: 600;
}
</style>
