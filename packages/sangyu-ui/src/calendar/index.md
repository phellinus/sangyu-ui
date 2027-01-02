# SyCalendar 日历

按月浏览和选择日期，可在日期格中展示日程。标准视图适合安排日程，紧凑视图适合侧栏和窄容器。选中日期与可见月份分别管理，翻月后仍会保留原来的选中值。

## 基础用法

用 `default-value` 指定初始选中日期。没有指定月份时，日历从选中日期所在的月份打开。以下示例使用 `today` 固定今天，方便对照描边和选中实底。

<demo src="./demos/basic-demo.vue"></demo>

## 受控日期和月份

通过 `v-model` 绑定选中日期，传入 `null` 可以清空选中。用 `v-model:month` 绑定可见月份。试着点击「浏览 6 月」，再观察选中日期是否仍是 5 月 20 日。

<demo src="./demos/controlled-demo.vue"></demo>

## 展示日程

用 `events` 将日程与日期关联。标准视图按传入顺序最多显示两条，剩余条目显示为「+N 项」。点击当天的日期格或「+N 项」会选择当天，页面可以用绑定值展示完整日程。

<demo src="./demos/schedule-demo.vue"></demo>

## 紧凑视图与深色主题

将 `view` 设为 `compact`，日历会用圆点标记有日程的日期。配合 `ThemeProvider` 可以在同一个日历上切换浅色和深色。

<demo src="./demos/compact-demo.vue"></demo>

## 选择器视图与日期范围

将 `view` 设为 `picker`，每个月固定显示六周。示例初始显示 5 月 28 日至 6 月 2 日，支持切换单月和双月。重新选择时，先点击起始日期，再将鼠标移到候选结束日期或用方向键移动焦点，最后点击日期或按 Enter 确认。

通过 `range-highlight` 传入起点、终点和预览状态。应用通过 `select` 提交范围，通过 `date-preview` 更新预览。`model-value` 仍用于单日期。双月默认在第一个月显示「上一月」和「今天」，在最后一个月显示「下一月」。示例使用 `#header` 自定义导航，并调用 `focus()` 将焦点移入日期网格。

<demo src="./demos/picker-demo.vue"></demo>

## 禁用日期

`disabled-date` 返回 `true` 的日期会禁止选择。禁用日期仍占据网格位置，也可以通过方向键聚焦和朗读，方便查看完整月份。

<demo src="./demos/disabled-date-demo.vue"></demo>

## 设置每周起始日

`week-starts-on` 默认为 `1`（星期一），取值范围是 `0`（星期日）到 `6`（星期六）。切换后，表头、日期列和 Home、End 的定位会同步更新。

<demo src="./demos/week-start-demo.vue"></demo>

## 自定义日期格

`#date-cell` 可读取日期状态和当天的全部日程，用于替换日期数字下方的默认内容。示例将日程标题换成任务数量。插槽渲染在日期按钮中，内容应使用文本或其他非交互元素。

<demo src="./demos/date-cell-demo.vue"></demo>

## 监听日历事件

使用 `@month-change` 获取新月份和操作来源，可据此加载对应月份的日程。使用 `@select` 获取激活的日期。可以点击切月按钮、用方向键跨月，或者点击相邻月份的日期，对比不同的操作来源。

<demo src="./demos/interaction-demo.vue"></demo>

## API

### 属性

| 属性                      | 类型                              | 默认值                               | 说明                                                      |
| ------------------------- | --------------------------------- | ------------------------------------ | --------------------------------------------------------- |
| `model-value` / `v-model` | `CalendarDate \| null`            | `undefined`                          | 受控选中日期，`null` 表示未选中                           |
| `default-value`           | `CalendarDate`                    | `undefined`                          | 非受控模式的初始选中日期                                  |
| `month` / `v-model:month` | `CalendarMonth`                   | `undefined`                          | 受控可见月份                                              |
| `default-month`           | `CalendarMonth`                   | 初始选中日期所在月，否则为今天所在月 | 非受控模式的初始可见月份                                  |
| `view` | `'month' \| 'compact' \| 'picker'` | `'month'` | 标准、紧凑或固定六周的选择器视图 |
| `months-to-show` | `1 \| 2` | `1` | `picker` 视图显示的连续月份数 |
| `range-highlight` | `CalendarRangeHighlight` | `undefined` | `picker` 视图的范围高亮。`start` 为起点，`end` 可省略，`preview: true` 表示预览结束日期 |
| `events`                  | `readonly CalendarEvent[]`        | `[]`                                 | 按业务日期关联的日程                                      |
| `week-starts-on`          | `CalendarWeekday`                 | `1`                                  | 周起始日，`0` 表示星期日，`6` 表示星期六                  |
| `disabled-date`           | `(date: CalendarDate) => boolean` | `undefined`                          | 返回 `true` 禁止选择该日期                                |
| `today`                   | `CalendarDate`                    | 本地日期                             | 指定今天，可用于固定示例日期或让 SSR 与客户端使用同一日期 |
| `custom-style` | `string \| CSSProperties` | `undefined` | 应用于日历根节点的内联样式 |

