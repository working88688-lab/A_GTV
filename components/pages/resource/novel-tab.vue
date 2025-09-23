<script setup lang="ts">
import { format_url_params } from '@utils/helper'

const props = defineProps<{
  api: string
  title: string
  type: string
}>()
</script>

<template>
  <dx-hoc-list
    :api="props.api"
    fields="data"
    :pullup="false"
    :is-gtv="true"
  >
    <template #header="{ data }">
      <dx-ads class="px-1.5" :items="data?.ads ?? []" />
      <div class="graphic-filter-state between" :class="props.type === 'comics' ? 'icon-type-two' : 'icon-type-one'">
        <div
          v-for="(_item, index) in data?.icon"
          :key="index"
          v-link="
            `/category?${format_url_params({
              title: props.title,
              _type: _item.type,
              type: props.type,
              key: _item.key,
            })}`
          "
          class="graphic-filter-item flex-col-center"
        >
          <div class="icon">
            <dx-image no-bg :src="_item.icon" />
          </div>
          <div class="title">{{ _item.name }}</div>
        </div>
      </div>
      <div class="graphic-line" />
    </template>
    <template #item="{ item: card, index }">
      <div v-if="card.show_style === 'H-1*N'" :key="index" class="graphic-layout-item px-2.2">
        <div class="graphic-index-title">
          <div class="title">{{ card.tab_name }}</div>
          <nuxt-link
            :to="`/series?${format_url_params({
              tab_id: card.tab_id,
              title: card.tab_name,
              _type: props.type,
              _sort_key: 'order',
            })}`"
            class="more"
          >
            查看更多 >
          </nuxt-link>
        </div>
        <div class="dx-list !p-0" @touchmove.stop>
          <dx-x-list>
            <template v-if="card.items?.length > 0">
              <novel-item
                v-for="(cardItem) in card?.items"
                :key="cardItem.id"
                :item="cardItem"
                type="card"
                class="graphic-information"
              />
            </template>
            <div v-else class="comics-empty">
              数据为空
            </div>
          </dx-x-list>
        </div>
      </div>
      <div v-else-if="card.show_style === 'V-3*N'" :key="index + 1" class="graphic-layout-item px-2.2">
        <div class="graphic-index-title">
          <div class="title">{{ card.tab_name }}</div>
          <nuxt-link
            :to="`/series?${format_url_params({
              tab_id: card.tab_id,
              title: card.tab_name,
              _type: props.type,
              _sort_key: 'order',
            })}`"
            class="more"
          >
            查看更多 >
          </nuxt-link>
        </div>
        <div class="dx-grid-3 graphic-layout-three p-0">
          <template v-if="card.items?.length > 0">
            <novel-item
              v-for="(cardItem) in card?.items"
              :key="cardItem.id"
              :item="cardItem"
              type="card"
            />
          </template>
          <div v-else class="comics-empty">
            数据为空
          </div>
        </div>
      </div>
      <div v-else-if="card.show_style === 'V-2*N'" :key="index + 2" class="graphic-layout-item px-2.2">
        <div class="graphic-index-title">
          <div class="title">
            {{ card.tab_name }}
          </div>
          <nuxt-link
            :to="`/series?${format_url_params({
              tab_id: card.tab_id,
              title: card.tab_name,
              _type: props.type,
              _sort_key: 'order',
            })}`"
            class="more"
          >
            查看更多 >
          </nuxt-link>
        </div>
        <div class="dx-grid-2 gap-1 px-0">
          <template v-if="card.items?.length > 0">
            <novel-item
              v-for="(cardItem) in card?.items"
              :key="cardItem.id"
              :item="cardItem"
              type="card"
            />
          </template>
          <div v-else class="comics-empty">
            数据为空
          </div>
        </div>
      </div>
    </template>
  </dx-hoc-list>
</template>

<style lang="postcss" scoped>
.graphic-filter-state.icon-type-one {
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  padding: 16px 16px 4px;

  &.between {
    justify-content: space-between;
    gap: 12px;
    .graphic-filter-item {
      .title {
        color: #c6c6cb;
        font-size: 13px;
        text-shadow: 0px 0px 5px black;
        white-space: nowrap;
        text-align: center;
      }
    }
  }
  .graphic-filter-item {
    position: relative;
    text-align: center;
    .icon {
      width: 47px;
      height: 47px;
      margin-bottom: 0.2rem;
    }
    .atlasIcon {
      width: 2.9rem;
      height: 1.3rem;
      margin-bottom: 0.2rem;
      position: relative;
      .text {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1;
        color: white;
        font-size: 0.4rem;
        text-shadow: 0px 0px 5px black;
        white-space: nowrap;
      }
    }
  }
}

.graphic-index-title {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 12px 0;
  .title {
    flex: 1;
    color: #fff;
    font-size: 0.4rem;
  }
  .more {
    color: #999999;
    font-size: 0.34rem;
  }
}
.graphic-information {
  display: inline-block;
  margin-right: 6.5px;
  width: 110px;
  overflow: hidden;
  text-align: center;
  .content {
    position: relative;
    height: 3.8rem;
    margin-bottom: 0.2rem;
    .thumb {
      width: 100%;
      height: 3.8rem;
      border-radius: 5px;
      overflow: hidden;
      position: absolute;
      z-index: 1;
    }
    .update {
      position: absolute;
      z-index: 2;
      bottom: 0.15rem;
      right: 0.15rem;
      color: white;
      padding: 0.05rem 0.1rem;
      background-color: rgba(0, 0, 0, 0.5);
    }
  }
  .title {
    color: #333333;
    font-size: 0.32rem;
    white-space: nowrap;
    width: 2.6rem;
    text-overflow: ellipsis;
    overflow: hidden;
  }
}
.graphic-layout-three {
  grid-row-gap: 6.5px;
  grid-column-gap: 6.5px;
  overflow: hidden;
}

.graphic-filter-state.icon-type-two {
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  padding: 0.4rem;
  &.between {
    justify-content: space-between;
  }
  .graphic-filter-item {
    text-align: center;
    .icon {
      width: 1.3rem;
      height: 1.3rem;
      margin-bottom: 0.2rem;
    }
    .atlasIcon {
      width: 2.9rem;
      height: 1.3rem;
      margin-bottom: 0.2rem;
      position: relative;
      .text {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1;
        color: white;
        font-size: 0.4rem;
        text-shadow: 0px 0px 5px black;
        white-space: nowrap;
      }
    }
    .title {
      text-align: center;
      color: #333333;
      font-size: 0.33rem;
    }
  }
}
</style>
