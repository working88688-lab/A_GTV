
<script setup lang="ts">
const props = defineProps({
  show: Boolean 
})
const emit = defineEmits(['update:show'])

const readMode = useReadModeStore()

const showPopup = computed({
  get: () => props.show,
  set: (val: boolean) => emit('update:show', val),
})
const manualMode = computed({
  get() {
    return readMode.manualMode
  },
  set(val) {
    readMode.setManualMode(val)
  }
})
// 关闭弹窗
const closePopup = () => {
  showPopup.value = false
}

// 调整速度
const decrease = () => {
  if (readMode.speed > 1) readMode.setSpeed(readMode.speed - 1)
}
const increase = () => {
  if (readMode.speed < 10) readMode.setSpeed(readMode.speed + 1)
}
</script>
<template>
  <van-popup v-model:show="showPopup" position="bottom" round>
    <div class="popup-container">
      <!-- 顶部标题 -->
      <div class="popup-header">
        <van-icon name="arrow-left" size="20px" @click="closePopup" />
        <span class="title">阅读方式</span>
        <van-switch v-model="manualMode" :class="readMode.manualMode ? 'manual' : 'auto'" inactive-color="#181920" active-color="#181920" size="28px" />
      </div>

      <!-- Slider 部分 -->
      <div class="slider-box">
        <div class="time-label">切屏时间{{ readMode.speed }}s</div>
        <div class="slider-row">
          <span class="btn" @click="decrease">-</span>
          <van-slider v-model="readMode.speed" :min="1" :max="30" :step="1"
                      bar-height="4px" active-color="#1989fa"
                      :style="{ width: '250px' }"
                      @change="readMode.setSpeed" />
          <span class="btn" @click="increase">+</span>
        </div>
      </div>
    </div>
  </van-popup>
</template>

<style lang="postcss" scoped>
.popup-container {
  background: #1c1f2b;
  color: #fff;
  padding: 16px;
  height: 220px;
}
.popup-header {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 44px;
  padding: 0 12px;
}
.title {
  position: absolute;
  top:50%;
  left: 50%;
  transform: translate(-50%,-50%);
  text-align: center;
  font-size: 16px;
  font-weight: bold;
}
.slider-box {
  margin-top: 40px;
  text-align: center;
}
.time-label {
  font-size: 16px;
  margin-bottom: 20px;
}
.slider-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
}
.btn {
  font-size: 24px;
  width: 30px;
  text-align: center;
  cursor: pointer;
}
:deep .van-switch{
  width: 60px;
  height: 20px;
  .van-switch__node{
    width: 30px;
    height: 17px;
    border-radius: 9px;
    &::after{
      content: '手动';
      width: 30px;
      height: 17px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      color: #000;
      position: absolute;
      top: 0;
      left: 0;
    }
  }
  &.auto {
    .van-switch__node{
      &::after{
        content: '自动';
      }
    }
  }
  
}
</style>
