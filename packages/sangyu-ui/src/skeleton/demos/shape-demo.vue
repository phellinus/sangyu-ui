<script setup lang="ts">
import { SySkeleton, SySkeletonShape } from 'sangyu-ui'

import type { SkeletonShapeProps } from 'sangyu-ui'

/** 演示方形和圆形占位在三档尺寸下的效果 */
defineOptions({ name: 'SkeletonShapeDemo' })

const sizes: readonly NonNullable<SkeletonShapeProps['size']>[] = ['small', 'medium', 'large']
</script>

<template>
    <SySkeleton>
        <div class="skeleton-shape-demo">
            <div v-for="size in sizes" :key="size" class="skeleton-shape-demo__size">
                <span>{{ size }}</span>
                <SySkeletonShape shape="square" :size="size" />
                <SySkeletonShape shape="circle" :size="size" />
            </div>
        </div>
    </SySkeleton>
</template>

<style scoped>
.skeleton-shape-demo {
    display: flex;
    flex-wrap: wrap;
    gap: var(--sy-spacing-lg);
}

.skeleton-shape-demo__size {
    display: grid;
    justify-items: center;
    gap: var(--sy-spacing-sm);
}
</style>
