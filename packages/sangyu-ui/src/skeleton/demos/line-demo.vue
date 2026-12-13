<script setup lang="ts">
import { SySkeleton, SySkeletonLine } from 'sangyu-ui'

/** 演示线型骨架的行数、宽度、行高和行距 */
defineOptions({ name: 'SkeletonLineDemo' })
</script>

<template>
    <SySkeleton>
        <SySkeletonLine :rows="3" :widths="['100%', 160, '55%']" :line-height="14" :line-spacing="10" />
    </SySkeleton>
</template>
