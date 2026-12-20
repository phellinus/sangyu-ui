// .prettierrc.js
/** @type {import('prettier').Config} */
export default {
	bracketSpacing: true,
	singleQuote: true,
	arrowParens: 'always',
	trailingComma: 'all',
	printWidth: 120,
	tabWidth: 4,
	useTabs: true,
	semi: true,
	vueIndentScriptAndStyle: false,
	quoteProps: 'as-needed',
	jsxSingleQuote: true,
	proseWrap: 'preserve',
	htmlWhitespaceSensitivity: 'ignore',
	endOfLine: 'auto',
	overrides: [
		{
			files: [
				'packages/icons/src/{bell,calendar,clock,copy,download,edit,file,folder,lock,mail,plus,sy-icon,upload}.vue',
				'packages/icons/src/{archive,clipboard,filter,globe,inbox,link,map-pin,message-circle,minus,monitor}.vue',
				'packages/icons/src/{moon,paperclip,printer,redo,send,sort,sun,undo,user,users}.vue',
				'packages/icons/src/__tests__/catalog.spec.ts',
				'packages/icons/src/__tests__/icon-rendering.spec.ts',
				'packages/sangyu-ui/src/message/demos/**/*.{ts,vue}',
				'packages/sangyu-ui/src/message/index.md',
				'packages/sangyu-ui/src/skeleton/__tests__/skeleton.spec.ts',
				'packages/sangyu-ui/src/skeleton/demos/line-demo.vue',
				'packages/sangyu-ui/src/skeleton/demos/shape-demo.vue',
				'packages/sangyu-ui/src/skeleton/demos/skeleton-demos.spec.ts',
				'packages/sangyu-ui/src/skeleton/style/index.less',
				'packages/sangyu-ui/src/ellipse-text/**/*',
				'packages/sangyu-ui/src/theme/presets/components/ellipse-text.ts',
			],
			options: { useTabs: false, semi: false },
		},
	],
};
