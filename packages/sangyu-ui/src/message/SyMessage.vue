<script setup lang="ts">
import { computed } from 'vue';
import MessageItem from './components/MessageItem.vue';
import { MESSAGE_POSITIONS, type MessagePosition } from './constants';
import type { MessageRecord } from './Message.type';
import './style/index.less';

/**
 * 将消息按屏幕位置渲染为独立的堆叠容器
 */
defineOptions({ name: 'SyMessageHost' });

interface MessageGroup {
	position: MessagePosition;
	items: readonly MessageRecord[];
}

const props = defineProps<{ items: readonly MessageRecord[] }>();
const emit = defineEmits<{ close: [key: number] }>();
const groups = computed((): MessageGroup[] =>
	MESSAGE_POSITIONS.map(
		(position): MessageGroup => ({
			position,
			items: props.items.filter((item): boolean => item.position === position),
		}),
	).filter((group): boolean => group.items.length > 0),
);
</script>

<template>
	<div v-for="group in groups" :key="group.position" class="sy-message-stack" :data-position="group.position">
		<MessageItem v-for="item in group.items" :key="item.key" :item="item" @close="emit('close', item.key)" />
	</div>
</template>
