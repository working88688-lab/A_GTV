<!--
    desc: 首页列表item
    date: 2024.03.27
-->
<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    data: any
    type: string
    showInfo?: boolean
  }>(),
  {
    data: () => ({}),
    showFollow: false,
    showInfo: true,
  },
)

const showFollow = computed(() => {
  return props.type !== 'theme'
})
</script>

<template>
  <dx-link class="featured-avItem rounded overflow-hidden" :to="`/player?id=${data.id}`">
    <div>
      <div key="cover" class="featured-avItem-cover">
        <div class="avItem-linear" />
        <div class="avItem-cover">
          <dx-image :src="props.data.cover_thumb_url" />
        </div>
        <div class="avItem-layer">
          <div>
            <span class="text-base3 text-sm">{{ $Utils.formatNumber(props.data.rating) }}次播放</span>
            <span class="avItem-time text-base3 text-sm">{{ props.data.duration_str }}</span>
          </div>
        </div>
        <dx-pay-type
          :coins="props.data.coins"
          class="absolute"
        />
      </div>
      <div v-if="props.data?.user_topic" class="avItem-heji-container">
        <div class="avItem-heji-image">
          <dx-image :src="props.data?.user_topic?.image_url" />
        </div>
        <div class="avItem-heji-title" style="flex: 1">
          {{ props.data?.user_topic?.title }}
        </div>
        <div class="avItem-heji-button">
          看合集&gt;
        </div>
      </div>
    </div>
    <div class="featured-avItem-title line-clamp-2 text-base3">
      <p>{{ props.data.title }}</p>
    </div>
    <div v-if="showInfo" class="featured-avItem-header recommendItem-header px-1">
      <div class="recommendItem-header-row">
        <dx-avatar-info @click.stop :item="props.data.user" :avatar-props="{avatarKey: 'avatar_url'}" />
        <dx-btn-follow
          class="ml-1.5"
          :attention="props.data.user.is_attention"
          :uid="props.data.user.uid"
          symbol="+"
        >
          <template #default="{ text, follow }">
            <dx-button
              class="flex !h-[28px] items-center !text-tiny"
              :class="{
                'text-base11': follow,
              }"
            >
              {{ text }}
            </dx-button>
          </template>
        </dx-btn-follow>
      </div>
      <div class="featured-avItem-bottom">
        <div class="avItem-bottom-item mr-2">
          <nuxt-icon name="chat" class="text-4xl text-base8" />
          <span class="ml-0.5 whitespace-nowrap text-base8">{{ $Utils.formatNumber(props.data.count_comment) }}</span>
        </div>

        <dx-link to="/share/index" class="avItem-bottom-item">
          <nuxt-icon name="heart-line" class="text-4xl text-base8" />
          <span class="ml-0.5 whitespace-nowrap text-base8">{{ props.data.like }}</span>
        </dx-link>
      </div>
    </div>
  </dx-link>
</template>

<style lang="postcss" scoped>
.featured-avItem {
  box-sizing: border-box;

  .featured-avItem-header {
    display: flex;
    flex-direction: row;
    align-items: center;

    .featured-avItem-name {
      margin-left: 0.2rem;

      p {
        font-size: 0.4rem;
        color: var(--dx-base1-color);
        max-width: 7rem;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      span {
        color: var(--dx-base1-color);
        font-size: 0.33rem;
      }
    }
  }

  .featured-avItem-cover {
    position: relative;
    display: flex;
    flex-direction: column;
    border-radius: 8px;
    overflow: hidden;

    .avItem-linear {
      height: 2.5rem;
      top: 0;
      right: 0;
      left: 0;
      background-image: linear-gradient(rgba(0, 0, 0, 0.5), transparent);
      position: absolute;
      z-index: 2;
      display: flex;
    }
    .avItem-cover {
      position: relative;
      z-index: 1;
      width: 100%;
      height: 5rem;
      object-fit: cover;
      overflow: hidden;
    }

    .avItem-layer {
      position: absolute;
      right: 0;
      bottom: 0;
      left: 0;
      z-index: 3;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 12px 12px 4px;
      background-image: linear-gradient(to top ,rgba(0, 0, 0, 0.5), transparent);
      p {
        color: var(--dx-base1-color);
        font-size: 0.4rem;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
      }

      div {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        color: white;
        font-size: 0.3rem;

        .avItem-time {
          display: inline-block;
          padding: 2px 5px;
          border-radius: 2px;
        }
      }
    }

    .avItem-layerCenter {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      z-index: 4;
      display: flex;
      justify-content: center;
      align-items: center;

      img {
        width: 1.4rem;
        height: 1.4rem;
      }
    }
  }

  .featured-avItem-bottom {
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 12px 16px;
    justify-content: space-between;
    position: relative;

    .featured-avItem-bottom-layer {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      z-index: 2;
    }

    .avItem-bottom-item {
      display: flex;
      flex-direction: row;
      align-items: center;
      color: var(--dx-base3-color);
      font-size: 0.35rem;
      position: relative;
      z-index: 1;
    }
  }
}

.recommendItem-header {
  justify-content: space-between;
  .recommendItem-header-row {
    display: flex;
    align-items: center;
    width: 100%;
    .featured-avItem-name {
      p {
        max-width: 4rem;
      }
    }
    :deep(.truncate) {
      color: var(--dx-base4-color);
      font-size: 15px;
    }
  }

  .featured-avItem-bottom {
    padding: 0 !important;
  }

  .recommendItem-point {
    font-size: 012px;
    display: flex;
    align-items: center;
  }
}

.featured-avItem-title {
  font-size: 14px;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: left;
  z-index: 2;
  color: #fff;
  margin-top: 10px;
  margin-bottom: 16.5px;
}

.avItem-heji-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 0.25rem 0.3rem;
  background-color: #f6f7f8;
  border-bottom-left-radius: 5px;
  border-bottom-right-radius: 5px;
  overflow: hidden;

  .avItem-heji-image {
    border-radius: 5px;
    overflow: hidden;
    min-width: 1.7rem;
    max-width: 1.75rem;
    height: 1rem;
  }

  .avItem-heji-title {
    padding: 0 0.2rem;
    font-size: 0.35rem;
    color: #333;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    line-clamp: 1;
    -webkit-box-orient: vertical;
  }

  .avItem-heji-button {
    padding: 0.15rem 0.3rem;
    font-size: 0.35rem;
    border-radius: 35px;
    color: #323232;
    background-color: #e3e4e6;
  }
}
</style>
