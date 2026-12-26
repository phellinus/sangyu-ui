import { withInstall } from '@sangyu-ui/utils';
import type { ComponentWithInstall } from '../Component.type';
import ModalComponent from './SyModal.vue';

/**
 * 提供可按需安装的模态对话框
 */
export const SyModal: ComponentWithInstall<typeof ModalComponent> = withInstall(ModalComponent);

export type { ModalProps, ModalEmits, ModalSlots } from './Modal.type';
export default SyModal;
