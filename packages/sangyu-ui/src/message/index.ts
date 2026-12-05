import { createMessage } from './Message.service';

/**
 * 提供按需导入即可调用的全局提示服务
 */
export const SyMessage = createMessage();

export { createMessage };
export type { MessagePosition, MessageType } from './constants';
export type { MessageConfig, MessageHandle, MessageService } from './Message.type';
export default SyMessage;
