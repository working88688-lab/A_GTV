<script setup lang="ts">
import type { CreatorPreCheckItem } from '~/types/my-type'

const props = defineProps<{
  conditionList: CreatorPreCheckItem[]
  isCreator: boolean
}>()
const emit = defineEmits<{
  'update:show': [e: boolean]
  'submit': []
}>()

const __ = useNuxtApp()

const btnDisabled = computed(() => {
  return props.conditionList.filter(it => it.reached === 0).length > 0 || props.isCreator
})

function onClose() {
  emit('update:show', false)
}

function onSubmit() {
  onClose()
  emit('submit')
}

useDeactivated(onClose)
</script>

<template>
  <van-action-sheet
    v-bind="$attrs"
    @closed="onClose"
    @click-overlay="onClose"
  >
    <div class="producer px-2.2 pt-2.5 pb-[50px] bg-base2">
      <div class="text-sm">
        <div class="qa-item">
          <div class="question">
            为什么成为GTV制片人？
          </div>
          <div class="answer">
            躺着赚钱就是这么简单
          </div>
        </div>
        <div class="qa-item">
          <div class="question">
            什么是GTV制片人？
          </div>
          <div class="answer">
            GTV制片人是官方认证的优质视频发布者，制片人享有特权:
          </div>
        </div>
        <div class="qa-tips">
          <p>
            1、每日可发布视频数量更多，视频<span>优先高速审核</span>
          </p>
          <p>
            2、最高<span class="text-style-4">50%</span>的视频分成比例
          </p>
          <p>
            3、<span class="text-style-5">官方流量扶持</span>
          </p>
          <p>
            4、官方认证身份标识，用户对你更信赖
          </p>
        </div>
        <div class="qa-item">
          <div class="question">
            如何成为GTV制片人？
          </div>
          <div class="answer">
            满足以下条件即可申请成为GTV制片人
          </div>
        </div>
      </div>

      <div v-if="conditionList.length" class="condition text-sm">
        <div v-for="item in conditionList" :key="item.icon" :class="`flex items-center ${item.reached === 0 ? 'no' : 'yes'}`">
          <nuxt-icon
            v-if="item.reached === 0"
            name="close-round"
            :filled="true"
            class="mr-1.5"
          />
          <nuxt-icon
            v-else
            name="right"
            :filled="true"
            class="mr-1.5"
          />
          <p>{{ item.title }}</p>
        </div>
      </div>
      <dx-button class="w-full" round :disabled="btnDisabled">
        申请成为制片人
      </dx-button>
    </div>
  </van-action-sheet>
</template>

<style lang="less" scoped>
.producer {

  .qa-item {
    line-height: 1.67;
    margin-bottom: 20px;

    .question {
      color: #fff;
    }

    .answer {
      font-size: 14px;
      color: var(--dx-base14-color);
    }
  }

  .qa-tips {
    margin-top: 6px;
    margin-bottom: 26px;

    span {
      color: var(--vip-active-color);
    }
  }

  :deep(.van-button--disabled) {
    opacity: 1;
    background-color: #444444;
    border-color: transparent;
  }

  .condition {
    line-height: 1.67;
    margin-top: 30px;
    margin-bottom: 64px;

    .no {
      color: #FF3629;
    }

    .yes {
      color: #53ed94;
    }
  }
}
</style>
