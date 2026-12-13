<script setup lang="ts">
import { shallowRef } from 'vue'
import { SyEllipseText } from 'sangyu-ui'

/** 通过调节宽度观察文本前缀和后缀 */
defineOptions({ name: 'EllipseTextSuffixDemo' })

const width = shallowRef(156)
</script>

<template>
    <label>
        最大宽度 {{ width }} px
        <input v-model.number="width" type="range" min="1" max="480" />
    </label>
    <div>
        <SyEllipseText text="测试省略这是一段较长的文字测试成功了" :max-width="width" :suffix-length="5" />
    </div>
</template>
