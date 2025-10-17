<script setup lang="ts">
import type { RouteLocationAsRelativeGeneric } from 'vue-router'

const props = withDefaults(
  defineProps<{
    title?: string
    to?: RouteLocationAsRelativeGeneric | string
    icon?: string
    moreText?: string
    border?: boolean
    sticky?: boolean
    more?: boolean
  }>(),
  {
    icon: 'arrow-right',
    border: true,
    moreText: '更多',
    more: true
  },
)
</script>

<template>
  <dx-link class="dx-more-link flex items-center justify-between" :class="{ 'is-sticky': props.sticky }" :to="to">
    <div
      class="dx-more-link--title text-2xl flex-center"
      :class="{
        'has-border': border,
      }"
    >
      <slot name="title">
        {{ props.title }}
      </slot>
    </div>

    <slot name="more">
      <div v-if="more" class="flex items-center text-base6 text-sm">
        {{ moreText }}
        <div class="flex items-center rounded-full">
          <nuxt-icon class="text-3xl" :name="icon" />
        </div>
      </div>
    </slot>
  </dx-link>
</template>

<style lang="postcss" scoped>
.dx-more-link {
  &--title {
    &.has-border {
      position: relative;

      padding-left: 11px;
      &::before {
        position: absolute;
        left: 0;
        height: 14px;
        content: '';
        display: block;
        width: 4.5px;
        border-radius: 1px;
        background-image: linear-gradient(171deg, #4577ff 0%, #4d3af9 98%);
        top: 50%;
        transform: translateY(-50%);
      }
    }

  }
  &.is-sticky {
    position: sticky;
    top: 0;
    left: 0;
    background: var(--dx-container-color);
    z-index: 10;
    padding-top: 2px;
    padding-bottom: 2px;
  }
}
</style>
