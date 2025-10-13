<script setup lang="ts">
import type { ImageData } from '@types'
import coinsicon from '~/assets/images/comics/coins.png'

const route = useRoute()
const router = useRouter()
const __ = useNuxtApp()
const imagePreivewVisible = ref(false)
const startPosition = ref(1)

const {
  data: pageData,
  execute,
  loading,
} = useGtvFetch<ImageData>({
  api: 'api/image/detail',
  success() {
    useDb('images', toRaw(pageData.value))
  },
})

const { value: shareLayer, open: showShare } = useBoolean()
function handleVipAction() {
  showShare()
}

const buy = __.$Api.createGtvApi({
  url: 'api/image/buy',
  axiosConfig: {
    showSuccess: true,
    throwError: false,
  },
})
async function handleBuyAction() {
  try {
    await __.$Alert({
      title: '购买此套图片',
      confirmButtonText: '立即购买',
      closeOnClickOverlay: true,
      message: () =>
        h(
          'div',
          {
            style: {
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
              marginTop: '0.4rem',
            },
          },
          [
            h(
              'div',
              {
                style: { display: 'flex', flexDirection: 'row', alignItems: 'center', marginBottom: '0.6rem' },
              },
              [
                h('img', { src: coinsicon, style: { width: '0.6rem', height: '0.6rem' } }),
                h(
                  'div',
                  { style: { marginLeft: '0.2rem', fontSize: '0.65rem', color: '#fa8e2b' } },
                  `${pageData.value!.coins}金币`,
                ),
              ],
            ),
            h(
              'div',
              {
                style: {
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'start',
                  justifyContent: 'space-between',
                  width: '100%',
                },
              },
              [
                h('div', { style: { whiteSpace: 'nowrap', marginRight: '0.3rem' } }, '套图名称'),
                h('div', null, pageData.value!.title),
              ],
            ),
          ],
        ),
    })
    const { id } = route.query
    const res = await buy({
      id,
    })

    console.log('data: ', res)
    if (res.status) {
      __.$Toast('解锁成功')
      pageData.value!.is_pay = 1
      execute({
        id,
      })
    }
    else {
      __.$Alert({
        title: '解锁失败',
        message: '金币余额不足，立即充值',
        confirmButtonText: '去充值',
        showCancelButton: true,
      }).then(() => {
        router.push('/my/recharge')
      }).catch(() => {})
    }
  }
  catch (error) {
    console.log('error: ', error)
  }
}

async function init(id: number) {
  await execute({
    id,
  })
}

const images = computed(() => pageData.value.series.map(it => it.img_url_full))
function imagePreview(index: number) {
  startPosition.value = index
  imagePreivewVisible.value = true
}

onActivated(async () => {
  const { id } = route.query
  init(Number(id))
})
</script>

<template>
  <div class="container">
    <dx-navbar
      class="custom-nav-bar"
      :border="false"
      :title="pageData?.title?.length > 15 ? '图集详情' : pageData?.title"
      left-arrow
      @click-left="router.back"
    />
    <div class="scroll-container">
      <dx-list v-model:loading="loading" :is-ready="!loading">
        <p class="px-2.2 text-2xl mb-0.5">
          {{ pageData?.title }}
        </p>
        <div class="flex items-center justify-between px-2.2 van-hairline--bottom border-[#444444] text-sm pb-1 mb-2.1">
          <span>{{ $Utils.formatNumber(pageData.rating) }}浏览量</span>
          <span>发布时间 : {{ pageData?.refresh_at }}</span>
        </div>
        <!-- <p class="text-sm text-[#eeeeee] mb-1 px-2.2">
          {{ pageData?.title }}
        </p> -->
        <div class="px-2.2">
          <dx-image
            v-for="(item, _index) in pageData?.series"
            :key="_index"
            :src="item.img_url_full"
            loading-height="8rem"
            class="mt-1.5"
            @click="imagePreview(_index)"
          />
        </div>
      </dx-list>
    </div>
    <div v-show="!loading" class="atlas-bottom van-safe-area-bottom">
      <div class="atlas-content text-base3">
        <dx-btn-like
          :id="pageData.id"
          class="text-xl"
          :like="pageData.is_like === 1"
          :likes="pageData.favorites"
          :filled="pageData.is_like !== 1"
          api="api/image/liking"
          align="row"
          size="0.6rem"
          icon="start"
          active-icon="start-o"
          active-color="#e59229"
        />

        <dx-link class="flex-center" to="/my/proxy">
          <nuxt-icon class="text-3xl" name="share5" :filled="true" />
          <span class="ml-0.5">分享</span>
        </dx-link>

        <dx-button
          :disabled="pageData?.is_pay === 1"
          class="flex-1"
          round
          color="linear-gradient(to bottom, #36f, #4e3af9 200%)"
          @click="pageData.coins === 0 ? handleVipAction() : handleBuyAction()"
        >
          <template v-if="pageData?.is_pay === 0 && pageData.coins > 0">
            购买即可看全套{{ pageData?.total }}张
          </template>
          <template v-else-if="pageData?.is_pay === 0 && pageData?.coins === 0 && !pageData?.has_right">
            开通VIP即可浏览全套{{ pageData?.total }}张
          </template>
          <template v-else>
            已解锁（全套{{ pageData?.total }}张）
          </template>
        </dx-button>
      </div>
    </div>

    <dx-share-popup v-model:show="shareLayer" />

    <!-- 图片预览 -->
    <van-image-preview
      v-model:show="imagePreivewVisible"
      :images="images"
      :closeable="true"
      :start-position="startPosition"
      class-name="van-popup--bottom"
    >
      <template #image="{ src }">
        <dx-image :src="src" />
      </template>
    </van-image-preview>
  </div>
</template>

<style lang="postcss" scoped>
.atlas-content {
  box-shadow: 0 0 13px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 19px;
  padding: 13.3px 16px;

  :deep(.dx-like .nuxt-icon) {
    margin-right: 4px;
    margin-bottom: 0;
  }
}
.container {

  :deep(.van-image-preview) {

    .van-image-preview__index {
      bottom: var(--van-padding-md);
      top: auto;
    }

    .van-image-preview__close-icon {
      color: #fff;
    }
  }
}
</style>
