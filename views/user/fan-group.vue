<script setup lang="ts">
import type { FanClub } from '~/types'
import iconYue from '~/assets/images/home/icon_fan_moth_ka.png'
import iconJi from '~/assets/images/home/icon_fan_qurt_ka.png'
import iconNian from '~/assets/images/home/icon_fan_year_ka.png'
import iconOne from '~/assets/images/home/icon_fv_rank_one.png'
import iconThree from '~/assets/images/home/icon_fv_rank_three.png'
import iconTwo from '~/assets/images/home/icon_fv_rank_two.png'

import tagJi from '~/assets/images/home/icon_jika_tag.png'
import tagYue from '~/assets/images/home/icon_month_tag.png'
import tagNian from '~/assets/images/home/icon_nianka_tag.png'

const __ = useNuxtApp()
const kingNum = [iconOne, iconTwo, iconThree]

const vipType = {
  year: iconNian,
  quarter: iconJi,
  month: iconYue,
}
const route = useRoute()
const { id } = route.query
const { value: show, open, close } = useBoolean(false)
const { setNavbarTitle } = useNavbarTitle()
const {
  data: groupData,
  execute,
  loading,
  isError,
} = useMyFetch<FanClub>({
  api: 'api/club/info',
  params: {
    id,
  },
  immediate: true,
  success() {
    setNavbarTitle(groupData.value.name)
  },
})
const fanTypeList = computed(() => {
  return [
    {
      icon: tagYue,
      title: '粉丝团月票',
      coin: groupData.value.clubInfo ? groupData.value.clubInfo.month : 0,
      type: 'month',
    },
    {
      icon: tagJi,
      title: '粉丝团季票',
      coin: groupData.value.clubInfo ? groupData.value.clubInfo.quarter : 0,
      type: 'quarter',
    },
    {
      icon: tagNian,
      title: '粉丝团年票',
      coin: groupData.value.clubInfo ? groupData.value.clubInfo.year : 0,
      type: 'year',
    },
  ]
})

const joinApi = __.$Api.createApi({
  url: 'api/club/join',
  axiosConfig: {
    showSuccess: true,
  },
})
async function onJoin(item: any) {
  close()
  try {
    const res = await joinApi({
      id,
      type: item.type,
    })

    if (!res.data.success) {
      const ok = await __.$Alert({
        message: '汤币余额不足，立即充值',
        confirmButtonText: '汤币充值',
      })

      if (ok === 'confirm') {
        __.$NavigateTo('/my/recharge?type=1')
      }
    }
    else {
      execute()
    }
  }
  catch (error) {}
}
</script>

