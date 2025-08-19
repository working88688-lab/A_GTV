<script setup lang="ts">
import type { CSSProperties } from 'vue'

const props = withDefaults(
  defineProps<{
    src?: string
    alt?: string
    noBg?: boolean
    preview?: boolean
    groupId?: string | number
    index?: number
    fit?: CSSProperties['object-fit']
    round?: boolean
    loadingHeight?: string
  }>(),
  {
    src: '',
    alt: undefined,
    noBg: false,
    preview: undefined,
    groupId: undefined,
    index: undefined,
    fit: 'cover',
    round: false,
  },
)
const [name, bem] = createNamespace('image')

const containerRef = ref<HTMLDivElement>()
const classNames = computed(() => {
  return [
    bem({
      round: props.round,
      noBg: props.noBg,
      loading: !!props.loadingHeight,
    }),
  ]
})

const style = computed(() => {
  return {
    'object-fit': props.fit,
  }
})

function onDecrypted() {
  containerRef.value?.classList.add('dx-image--noBg')
  containerRef.value?.classList.remove('dx-image--loading')
}
</script>

<template>
  <div
    ref="containerRef"
    :style="`--image-loading-height: ${props.loadingHeight}`"
    class="flex-center h-full w-full overflow-hidden"
    :class="classNames"
  >
    <img
      v-if="props.src"
      :key="props.src"
      v-lazyLoad:[props.groupId]="props.src"
      src="@images/logoBg.png"
      :style="{
        'object-fit': props.fit,
      }"
      class="dx-image--element"
      :data-index="props.index"
      :data-image-preview="preview"
      :alt="alt"
      @decrypted="onDecrypted"
    >
    <img
      v-else
      class="dx-image--placeholder"
      :style="style"
      style="object-fit: contain"
      src="@images/logoBg.png"
      alt="alt"
    >
  </div>
</template>

<style lang="postcss">
.dx-image {
  background: var(--dx-image-bg);
  &--noBg {
    background: transparent;
  }
  &--round {
    border-radius: 50%;
    overflow: hidden;
  }
  &--placeholder {
    width: 60%;
    height: 60%;
  }

  img.is-error,
  img.loading {
    object-fit: contain !important;
    width: 60%;
    height: 60%;
    /* margin: 24px 0; */
  }
  &--element {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &--loading {
    height: var(--image-loading-height);
  }

}
</style>
