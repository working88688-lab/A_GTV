<script setup lang="ts">
const __ = useNuxtApp()

const { u: user } = storeToRefs(useUserStore())

const tips = computed(() => {
  return __.$Store.user.u.aw_tips
})
</script>

<template>
  <div
    v-if="!user.can_join_post"
    class="darkweb-mask flex-col-center absolute left-0 top-0 h-full w-full bg-[#0000004d] text-center backdrop-blur-md"
  >
    <div class="darkweb-mask_tips whitespace-pre-line flex-col-center p-2 text-normal leading-4 text-[#e7e7e7]">
      {{ tips }}
    </div>
    <dx-button class="!mb-8 !w-16 font-bold" @click="__.$NavigateTo('/my/recharge?type=0')">
      立即开通
    </dx-button>
  </div>
</template>

<style lang="postcss">
.darkweb-mask {
  z-index: 999;
}
</style>
