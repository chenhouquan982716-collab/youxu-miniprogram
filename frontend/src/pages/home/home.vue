<template>
  <movable-area class="main-movable-area">
    <scroll-view :scroll-y="false" class="content-scroll" :show-scrollbar="false">
      <view class="frame">
        <!-- Top Card Wrapper -->
        <view class="frame43837">
          <!-- Top Card: Mastercard 50% -->
          <view class="option3">
            <view class="group1000000794">
              <view class="rectangle16"></view>
              <view class="rectangle17"></view>
            </view>
            <text class="title">Mastercard</text>
            <text class="title2">50%</text>
          </view>
        </view>

        <!-- Tree Image -->
        <image class="image1" src="/static/images/tree-illustration.png" mode="aspectFit" />

        <!-- Option 1: Credit Card List -->
        <view class="option1">
          <!-- Card List -->
          <view 
          v-for="(card, index) in cards" 
          :key="card.id"
          class="card-item"
          :class="card.selected ? 'card-active-wrapper' : 'card-inactive-wrapper'"
        >
          <!-- Background Layer -->
          <view class="card-bg" :class="card.selected ? 'bg-active' : 'bg-inactive'"></view>

          <!-- Content Layer -->
          <view class="card-content">
            <view class="card-info">
              <text class="card-title">{{ card.type }}</text>
              <view class="card-number">
                <text class="dots">XXXX XXXX XXXX</text>
                <text class="digits">{{ card.number }}</text>
              </view>
            </view>
            
            <!-- Active Radio (Flex Item) -->
            <view v-if="card.selected" class="radio-active" @tap.stop="selectCard(index)">
              <view class="radio-dot"></view>
            </view>
          </view>

          <!-- Inactive Radio (Absolute Item) -->
          <view v-if="!card.selected" class="radio-inactive" @tap.stop="selectCard(index)"></view>
        </view>
        </view>

        <!-- Apple Pay Section -->
        <view class="frame43838">
          <view class="radioButton3">
            <view class="ellipse2"></view>
          </view>
          <view class="rectangle19">
            <text class="applePay">Apple Pay</text>
          </view>
        </view>
      </view>
    </scroll-view>

    <!-- Draggable AI Button -->
    <movable-view 
      class="movable-ai-btn"
      direction="all"
      :x="aiBtnPos.x"
      :y="aiBtnPos.y"
      @tap="goToChat"
    >
      <view class="ai-circle">
        <text class="ai-text">AI</text>
      </view>
    </movable-view>
  </movable-area>
</template>

