<template>
  <view class="container">
    <text>User Center</text>
  </view>
</template>

<script setup lang="ts">
import { onShow } from '@dcloudio/uni-app'

onShow(() => {
  if (typeof uni.getTabBar === 'function' && uni.getTabBar()) {
    // @ts-ignore
    uni.getTabBar().updateSelected(3)
  }
})
</script>

<style scoped>
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  padding-bottom: calc(160rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(160rpx + env(safe-area-inset-bottom));
  box-sizing: border-box;
}
</style>
