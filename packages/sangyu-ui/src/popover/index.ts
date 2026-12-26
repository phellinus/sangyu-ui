import { withInstall } from '@sangyu-ui/utils';
import type { ComponentWithInstall } from '../Component.type';
import Popover from './SyPopover.vue';

/**
 * 提供支持按需使用和全局安装的气泡卡片
 */
export const SyPopover: ComponentWithInstall<typeof Popover> = withInstall(Popover);
export type * from './Popover.type';
export default SyPopover;
