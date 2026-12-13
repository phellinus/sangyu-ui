<script setup lang="ts">
import { SyEllipseText } from 'sangyu-ui'

/** 对照相同宽度下的长短文件名 */
defineOptions({ name: 'EllipseTextBasicDemo' })
</script>

<template>
    <div>
        <SyEllipseText text="报价单.pdf" :max-width="160" />
    </div>
    <div>
        <SyEllipseText text="华东地区第四季度供应商报价汇总与修订记录.pdf" :max-width="160" />
    </div>
</template>
