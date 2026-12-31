<template>
	<ThemeProvider :tokens="tokens">
		<label :for="textareaId">个性化留言</label>
		<SyTextarea :id="textareaId" v-model="message" placeholder="在局部主题下输入留言" show-count />
	</ThemeProvider>
</template>

<script setup lang="ts">
import { ref, useId } from 'vue';

import { SyTextarea, ThemeProvider } from 'sangyu-ui';
import type { ThemeOverride } from 'sangyu-ui';

const tokens: ThemeOverride = {
	components: {
		textarea: { radius: '16px', paddingInline: '16px', countColor: 'var(--sy-color-primary)' },
	},
};

const textareaId = useId();
const message = ref('');
</script>
