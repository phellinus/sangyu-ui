<script setup lang="ts">
import { shallowRef } from 'vue'
import { SyEllipseText } from 'sangyu-ui'

/** 切换省略文本的全文提示 */
defineOptions({ name: 'EllipseTextTooltipDemo' })

const showTooltip = shallowRef(true)
</script>

<template>
    <label>
        <input v-model="showTooltip" type="checkbox" />
        启用全文提示
    </label>
    <div>
        <SyEllipseText
            text="项目交付清单与上线前的最后一轮验收记录"
            max-width="10rem"
            :show-tooltip="showTooltip"
            tooltip-placement="bottom"
        />
    </div>
</template>
