import { withInstall } from '@sangyu-ui/utils';

import SyTextareaComponent from './SyTextarea.vue';

import type { ComponentWithInstall } from '../Component.type';

const SyTextarea: ComponentWithInstall<typeof SyTextareaComponent> = withInstall(SyTextareaComponent);

export { SyTextarea };
export type * from './Textarea.type';
export default SyTextarea;
