<script setup lang="ts">
import { onScopeDispose, shallowRef, useId, useTemplateRef, watch } from 'vue';
import Trigger from '../popconfirm/components/PopconfirmTrigger';
import { POPCONFIRM_PLACEMENTS } from '../popconfirm/constants';
import PopoverLayer from './components/PopoverLayer.vue';
import type { PopoverEmits, PopoverProps, PopoverSlots } from './Popover.type';
import { usePopoverVisibility } from './composables/usePopoverVisibility';
import { POPOVER_DEFAULTS, POPOVER_LEAVE_DELAY } from './constants';
import './style/index.less';

const props = withDefaults(defineProps<PopoverProps>(), POPOVER_DEFAULTS);
const emit = defineEmits<PopoverEmits>();
defineSlots<PopoverSlots>();

const { visible, request } = usePopoverVisibility(props, emit);
const id = useId();
const anchor = shallowRef<HTMLElement | null>(null);
const layer = useTemplateRef<InstanceType<typeof PopoverLayer>>('layer');
let timer: ReturnType<typeof setTimeout> | undefined;
let restoring = false;

const hold = (): void => {
	clearTimeout(timer);
	timer = undefined;
};

const enter = (): void => {
	hold();
	if (props.trigger === 'hover') {
		request(true);
	}
};

const leave = (): void => {
	hold();
	if (props.trigger === 'hover') {
		timer = setTimeout((): void => {
			// 正在用键盘操作的用户可以把指针移出卡片
			if (!anchor.value?.matches(':focus-within') && !layer.value?.hasFocus()) {
				request(false);
			}
		}, POPOVER_LEAVE_DELAY);
	}
};

const focusTrigger = (): void => {
	if (!restoring && (props.trigger === 'focus' || props.trigger === 'hover')) {
		request(true);
	}
};

const restoreFocus = (): void => {
	// Escape 关闭 focus 模式后，把焦点还给触发器时要跳过这次打开请求
	restoring = true;
	anchor.value?.focus({ preventScroll: true });
	restoring = false;
};

const openContext = (event: MouseEvent): void => {
	if (!props.disabled && props.trigger === 'contextMenu') {
		event.preventDefault();
		request(true);
	}
};

const enterPanel = (event: KeyboardEvent): void => {
	if (!event.shiftKey && layer.value) {
		event.preventDefault();
		layer.value.focus();
	}
};

watch([visible, (): PopoverProps['trigger'] => props.trigger], hold);
onScopeDispose(hold);
</script>

<template>
	<Trigger
		v-bind="$attrs"
		aria-haspopup="dialog"
		:aria-expanded="visible"
		:aria-controls="visible && anchor ? id : undefined"
		@anchor="anchor = $event"
		@mouseenter="enter"
		@mouseleave="leave"
		@focusin="focusTrigger"
		@click="props.trigger === 'click' && request(!visible)"
		@contextmenu="openContext"
		@keydown.tab="enterPanel"
	>
		<slot />
	</Trigger>
	<PopoverLayer
		v-if="visible && anchor"
		ref="layer"
		:anchor="anchor"
		:panel-id="id"
		:label="panelLabel"
		:placement="POPCONFIRM_PLACEMENTS[position]"
		:show-arrow="showArrow"
		:popup-container="popupContainer"
		:custom-style="customStyle"
		@mouseenter="hold"
		@mouseleave="leave"
		@dismiss="request(false)"
		@restore-focus="restoreFocus"
	>
		<template v-if="title || $slots.title" #title>
			<slot name="title">{{ title }}</slot>
		</template>
		<slot name="content">{{ content }}</slot>
	</PopoverLayer>
</template>
