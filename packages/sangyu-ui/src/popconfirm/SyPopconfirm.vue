<script setup lang="ts">
import { shallowRef, useId } from 'vue';
import { NOTIFICATION_ICON_PATHS } from '../notification/constants';
import SyButton from '../button';
import PopconfirmLayer from './components/PopconfirmLayer.vue';
import PopconfirmTrigger from './components/PopconfirmTrigger';
import { usePopconfirm } from './composables/usePopconfirm';
import { POPCONFIRM_DEFAULTS, POPCONFIRM_PLACEMENTS } from './constants';
import type { PopconfirmEmits, PopconfirmProps, PopconfirmSlots } from './Popconfirm.type';
import './style/index.less';

/**
 * 展示与触发按钮关联的非模态确认气泡
 */
defineOptions({ name: 'SyPopconfirm', inheritAttrs: false });

const props = withDefaults(defineProps<PopconfirmProps>(), POPCONFIRM_DEFAULTS);
defineSlots<PopconfirmSlots>();
const emit = defineEmits<PopconfirmEmits>();
const panelId = useId();
const anchor = shallowRef<HTMLElement | null>(null);
const { visible, busy, requestVisible, confirm, cancel } = usePopconfirm(props, emit);
</script>

<template>
	<PopconfirmTrigger
		v-bind="$attrs"
		aria-haspopup="dialog"
		:aria-expanded="visible"
		:aria-controls="visible && anchor ? panelId : undefined"
		@anchor="anchor = $event"
		@click="requestVisible(!visible)"
		@keydown.esc="requestVisible(false)"
	>
		<slot />
	</PopconfirmTrigger>
	<PopconfirmLayer
		v-if="visible && anchor"
		:anchor="anchor"
		:panel-id="panelId"
		:placement="POPCONFIRM_PLACEMENTS[position]"
		:popup-container="popupContainer"
		:custom-style="customStyle"
		@dismiss="requestVisible(false)"
	>
		<div class="sy-popconfirm-body">
			<span class="sy-popconfirm-icon" :data-type="type" aria-hidden="true">
				<slot name="icon">
					<svg width="1em" height="1em" viewBox="0 0 640 640" fill="currentColor">
						<path :d="NOTIFICATION_ICON_PATHS[type]" />
					</svg>
				</slot>
			</span>
			<span :id="panelId + '-label'">
				<slot name="content">{{ content }}</slot>
			</span>
		</div>
		<div class="sy-popconfirm-actions">
			<SyButton data-sy-popconfirm-cancel size="small" type="border" v-bind="cancelButtonProps" @click="cancel">
				{{ cancelText }}
			</SyButton>
			<SyButton size="small" v-bind="okButtonProps" :loading="busy" @click="confirm">{{ okText }}</SyButton>
		</div>
	</PopconfirmLayer>
</template>
