import { withInstall } from '@sangyu-ui/utils';

import SySkeletonComponent from './SySkeleton.vue';
import { SySkeletonLine, SySkeletonShape } from './components';

import type { ComponentWithInstall } from '../Component.type';

/** 提供加载占位和正文切换，并支持安装关联的骨架子组件 */
const SySkeleton: ComponentWithInstall<typeof SySkeletonComponent> = withInstall(SySkeletonComponent, [
	SySkeletonLine,
	SySkeletonShape,
]);

export { SySkeleton, SySkeletonLine, SySkeletonShape };
export type * from './Skeleton.type';
export default SySkeleton;
