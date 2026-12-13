import type { TooltipProps } from '../tooltip/Tooltip.type'

/** 配置单行文本省略和全文提示 */
export interface EllipseTextProps {
    /** 需要显示的完整文本 */
    text: string
    /** 溢出时优先保留的末尾字素数，默认为零 */
    suffixLength?: number
    /** 最大显示宽度，数字按像素处理，字符串支持 CSS 长度和百分比 */
    maxWidth?: number | string
    /** 发生省略时是否允许查看全文提示，默认开启 */
    showTooltip?: boolean
    /** 全文提示相对文本的位置，默认在上方 */
    tooltipPlacement?: TooltipProps['placement']
}
