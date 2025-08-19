<script setup lang="ts">
const emit = defineEmits<{
  'update:show': [e: boolean]
  'submit': []
}>()

const __ = useNuxtApp()

const { value: show_popup, open, close } = useBoolean()
function onClose() {
  emit('update:show', false)
}

const is_original = computed(() => {
  return __.$Store.user.u.post_auth === 1
})

function on_post_auth() {
  close()
  if (__.$Store.user.u.post_auth) {
    return __.$NavigateTo('/post/publish-post')
  }

  __.$NavigateTo('/post/auth')
}

onDeactivated(onClose)
</script>

<template>
  <div v-bind="$attrs" @click="open">
    <slot />
  </div>
  <van-popup
    v-model:show="show_popup"
    close-on-click-overlay
    position="bottom"
    teleport="body"
    close-on-popstate
    @click-overlay="onClose"
  >
    <div class="flex-col-center py-2.5">
      <div class="flex-col-center w-full px-1 text-base">
        <div class="grid w-full grid-cols-4 justify-center gap-1">
          <dx-button to="/video/publish?type=long" class="whitespace-nowrap" @click="close">
            <span class="text-base">精选视频</span>
          </dx-button>
          <dx-button to="/video/publish?type=small" class="whitespace-nowrap" @click="close">
            <span class="text-base">短视频</span>
          </dx-button>
          <!-- <dx-button to="/dating/certify" class="whitespace-nowrap" @click="close">
            <span class="text-base">约炮</span>
          </dx-button> -->
          <dx-button to="/dating/nude-publish" class="whitespace-nowrap" @click="close">
            <span class="text-base">裸聊</span>
          </dx-button>
          <dx-button to="/post/publish?p_type=0" class="whitespace-nowrap" @click="close">
            <span class="text-base">圈子</span>
          </dx-button>
        </div>
      </div>
    </div>
  </van-popup>
</template>

<style lang="postcss" scoped>
.btn_item {
  width: 260px;
}

.buy_price {
  padding: 12px 0;
  display: flex;
  align-items: center;

  span {
    color: #f28e0d;
    font-size: 25px;
    margin-left: 6px;
  }
}
</style>
