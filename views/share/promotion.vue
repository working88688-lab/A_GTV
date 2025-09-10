<script setup lang="ts">
const router = useRouter()
</script>

<template>
  <div class="container">
    <dx-list class="px-2.2">
      <img class="w-full" src="~/assets/images/share/share-method-content.png" alt="">
    </dx-list>
    <div class="footer-text flex-center" @click="router.back">
      学会了,去推广
      <img class="w-1.5 ml-1.5" src="~/assets/images/share//share-entr.png">
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.footer-text {
  color: rgba(255, 255, 255, 0.3);
  font-size: 0.32rem;
  background: #242430;
  height: 1.333rem;
}
</style>
