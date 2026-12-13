import { cloneVNode, defineComponent, isVNode, type ComponentPublicInstance, type VNode } from 'vue';
import { filterEmpty } from '@sangyu-ui/utils';

/**
 * 把事件和无障碍属性绑定到调用方提供的单个触发元素
 */
export default defineComponent({
	name: 'PopconfirmTrigger',
	inheritAttrs: false,
	emits: ['anchor'],
	setup(_props, { attrs, slots, emit }): () => VNode | null {
		function bindAnchor(value: Element | ComponentPublicInstance | null): void {
			const el: unknown = value && '$el' in value ? value.$el : value;
			emit('anchor', el instanceof HTMLElement ? el : null);
		}

		return (): VNode | null => {
			const nodes = filterEmpty(slots.default?.());
			const [node] = nodes;
			if (nodes.length !== 1 || !isVNode(node) || typeof node.type === 'symbol') {
				return null;
			}

			// 合并调用方的模板引用，让业务侧仍然能访问原按钮
			return cloneVNode(node, { ...attrs, ref: bindAnchor }, true);
		};
	},
});