<script setup lang="ts">
// Force refresh 2
import { ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'

const cards = ref([
  { id: 1, type: 'Mastercard', number: '1234', selected: true },
  { id: 2, type: 'Mastercard', number: '1234', selected: false },
  { id: 3, type: 'Mastercard', number: '1234', selected: false }
])

const aiBtnPos = ref({
  x: 300, // Initial right side position
  y: 500  // Initial middle position
})

const selectCard = (index: number) => {
  cards.value[index].selected = !cards.value[index].selected
}

const goToChat = () => {
  uni.navigateTo({
    url: '/pages/chat/chat'
  })
}

onShow(() => {
  if (typeof uni.getTabBar === 'function' && uni.getTabBar()) {
    // @ts-ignore
    uni.getTabBar().updateSelected(0)
  }
})
</script>

<style lang="scss" scoped>
view, text, image {
  box-sizing: border-box;
}

.frame {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  background: #ffffff;
  padding-top: 72rpx; /* Adjusted: 202rpx - 130rpx = 72rpx */
  width: 750rpx;
  min-height: 100%;
  overflow: hidden;
  padding-bottom: 20rpx; /* Reduced since container ends above nav bar */
}

.frame43837 {
  display: flex;
  align-items: center;
  align-self: stretch;
  margin-right: 48rpx; /* 24px * 2 */
  margin-left: 48rpx; /* 24px * 2 */
}

.option3 {
  position: relative;
  /* width: 686rpx; Removed fixed width */
  width: 100%; /* Adapts to parent container */
  height: 116rpx; /* 58px * 2 */
  /* border: 2rpx solid #d4d6dd; Removed border */
  border-radius: 32rpx; /* 16px * 2 */
  background: #ffffff;
  /* flex-shrink: 0; */
  box-sizing: border-box;

  &:active {
    opacity: 0.8;
    transform: scale(0.98);
  }

  .title {
    position: absolute;
    top: 18rpx;
    left: 52rpx;
    font-size: 28rpx;
    color: #1f2024;
    line-height: 40rpx;
    font-family: "PingFang SC", sans-serif;
  }

  .title2 {
    position: absolute;
    top: 18rpx;
    right: 52rpx;
    font-size: 24rpx;
    color: #1f2024;
    line-height: 40rpx;
    font-family: "PingFang SC", sans-serif;
    text-align: right;
  }

  .group1000000794 {
      position: absolute;
      top: 74rpx; /* 18(top) + 40(title) + 16(gap) */
      left: 52rpx;
      right: 52rpx; /* Set right to stretch width */
      width: auto; /* Remove fixed width */
      height: 20rpx; /* Updated to match children height */

    .rectangle16 {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%; /* Auto width */
      height: 20rpx; /* Increased by 100% from 10rpx */
      background: #5030e5;
      opacity: 0.1;
      border-radius: 200rpx;
    }

    .rectangle17 {
      position: absolute;
      top: 0;
      left: 0;
      width: 318rpx; /* 159px * 2 */
      height: 20rpx; /* Increased by 100% from 10rpx */
      background: #a1d336;
      border-radius: 200rpx;
    }
  }
}

.option1 {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  align-items: center;
  align-self: stretch;
  margin: 30rpx 48rpx 0;
  border: 2rpx solid #d4d6dd;
  border-radius: 32rpx; /* 16px * 2 */
  padding: 22rpx; /* Reduced padding to enlarge inner cards by ~3% */
  row-gap: 20rpx; /* 10px * 2 */

  .card-item {
    position: relative;
    width: 100%; /* Auto width to fit padding */
    height: 118rpx; /* 114rpx * 1.03 ≈ 118rpx */
    /* Padding is now handled by .card-content */
  }

  .card-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: 24rpx; /* 12px * 2 */
    border: 2rpx solid #d4d6dd;
    box-sizing: border-box;
  }

  .bg-active {
    background: #bce663; /* Green Active */
    opacity: 0.81;
  }

  .bg-inactive {
    background: #ffffff; /* White Inactive */
    opacity: 0.81;
  }

  .card-content {
    position: relative;
    z-index: 1;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    box-sizing: border-box;
  }

  /* Active State Content */
  .card-active-wrapper .card-content {
    justify-content: space-between;
    padding: 20rpx 32rpx 16rpx 30rpx; /* 10px 16px 8px 15px * 2 */
  }

  /* Inactive State Content */
  .card-inactive-wrapper .card-content {
    justify-content: flex-start;
    padding: 20rpx 202rpx 16rpx 30rpx; /* 10px 101px 8px 15px * 2 */
  }

  .card-info {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .card-title {
    font-size: 28rpx;
    color: #2d2e33;
    line-height: 32rpx;
    font-weight: 500;
  }

  .card-number {
    display: flex;
    align-items: baseline;
    margin-top: 14rpx;
    color: #6b6c79;
    
    .dots {
      font-size: 20rpx;
      letter-spacing: 0.2rpx;
    }
    .digits {
      font-size: 24rpx;
      margin-left: 4rpx;
      letter-spacing: 0.24rpx;
    }
  }

  /* Active Radio (Flex Item) */
  .radio-active {
    position: relative; /* Anchor for pseudo-element */
    width: 36rpx; /* 18px * 2 */
    height: 36rpx;
    background: #006ffd;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    
    /* Increase hit area to ~88rpx (44px) */
    &::after {
      content: '';
      position: absolute;
      top: -26rpx;
      right: -26rpx;
      bottom: -26rpx;
      left: -26rpx;
    }

    .radio-dot {
      width: 12rpx; /* 6px * 2 */
      height: 12rpx;
      background: #ffffff;
      border-radius: 50%;
    }
  }

  /* Inactive Radio (Absolute Item) */
  .radio-inactive {
    position: absolute;
    top: 40rpx; /* 20px * 2 */
    right: 30rpx; /* 15px * 2 */
    width: 36rpx; /* 18px * 2 */
    height: 36rpx;
    border: 4rpx solid #c5c6cc;
    border-radius: 50%;
    box-sizing: border-box;
    z-index: 2; /* Ensure it is clickable above .card-content */

    /* Increase hit area to ~88rpx (44px) */
    &::after {
      content: '';
      position: absolute;
      top: -26rpx;
      right: -26rpx;
      bottom: -26rpx;
      left: -26rpx;
    }
  }
}

.image1 {
  margin-top: 30rpx;
  width: 384rpx; /* 366rpx * 1.05 ≈ 384rpx */
  height: 384rpx;
}

.frame43838 {
  position: relative;
  align-self: stretch;
  margin: 20rpx 48rpx 0; /* Reduced margin */
  height: 96rpx; /* 48px * 2 */

  .radioButton3 {
    display: flex;
    position: absolute;
    top: 32rpx; /* 16px * 2 */
    left: 34rpx; /* 17px * 2 */
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: #006ffd;
    padding: 10rpx; /* 5px * 2 */
    width: 32rpx; /* 16px * 2 */
    height: 32rpx;
    z-index: 2;

    .ellipse2 {
      width: 12rpx; /* 6px * 2 */
      height: 12rpx;
      background: #ffffff;
      border-radius: 50%;
    }
  }

  .rectangle19 {
    display: flex;
    position: absolute;
    top: 0;
    left: 0;
    align-items: center;
    border: 2rpx solid #d4d6dd;
    border-radius: 32rpx; /* 16px * 2 */
    background: rgba(255, 255, 255, 0.38); /* #ffffff61 */
    padding: 32rpx 344rpx 34rpx 84rpx; /* 16px 172px 17px 42px * 2 */
    width: 100%;
    height: 96rpx;
    box-sizing: border-box;

    .applePay {
      font-size: 24rpx; /* 12px * 2 */
      font-weight: 700;
      color: #71727a;
    }
  }
}

/* Movable Area Container - Must fill screen for drag to work */
.main-movable-area {
  position: fixed;
  left: 0;
  width: 750rpx;
  /* Top boundary: Status Bar Height + 130rpx */
  top: calc(var(--status-bar-height) + 130rpx);
  /* Bottom boundary: Bottom Nav Height */
  /* Min-height 160rpx vs Content(88) + Padding(16) + Safe Area */
  bottom: max(160rpx, calc(104rpx + constant(safe-area-inset-bottom)));
  bottom: max(160rpx, calc(104rpx + env(safe-area-inset-bottom)));
  height: auto; /* Let top and bottom define height */
  background-color: #f8f8f8; /* Default page background */
  overflow: hidden;
}

/* Scroll View inside Movable Area */
.content-scroll {
  width: 100%;
  height: 100%;
}

.movable-ai-btn {
  width: 120rpx;
  height: 120rpx;
  z-index: 999; /* Ensure it's on top */
}

.ai-circle {
  width: 120rpx;
  height: 120rpx;
  background: #D9D9D9; /* User requested color */
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  /* Optional: Add slight shadow for depth if needed, but keeping it simple as requested */
}

.ai-text {
  color: #000000; /* Dark text for contrast on light gray */
  font-size: 32rpx;
  font-weight: bold;
  font-family: "PingFang SC", sans-serif;
}
</style>