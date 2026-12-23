<script setup lang="ts">
import { computed, ref } from 'vue';
import { SyButton, SyModal, ThemeProvider } from 'sangyu-ui';
import type { ThemeMode, ThemeOverride } from 'sangyu-ui';

// 每档保留上一层的覆盖，便于比较三层 Token 的优先级
const SPACING_EXAMPLES = {
	preset: {},
	base: { base: { spacing: { md: '28px' } } },
	semantic: {
		base: { spacing: { md: '28px' } },
		semantic: { spacing: { md: '22px' } },
	},
	component: {
		base: { spacing: { md: '28px' } },
		semantic: { spacing: { md: '22px' } },
		components: { modal: { bodyPadding: '10px' } },
	},
} satisfies Record<string, ThemeOverride>;

const visible = ref(false);
const mode = ref<ThemeMode>('light');
const example = ref<keyof typeof SPACING_EXAMPLES>('preset');
const tokens = computed((): ThemeOverride => {
	const selected: ThemeOverride = SPACING_EXAMPLES[example.value];
	return {
		...selected,
		components: { modal: { width: '25rem', ...selected.components?.modal } },
	};
});

function toggleTheme(): void {
	mode.value = mode.value === 'light' ? 'dark' : 'light';
}
</script>

<template>
	<ThemeProvider :mode="mode" :tokens="tokens">
		<SyButton @click="visible = true">阅读设置</SyButton>
		<SyModal v-model:visible="visible" title="阅读设置">
			<p>当前主题：{{ mode === 'dark' ? '深色' : '浅色' }}</p>
			<SyButton type="border" @click="toggleTheme">切换主题</SyButton>
			<label>
				正文留白
				<select v-model="example">
					<option value="preset">默认 · 16px</option>
					<option value="base">覆盖基础层 · 28px</option>
					<option value="semantic">再覆盖语义层 · 22px</option>
					<option value="component">再覆盖组件层 · 10px</option>
				</select>
			</label>
			<template #footer="{ cancel }">
				<SyButton @click="cancel">完成</SyButton>
			</template>
		</SyModal>
	</ThemeProvider>
</template>