`CalendarDate` 为 `YYYY-MM-DD` 格式的公历日期，例如 `2026-05-20`。`CalendarMonth` 为 `YYYY-MM` 格式，例如 `2026-05`。

在受控模式下，父组件通过相应的 `v-model` 接收并回传新值。直接更新选中日期时，可见月份会保持原值，需要时可同步更新 `month`。直接更新 `month` 不触发用户交互事件。

### 事件

| 事件                | 参数                                                      | 触发时机                                   |
| ------------------- | --------------------------------------------------------- | ------------------------------------------ |
| `update:modelValue` | `date: CalendarDate`                                      | 激活可选日期且选中值发生变化               |
| `update:month`      | `month: CalendarMonth`                                    | 用户操作请求切换到不同月份                 |
| `month-change`      | `month: CalendarMonth, source: CalendarMonthChangeSource` | 与 `update:month` 同时触发，并提供操作来源 |
| `select`            | `date: CalendarDate`                                      | 激活可选日期，重复激活同一天也会触发       |
| `date-preview` | `date: CalendarDate \| null` | 鼠标进入日期格或日期获得焦点时触发，目标不可选或鼠标离开日历时传入 `null` |

`month-change` 的来源包括 `navigation`（上一月或下一月按钮）、`keyboard`（键盘操作跨月）、`today`（点击「今天」跨月）和 `select`（激活相邻月份日期）。点击「今天」会定位并聚焦今天，保留当前选中值。

### 插槽

| 插槽        | 参数                 | 说明                                                 |
| ----------- | -------------------- | ---------------------------------------------------- |
| `date-cell` | `cell: CalendarCell` | 替换日期号下方的日程标签或圆点，保留日期号和选择行为 |
| `header` | `scope: CalendarHeaderScope` | 替换每月的默认标题和导航。提供 `month`、`title`、从 0 开始的 `index`、面板总数 `count`、`hasPrevious`、`hasNext` 与 `previousMonth()`、`nextMonth()` |

插槽直接接收日期格字段，例如 `#date-cell="{ date, events, selected }"`。

| `CalendarCell` 字段 | 类型                       | 说明               |
| ------------------- | -------------------------- | ------------------ |
| `date`              | `CalendarDate`             | 完整日期           |
| `day`               | `number`                   | 日期所属月份的日号 |
| `outside`           | `boolean`                  | 是否属于相邻月份   |
| `today`             | `boolean`                  | 是否为今天         |
| `selected`          | `boolean`                  | 是否为选中日期     |
| `disabled`          | `boolean`                  | 是否禁止选中       |
| `events`            | `readonly CalendarEvent[]` | 当天全部日程       |
| `rangePart` | `'start' \| 'middle' \| 'end' \| 'single' \| undefined` | 日期在高亮范围中的位置，`single` 表示单日范围或尚未选择终点的起始日 |

### 实例方法

| 方法 | 返回值 | 说明 |
| --- | --- | --- |
| `focus()` | `Promise<void>` | 将焦点移到当前可见月份中的活动日期，可通过 `CalendarExpose` 为模板引用声明类型 |

### 日程数据

| `CalendarEvent` 字段 | 类型                                  | 说明                       |
| -------------------- | ------------------------------------- | -------------------------- |
| `id`                 | `string \| number`                    | 同一天内稳定且唯一的键     |
| `date`               | `CalendarDate`                        | 日程所属日期               |
| `title`              | `string`                              | 日程标题                   |
| `tone`               | `'primary' \| 'success' \| 'warning'` | 可选语义色，默认 `primary` |

## 键盘操作

| 按键                | 操作                                             |
| ------------------- | ------------------------------------------------ |
| Tab / Shift + Tab   | 进入或离开日期网格，双月共用一个日期 Tab 停靠点 |
| ← / →               | 移至上一天或下一天                               |
| ↑ / ↓               | 移至上一周或下一周的同一列                       |
| Home / End          | 移至当前周的第一天或最后一天                     |
| Page Up / Page Down | 移至上一月或下一月的同一天，目标月不足时移至月底 |
| Shift + Page Up / Page Down | `picker` 视图中移至上一年或下一年的同一天 |
| Enter / Space       | 激活当前聚焦的可选日期                           |
