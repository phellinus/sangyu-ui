type ComponentExports = Readonly<Record<string, readonly string[]>>;

const COMPONENT_EXPORTS: ComponentExports = {
	avatar: ['SyAvatar'],
	breadcrumb: ['SyBreadCrumb', 'SyBreadcrumbItem'],
	button: ['SyButton'],
	card: ['SyCard'],
	carousel: ['SyCarousel', 'SyCarouselItem'],
	checkbox: ['SyCheckbox', 'SyCheckboxGroup'],
	collapse: ['SyCollapse', 'SyCollapseItem'],
	divider: ['SyDivider'],
	drawer: ['SyDrawer'],
	'ellipse-text': ['SyEllipseText'],
	form: ['SyForm', 'SyFormItem'],
	input: ['SyInput'],
	layout: ['SyLayout', 'SyLayoutHeader', 'SyLayoutSider', 'SyLayoutContent', 'SyLayoutFooter'],
	menu: ['SyMenu', 'SyMenuItem', 'SySubMenu'],
	modal: ['SyModal'],
	notification: ['SyNotificationContainer'],
	pagination: ['SyPagination'],
	popconfirm: ['SyPopconfirm'],
	popover: ['SyPopover'],
	progress: ['SyProgress'],
	radio: ['SyRadio', 'SyRadioButton', 'SyRadioGroup'],
	result: ['SyResult'],
	select: ['SySelect'],
	skeleton: ['SySkeleton', 'SySkeletonLine', 'SySkeletonShape'],
	space: ['SySpace'],
	step: ['SySteps', 'SyStep'],
	switch: ['SySwitch'],
	table: ['SyTable', 'SyTableColumn'],
	tabs: ['SyTabs', 'SyTabPane'],
	tag: ['SyTag'],
	tooltip: ['SyTooltip'],
	verify: ['SyVerify'],
	calendar: ['SyCalendar'],
};

const DEFAULT_ONLY_COMPONENTS = new Set(['SyAvatar', 'SyDivider', 'SyProgress', 'SyTag', 'SyVerify']);

type ResolvedComponent = {
	name: string;
	from: string;
	sideEffects: string;
};

/**
 * 创建 unplugin-vue-components 使用的 Sangyu UI 组件解析器
 * @returns 根据模板组件名返回组件入口与样式入口的函数
 */
export function SangyuUIResolver(): (name: string) => ResolvedComponent | undefined {
	const components = new Map<string, string>();
	for (const [path, names] of Object.entries(COMPONENT_EXPORTS)) {
		for (const name of names) {
			components.set(name, path);
		}
	}

	return (name): ResolvedComponent | undefined => {
		const path = components.get(name);
		if (!path) {
			return;
		}

		const from = `sangyu-ui/${path}`;
		return {
			name: DEFAULT_ONLY_COMPONENTS.has(name) ? 'default' : name,
			from,
			sideEffects: `${from}/style`,
		};
	};
}
