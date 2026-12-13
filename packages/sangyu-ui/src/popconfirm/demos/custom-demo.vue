<script setup lang="ts">
import { useTemplateRef, type CSSProperties } from 'vue';
import { SySave } from '@sangyu-ui/icons';
import { SyButton, SyPopconfirm } from 'sangyu-ui';

/** 演示面板样式、操作按钮和内容插槽的组合 */
defineOptions({ name: 'PopconfirmCustomDemo' });

const container = useTemplateRef<HTMLElement>('container');
const panelStyle: CSSProperties = {
	width: '18rem',
	'--sy-popconfirm-radius': '1rem',
	'--sy-popconfirm-padding': '1rem',
};
</script>

<template>
	<div ref="container">
		<SyPopconfirm
			type="warning"
			ok-text="覆盖草稿"
			cancel-text="保留原稿"
			:popup-container="container ?? undefined"
			:custom-style="panelStyle"
			:ok-button-props="{ type: 'border', color: 'warning' }"
			:cancel-button-props="{ type: 'flat' }"
		>
			<SyButton>保存新版本</SyButton>
			<template #icon>
				<SySave />
			</template>
			<template #content>
				<strong>覆盖已保存的草稿？</strong>
				<br />
				保存后，其他编辑者将看到这个版本。
			</template>
		</SyPopconfirm>
	</div>
</template>
