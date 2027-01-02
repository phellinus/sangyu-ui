interface ComponentEntry {
	name: string;
	label: string;
	link: string;
	description: string;
}

interface ComponentGroup {
	id: string;
	title: string;
	description: string;
	items: ComponentEntry[];
}

/** 文档中已提供的组件入口，同时用于组件概览与侧栏导航。 */
export const componentCatalog: ComponentGroup[] = [
	{
		id: 'basic',
		title: '基础组件',
		description: '从一次点击、一枚图标开始，建立界面的基础语言。',
		items: [
			{
				name: 'SyLayout',
				label: '布局',
				link: '/components/layout/',
				description: '用页头、侧栏、内容和页脚组合响应式页面骨架。',
			},
			{
				name: 'SyButton',
				label: '按钮',
				link: '/components/button/',
				description: '承载操作与链接，支持多种样式、尺寸和加载状态。',
			},
			{
				name: 'SyIcon',
				label: '图标',
				link: '/components/icons/',
				description: '统一的矢量图标，支持尺寸、颜色与动态注册。',
			},
			{
				name: 'SyDivider',
				label: '分割线',
				link: '/components/divider/',
				description: '划分内容与信息层级，支持水平、垂直与文字分隔。',
			},
			{
				name: 'SySpace',
				label: '间距',
				link: '/components/space/',
				description: '用原生 flex gap 排列子项，支持方向、换行和分隔内容。',
			},
		],
	},
	{
		id: 'form',
		title: '表单输入',
		description: '收集信息、表达选择，让每次输入都有明确的反馈。',
		items: [
			{
				name: 'SyInput',
				label: '输入框',
				link: '/components/input/',
				description: '接收文本与密码，提供清空、图标和多种输入样式。',
			},
			{
				name: 'SyTextarea',
				label: '多行文本框',
				link: '/components/textarea/',
				description: '输入多行备注或反馈，支持字符计数和拖拽调整。',
			},
			{
				name: 'SySelect',
				label: '选择器',
				link: '/components/select/',
				description: '从选项中选择，支持搜索、多选与异步加载。',
			},
            {
                name: 'SyDatePicker',
                label: '日期选择器',
                link: '/components/date-picker/',
                description: '从日历中选择一天或一段连续日期',
            },
			{
				name: 'SyRadio',
				label: '单选框',
				link: '/components/radio/',
				description: '在一组选项中作出单一选择，支持按钮样式。',
			},
			{
				name: 'SyCheckbox',
				label: '多选框',
				link: '/components/checkbox/',
				description: '选择一个或多个选项，支持组合与不确定状态。',
			},
			{
				name: 'SySwitch',
				label: '开关',
				link: '/components/switch/',
				description: '切换即时生效的设置，清晰表达开启与关闭。',
			},
			{
				name: 'SyForm',
				label: '表单',
				link: '/components/form/',
				description: '组织输入与校验，管理表单布局、状态和提交。',
			},
		],
	},
	{
		id: 'display',
		title: '数据展示',
		description: '把内容组织成清晰的信息，让重点更容易被看见。',
		items: [
			{
				name: 'SyTable',
				label: '表格',
				link: '/components/table/',
				description: '展示结构化数据，支持固定列、滚动与自定义单元格。',
			},
			{
				name: 'SyEllipseText',
				label: '文本省略',
				link: '/components/ellipse-text/',
				description: '按单行宽度省略长文本，可保留文件后缀并查看全文。',
			},
			{
				name: 'SyCard',
				label: '卡片',
				link: '/components/card/',
				description: '聚合相关内容，使用标题、插槽与阴影区分层级。',
			},
			{
				name: 'SyCarousel',
				label: '轮播',
				link: '/components/carousel/',
				description: '循环展示内容，支持自动播放、方向切换和主题定制。',
			},
			{
				name: 'SyCollapse',
				label: '折叠面板',
				link: '/components/collapse/',
				description: '按需展开内容，支持多项展开与手风琴模式。',
			},
			{
				name: 'SyTag',
				label: '标签',
				link: '/components/tag/',
				description: '标记分类与状态，支持颜色、尺寸与关闭操作。',
			},
			{
				name: 'SyAvatar',
				label: '头像',
				link: '/components/avatar/',
				description: '展示用户形象，支持不同尺寸、加载和角标。',
			},
			{
				name: 'SyProgress',
				label: '进度条',
				link: '/components/progress/',
				description: '呈现任务进度，提供线性与环形展示方式。',
			},
			{
				name: 'SyResult',
				label: '结果',
				link: '/components/result/',
				description: '呈现操作结果，搭配说明与后续操作引导。',
			},
            {
                name: 'SyCalendar',
                label: '日历',
                link: '/components/calendar/',
                description: '按月浏览和选择日期，展示日程及日期状态',
            },
		],
	},
	{
		id: 'navigation',
		title: '导航组件',
		description: '指明当前位置、操作顺序与前进方向。',
		items: [
			{
				name: 'SyBreadCrumb',
				label: '面包屑',
				link: '/components/breadcrumb/',
				description: '展示页面层级，帮助用户理解位置并返回上级。',
			},
			{
				name: 'SyMenu',
				label: '菜单',
				link: '/components/menu/',
				description: '组织多级导航，管理选中、展开与收起状态。',
			},
			{
				name: 'SyTabs',
				label: '标签页',
				link: '/components/tabs/',
				description: '在同级内容之间切换，支持键盘导航与延迟挂载。',
			},
			{
				name: 'SySteps',
				label: '步骤条',
				link: '/components/step/',
				description: '展示流程与当前步骤，支持水平和垂直布局。',
			},
			{
				name: 'SyPagination',
				label: '分页器',
				link: '/components/pagination/',
				description: '浏览分段数据，支持页码、条数选择与快速跳转。',
			},
			{
				name: 'SyVerify',
				label: '滑动验证',
				link: '/components/verify/',
				description: '提供滑动验证功能，支持自定义样式和验证逻辑。',
			},
		],
	},
	{
		id: 'feedback',
		title: '反馈组件',
		description: '补充说明、提示状态，在需要的时候给出回应。',
		items: [
			{
				name: 'SySkeleton',
				label: '骨架屏',
				link: '/components/skeleton/',
				description: '在内容加载时展示线型或图形占位。',
			},
			{
				name: 'SyTooltip',
				label: '文字提示',
				link: '/components/tooltip/',
				description: '提供轻量补充信息，支持不同触发方式与位置。',
			},
			{
				name: 'SyMessage',
				label: '全局提示',
				link: '/components/message/',
				description: '在六个位置展示操作反馈，可按任务更新提示或手动关闭。',
			},
			{
				name: 'SyNotification',
				label: '通知',
				link: '/components/notification/',
				description: '在页面边缘传递消息，支持类型、位置与关闭控制。',
			},
			{
				name: 'SyModal',
				label: '模态框',
				link: '/components/modal/',
				description: '在页面上展示重要内容，支持自定义标题、按钮和尺寸。',
			},
			{
				name: 'SyDrawer',
				label: '抽屉',
				link: '/components/drawer/',
				description: '展开额外内容与操作，支持不同方向和焦点管理。',
			},
			{
				name: 'SyPopconfirm',
				label: '气泡确认框',
				link: '/components/popconfirm/',
				description: '在用户操作前提供确认提示，支持自定义内容和按钮。',
			},
			{
				name: 'SyPopover',
				label: '气泡卡片',
				link: '/components/popover/',
				description: '在页面上展示额外内容，支持不同触发方式和位置。',
			},
			{
				name: 'SyMessageBox',
				label: '消息弹窗',
				link: '/components/message-box/',
				description: '提供消息提示与确认操作，支持自定义内容和按钮。',
			},
		],
	},
];
