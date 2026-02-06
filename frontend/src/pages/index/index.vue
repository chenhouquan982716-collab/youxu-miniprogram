<template>
  <view class="container">
    <view class="text-group">
      <text class="title">无论离开多久</text>
      <text class="title">努力一直都在</text>
    </view>
    <image class="main-image" src="/static/welcome.png" mode="aspectFit" />
    <view class="welcome-btn" hover-class="btn-active" :hover-stay-time="100" @tap="handleWelcome">
      <text class="btn-text">欢迎回来</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const handleWelcome = () => {
  uni.reLaunch({
    url: '/pages/home/home'
  });
}
</script>

<style lang="scss" scoped>
/* Reset box-sizing for all elements in this component */
view, text, image {
  box-sizing: border-box;
}

.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #a1d336;
  min-height: 100vh;
  /* Design: Padding 150px 54px 109px 55px. 1px=2rpx */
  /* Top: 300rpx, Right: 108rpx, Bottom: 218rpx, Left: 110rpx */
  padding: 300rpx 108rpx 218rpx 110rpx;
}

.text-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  /* Design width: 220px -> 440rpx */
  width: 440rpx;
}

.title {
  color: #ffffff;
  font-family: "PingFang SC", sans-serif;
  font-size: 56rpx; /* 28px * 2 */
  font-weight: 700;
  text-align: center;
  letter-spacing: 0;
  line-height: 1.4;
}

.main-image {
  /* Design: margin-top 127px -> 254rpx */
  margin-top: 254rpx;
  /* Design: 200x234 -> 400x468rpx */
  width: 400rpx; 
  height: 468rpx; 
}

.welcome-btn {
  /* Design: margin-top 81px -> 162rpx */
  margin-top: 162rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #003800;
  border-radius: 76rpx; /* 38px * 2 */
  /* Design Height: 45px -> 90rpx */
  height: 90rpx;
  /* Design Width: 266px -> 532rpx */
  width: 532rpx;
  /* Remove top/bottom padding to ensure true center with flex */
  padding: 0;
  /* Smooth transition for hover effect */
  transition: transform 0.1s ease-in-out, opacity 0.1s ease;
  position: relative;
  z-index: 10;
}

.btn-text {
  /* Text should just fit content, or match button width minus padding */
  width: 100%;
  text-align: center;
  color: #ffffff;
  font-family: "PingFang SC", sans-serif;
  font-size: 40rpx; /* 20px * 2 */
  font-weight: 700;
  letter-spacing: 4rpx; /* 2px * 2 */
  line-height: 1; /* Reset line-height to ensure centering */
}
</style>

<style lang="scss">
/* Global style needed for hover-class to work in uni-app/miniprogram */
.btn-active {
  transform: scale(0.95);
  opacity: 0.9;
}
</style>
