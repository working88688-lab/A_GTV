<script setup lang="ts">
const __ = useNuxtApp()

const { setNavbarTitle } = useNavbarTitle()
const { data, loading } = useMyFetch<any>({
  api: 'api/club/userRule',
  immediate: true,
  success() {
    setNavbarTitle(data.value.title || '粉丝团规则')
  },
})

useKeepAlive({

  effect() {
    setNavbarTitle(data.value.title || '粉丝团规则')
  },
})
</script>

<template>
  <div class="container">
    <dx-list v-model:loading="loading">
      <div class="dx-list">
        <div v-for="(item, index) in data.items" :key="index" class="introduce_box">
          <div class="title">
            {{ item.title }}
          </div>
          <div class="content">
            {{ item.content }}
          </div>
        </div>
      </div>
    </dx-list>
  </div>
</template>

<style lang="less" scoped>
.introduce_box {
  width: 100%;
  padding: 0.53rem 0.32rem;
  background: #2b2b3d;
  border-radius: 0.133rem;
  margin-bottom: 0.533rem;

  .title {
    margin-bottom: 0.4rem;
    font-size: 0.426rem;
  }

  .content {
    line-height: 1.7;
    font-size: 0.373rem;
    color: #c0bdcc;
  }
}
</style>
