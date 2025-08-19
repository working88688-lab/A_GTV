<script setup lang="ts">
const display_type = defineModel<string>({
  default: 'grid'
})

const change_type = (_type: string) => {
  display_type.value = _type
}

const types = [
  {
    icon: 'grid',
    next: 'list'
  },
  {
    icon: 'list',
    next: 'grid'
  }
] as const
</script>

<template>
  <div>
    <nuxt-icon
      v-for="item in types"
      @click.stop="change_type(item.next)"
      v-show="item.icon === display_type"
      :name="item.icon"
    ></nuxt-icon>
  </div>
</template>

<style lang="postcss" scoped></style>
