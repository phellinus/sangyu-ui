import { withInstall } from '@sangyu-ui/utils';
import type { ComponentWithInstall } from '../Component.type';
import SyEllipseTextComponent from './SyEllipseText.vue';

/** 提供可单独安装的单行文本省略组件 */
export const SyEllipseText: ComponentWithInstall<typeof SyEllipseTextComponent> = withInstall(SyEllipseTextComponent);

export type { EllipseTextProps } from './EllipseText.type';
export default SyEllipseText;
