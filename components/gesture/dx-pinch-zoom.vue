<template>
  <div>
    <div class="mx-auto w-[300px]" ref="scale_ref" v-touch-move-translate :style="scaleStyle">
      <slot :scaleStyle :scale></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { vTouchMoveTranslate } from '@utils/directives/v-touchmove'

const { scale_style: scaleStyle, scale } = usePinchZoom('scale_ref')
</script>

<style scoped></style>