<template>
  <div class="container">
    <template v-if="isError">
      <dx-empty description="粉丝团不存在" />
    </template>
    <template v-else>
      <div class="scroll-container">
        <dx-list :loading="loading" :is-ready="!loading">
          <div class="fans_group_content">
            <div class="flex_row fans_notice_title">
              <img src="~/assets/images/home/icon_notice.png">
              致粉丝公告：
            </div>
            <p class="notice_text">
              {{ groupData.clubInfo?.notice }}
            </p>

            <van-cell
              class="my-link"
              to="/user/fan-rule"
              :border="false"
              title="入团特权"
              is-link
              value="粉丝团介绍"
            />

            <img src="~/assets/images/home/fans_group_1.png" class="group_img">
            <img src="~/assets/images/home/fans_group_2.png" class="group_img">
            <div class="fans_list_box">
              <div v-for="(item, index) in groupData.items" :key="index" class="fans_item">
                <div class="flex_row">
                  <div class="fans_king_num">
                    <img v-if="index <= 2" :src="kingNum[index]">
                    <template v-else>
                      {{ index + 1 }}
                    </template>
                  </div>
                  <dx-avatar :item="item" :size="1.1" box-class="avatar_box" />
                  <div class="user_info">
                    <span>{{ item.nickname }}</span>
                    <img :src="vipType[item.type]">
                  </div>
                </div>
                <span class="exp_text">{{ item.exp }}</span>
              </div>
            </div>
          </div>
        </dx-list>
      </div>
      <div class="join_in">
        <dx-button
          v-if="groupData.hasJoin"
          class="join_btn"
          color="linear-gradient(to right, #e8cb90, #daa86d)"
          block
          @click="open"
        >
          续费粉丝团
          <span>{{ groupData.selfInfo?.expired_at }}</span>
        </dx-button>
        <dx-button
          v-else
          block
          class="join_btn !text-[#533409]"
          color="linear-gradient(to right, #e8cb90, #daa86d)"
          @click="open"
        >
          加入TA的粉丝团
        </dx-button>
      </div>
    </template>

    <van-action-sheet v-model:show="show" :closeable="false">
      <template #description>
        <div class="join-title">
          {{ groupData && groupData.hasJoin ? '续费' : '加入' }}粉丝团
          <span style="color: rgb(192, 189, 204); font-size: 0.4rem">(视频免费看)</span>
          <van-icon name="cross" class="icon-close" @click="close" />
        </div>
      </template>
      <div class="dx-list">
        <div class="group_type_list">
          <div
            v-for="(item, index) in fanTypeList"
            :key="index"
            class="fans_type_item"
            @click="onJoin(item)"
          >
            <div class="flex_row fans_group_type">
              <img :src="item.icon">
              <div>{{ item.title }}</div>
            </div>
            <span class="fans_group_coin">{{ item.coin }}汤币</span>
          </div>
        </div>
      </div>
    </van-action-sheet>
  </div>
</template>

<style lang="less" scoped>
:deep(.van-action-sheet__description:after) {
  display: none;
}
.my-link {
  padding-left: 0;
  padding-right: 0;
}
.join-title {
  font-size: 0.48rem;
  font-weight: bold;
  color: #fff;
}
.join_in {
  padding: 12px;
}
.fans_group_content {
  padding: 0 0.32rem;

  .fans_notice_title {
    font-size: 0.426rem;

    img {
      width: 0.4rem;
      margin-right: 0.133rem;
    }
  }

  .notice_text {
    font-size: 0.373rem;
    color: #878799;
    line-height: 1.8;
    text-indent: 2em;
  }

  .join_title {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    font-size: 0.426rem;
    color: #333333;
    margin-top: 0.666rem;
    margin-bottom: 0.32rem;

    .right_text {
      display: flex;
      flex-direction: row;
      align-items: center;
      font-size: 0.373rem;
      color: #c0bdcc;

      img {
        height: 0.2933rem;
        margin-left: 0.133rem;
      }
    }
  }

  .group_img {
    margin-bottom: 0.32rem;
    width: 100%;
  }

  .fans_list_box {
    display: flex;
    flex-direction: column;
    align-items: center;

    .fans_item {
      width: 100%;
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.586rem;

      .fans_king_num {
        width: 0.533rem;
        color: #aaa4bb;
        font-size: 0.4266rem;
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;

        img {
          width: 100%;
        }
      }

      .avatar_box {
        margin: 0 0.213rem;
      }

      .user_info {
        display: flex;
        flex-direction: column;
        font-size: 0.246rem;

        img {
          margin-top: 0.24rem;
          width: 1rem;
        }
      }

      .exp_text {
        color: #ff3e3e;
        font-size: 0.4rem;
      }
    }
  }
}
.group_type_list {
  padding: 0.5rem 0;

  .fans_type_item {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.8rem;

    &:last-child {
      margin-bottom: 0;
    }

    .fans_group_type {
      font-size: 0.4rem;
      color: var(--dx-base4-color);
      img {
        width: 1rem;
        height: 1rem;
        margin-right: 0.32rem;
      }
    }

    .fans_group_coin {
      color: #f64a52;
    }
  }
}

.icon-close {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  padding: 4px;
}
</style>
