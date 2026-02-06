<template>
  <view class="container">
    <!-- Top Navigation -->
    <view class="nav-header">
      <view class="nav-content">
        <view class="back-btn" @tap="handleBack">
          <view class="arrow-left"></view>
        </view>
        <text class="nav-title">我的成长轨迹</text>
      </view>
      <!-- Divider Line -->
      <view class="divider"></view>
    </view>

    <!-- Content Area -->
    <scroll-view class="content" scroll-y>
      <view class="card-container">
        <view class="growth-card">
          <!-- Top Right Menu Icon -->
          <image class="more-icon" src="/static/icons/more-white.png" mode="aspectFit" />
          
          <view class="card-content">
            <view class="card-left">
              <text class="card-header">成长树微缩图</text>
              <view class="stats-list">
                <view class="stat-line">
                  <text class="stat-label">总坚持: </text>
                  <text class="stat-num">257/360天</text>
                </view>
                <view class="stat-line">
                  <text class="stat-label">完成周期: </text>
                  <text class="stat-num">23/36</text>
                </view>
                <view class="stat-line">
                  <text class="stat-label">重启次数: </text>
                  <text class="stat-num">2次</text>
                </view>
                <text class="stat-sub">(都长成新芽了)</text>
              </view>
              
              <view class="action-btn">
                <text class="btn-text">查看完整成长树</text>
              </view>
            </view>
            
            <view class="card-right">
              <view class="progress-ring">
                <view class="progress-circle-bg"></view>
                <view class="progress-circle-fg"></view>
                <view class="progress-text-container">
                  <text class="progress-percentage">71%</text>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { onShow } from '@dcloudio/uni-app'

const handleBack = () => {
  uni.switchTab({
    url: '/pages/home/home'
  })
}

onShow(() => {
  if (typeof uni.getTabBar === 'function' && uni.getTabBar()) {
    // @ts-ignore
    uni.getTabBar().updateSelected(1)
  }
})
</script>

<style lang="scss" scoped>
/* Reset */
view, text {
  box-sizing: border-box;
}

.container {
  display: flex;
  flex-direction: column;
  background-color: #FFFFFF;
  height: 100vh;
  position: relative;
}

/* Top Navigation */
.nav-header {
  padding-top: calc(var(--status-bar-height) + 10rpx);
  background: #FFFFFF;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 999;
}

.nav-content {
  position: relative;
  height: 88rpx;
  display: flex;
  align-items: center;
  padding-left: 20rpx;
  padding-bottom: 20rpx;
  box-sizing: content-box;
  margin-top: 10rpx;
}

.nav-title {
  position: absolute;
  left: 50%;
  transform: translate(-50%, 30rpx);
  font-family: "PingFang SC", sans-serif;
  font-size: 30rpx;
  font-weight: bold;
  color: #1F2024;
  line-height: 88rpx;
}

.back-btn {
  width: 44rpx;
  height: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.arrow-left {
  width: 20rpx;
  height: 20rpx;
  border-left: 4rpx solid #333;
  border-bottom: 4rpx solid #333;
  transform: rotate(45deg);
}

.divider {
  width: 100%;
  height: 2rpx;
  background-color: #F0F0F0;
}

/* Content */
.content {
  flex: 1;
  width: 100%;
  padding-top: calc(var(--status-bar-height) + 130rpx); /* Header height compensation */
  padding-bottom: calc(180rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(180rpx + env(safe-area-inset-bottom));
  background-color: #F8F9FE;
}

.card-container {
  padding: 30rpx;
}

.growth-card {
  background: #5f33e1; /* Purple Primary */
  border-radius: 48rpx;
  padding: 32rpx;
  position: relative;
  box-shadow: 0 0 40rpx rgba(95, 51, 225, 0.2);
  color: #FFFFFF;
  overflow: hidden;
}

.more-icon {
  position: absolute;
  top: 32rpx;
  right: 32rpx;
  width: 48rpx;
  height: 48rpx;
  opacity: 0.8;
}

.card-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: 10rpx;
}

.card-left {
  flex: 1;
  margin-right: 20rpx;
}

.card-header {
  font-size: 26rpx;
  font-weight: bold;
  margin-bottom: 24rpx;
  display: block;
  line-height: 1.4;
}

.stats-list {
  display: flex;
  flex-direction: column;
  margin-bottom: 32rpx;
}

.stat-line {
  display: flex;
  align-items: baseline;
  line-height: 1.6;
  opacity: 0.9;
}

.stat-label {
  font-size: 26rpx;
}

.stat-num {
  font-size: 32rpx;
  font-family: monospace;
  font-weight: bold;
}

.stat-sub {
  font-size: 24rpx;
  opacity: 0.7;
  margin-left: 40rpx;
  margin-top: 4rpx;
}

.action-btn {
  background: #FFFFFF;
  border-radius: 20rpx;
  padding: 16rpx 32rpx;
  display: inline-block;
}

.btn-text {
  color: #5f33e1;
  font-size: 26rpx;
  font-weight: 600;
}

.card-right {
  display: flex;
  align-items: center;
  justify-content: center;
  padding-bottom: 10rpx;
}

.progress-ring {
  position: relative;
  width: 140rpx;
  height: 140rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.progress-circle-bg {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 10rpx solid rgba(255, 255, 255, 0.2);
  box-sizing: border-box;
}

.progress-circle-fg {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 10rpx solid #FFFFFF;
  box-sizing: border-box;
  /* Simple approximate clip for 71% */
  clip-path: polygon(50% 50%, 50% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 20%); 
  transform: rotate(-90deg); /* Start from top */
}

.progress-text-container {
  position: absolute;
  z-index: 1;
}

.progress-percentage {
  font-size: 32rpx;
  font-weight: bold;
  color: #FFFFFF;
}

</style>
