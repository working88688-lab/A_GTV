<script setup lang="ts">
</script>

<template>
  <div class="container">
    <dx-hoc-list api="api/users/consume_log" :is-gtv="true" class="px-1.5">
      <template #item="{ item }">
        <div class="oder_item">
          <div class="flex_row shouru">
            <div>{{ item.type === 'income' ? '收入' : '支出' }}</div>
            <div>
              {{ item.type === 'income' ? '+' : '-' }}
              {{ item.totalcoin }}金币
            </div>
          </div>
          <div class="flex items-center justify-between text-sm mt-0.5">
            <div class="one_line text-[#8d8da3] flex-1">{{ item.desc }}</div>
            <div class="text-[#625f7b]">{{ item.add_time_str }}</div>
          </div>
        </div>
      </template>
    </dx-hoc-list>
  </div>
</template>

<style scoped lang="less">
.oder_item {
  display: flex;
  flex-direction: column;
  padding: 0.53rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  .shouru {
    justify-content: space-between;
    font-size: 0.533rem;
    color: #bdbdd8;
  }
}
</style>

