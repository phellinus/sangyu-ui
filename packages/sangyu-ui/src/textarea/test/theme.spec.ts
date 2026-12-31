// @vitest-environment node
/* eslint prettier/prettier: ["error", { "semi": false, "useTabs": false }] */
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

import { parse } from 'postcss'
import { preprocessCSS, resolveConfig } from 'vite'
import { expect, it } from 'vitest'

import { themeToVariables } from '../../theme/css'
import { darkTheme, lightTheme } from '../../theme/presets'

it.each([
    { mode: '亮色', preset: lightTheme },
    { mode: '暗色', preset: darkTheme },
])('$mode预设从语义层派生组件 Token', ({ preset }): void => {
    const variables = themeToVariables(preset)

    expect(variables['--sy-textarea-bg']).toBe('var(--sy-color-surface)')
    expect(variables['--sy-textarea-focus-border-color']).toBe('var(--sy-color-primary)')
    expect(variables['--sy-textarea-error-border-color']).toBe('var(--sy-color-error)')
    expect(variables['--sy-textarea-padding-inline']).toBe('var(--sy-spacing-sm)')
})

it('编译后的控件和状态样式使用对应的组件 Token', async (): Promise<void> => {
    // Vitest 默认不编译导入的 Less，显式预处理才能检查真实样式
    const config = await resolveConfig({ configFile: false }, 'build')
    const filename = fileURLToPath(new URL('../style/index.less', import.meta.url))
    const source = await readFile(filename, 'utf8')
    const { code } = await preprocessCSS(source, filename, config)
    const declarations = new Set<string>()

    parse(code).walkDecls((declaration): void => {
        if (declaration.parent?.type === 'rule') {
            declarations.add(`${declaration.parent.selector} ${declaration.prop}: ${declaration.value}`)
        }
    })

    expect(declarations).toContain('.sy-textarea__control padding-inline: var(--sy-textarea-padding-inline)')
    expect(declarations).toContain(
        '.sy-textarea__control:focus-visible border-color: var(--sy-textarea-focus-border-color)',
    )
    expect(declarations).toContain('.sy-textarea__control:disabled background-color: var(--sy-textarea-disabled-bg)')
    expect(declarations).toContain('.sy-textarea__count color: var(--sy-textarea-count-color)')
})
