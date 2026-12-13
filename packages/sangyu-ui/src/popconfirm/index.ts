import { withInstall } from '@sangyu-ui/utils';
import type { ComponentWithInstall } from '../Component.type';
import SyPopconfirmComponent from './SyPopconfirm.vue';

export const SyPopconfirm: ComponentWithInstall<typeof SyPopconfirmComponent> = withInstall(SyPopconfirmComponent);

export type * from './Popconfirm.type';

export default SyPopconfirm;
