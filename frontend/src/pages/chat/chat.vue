<template>
  <view class="container">
    <!-- Top Navigation -->
    <view class="nav-header">
      <view class="nav-content">
        <view class="back-btn" @tap="handleBack">
          <!-- Simple CSS Arrow -->
          <view class="arrow-left"></view>
        </view>
        <text class="nav-title">AI Chat</text>
      </view>
      <!-- Divider Line -->
      <view class="divider"></view>
    </view>

    <!-- Chat Content -->
    <scroll-view 
      class="chat-list" 
      scroll-y 
      :scroll-into-view="scrollTarget"
      :style="{ paddingBottom: keyboardHeight + 'px' }"
    >
      <view class="message-group" v-for="(msg, index) in messages" :key="msg.id" :id="'msg-' + msg.id">
        
        <!-- AI Message (Left) -->
        <view v-if="msg.type === 'ai'" class="message-row ai-row">
          <view class="avatar ai-avatar">
            <text class="avatar-text">AI</text>
          </view>
          <view class="bubble ai-bubble">
            <text class="message-text">{{ msg.content }}</text>
          </view>
        </view>

        <!-- User Message (Right) -->
        <view v-else class="message-row user-row">
          <view class="bubble user-bubble">
            <text class="message-text">{{ msg.content }}</text>
          </view>
          <view class="avatar user-avatar">
            <text class="avatar-text">Me</text>
          </view>
        </view>

      </view>
      <!-- Spacer for bottom input -->
      <view class="bottom-spacer"></view>
    </scroll-view>

    <!-- Bottom Input Area -->
    <view class="footer" :style="footerStyle">
      <view class="plus-btn">
        <!-- CSS Plus Icon -->
        <view class="plus-icon"></view>
      </view>
      <view class="input-wrapper">
        <textarea
          class="chat-input"
          auto-height
          :show-confirm-bar="false"
          :disable-default-padding="true"
          v-model="inputText"
          placeholder="Type a message..."
          placeholder-class="input-placeholder"
          :adjust-position="false"
          cursor-spacing="20"
          @confirm="sendMessage"
        />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'

const scrollTarget = ref('')
const inputText = ref('')
const keyboardHeight = ref(0)
const safeAreaBottom = ref(0)

const footerStyle = computed(() => ({
  bottom: keyboardHeight.value > 0 ? `${keyboardHeight.value}px` : '0px',
  paddingBottom: keyboardHeight.value > 0 ? '20rpx' : `calc(20rpx + ${safeAreaBottom.value}px)`
}))

const messages = ref([
  { id: 1, type: 'ai', content: '你好！我是你的AI助手，有什么我可以帮你的吗？' },
  { id: 2, type: 'user', content: '我想查询一下我的信用卡账单。' },
  { id: 3, type: 'ai', content: '好的，请问您想查看哪一张卡的账单详情呢？' },
  { id: 4, type: 'user', content: 'Mastercard那一张。' }
])

const sendMessage = () => {
  if (!inputText.value.trim()) return
  
  messages.value.push({
    id: messages.value.length + 1,
    type: 'user',
    content: inputText.value
  })
  
  inputText.value = ''
  
  // Scroll to bottom
  setTimeout(() => {
    scrollTarget.value = 'msg-' + messages.value[messages.value.length - 1].id
  }, 100)
}

const handleBack = () => {
  uni.switchTab({
    url: '/pages/home/home'
  })
}

const onKeyboardHeightChange = (res: any) => {
  keyboardHeight.value = res.height
}

onMounted(() => {
  const sysInfo = uni.getSystemInfoSync()
  safeAreaBottom.value = sysInfo.safeAreaInsets?.bottom || 0
  uni.onKeyboardHeightChange(onKeyboardHeightChange)
})

onUnmounted(() => {
  uni.offKeyboardHeightChange(onKeyboardHeightChange)
})

onShow(() => {
  // Chat page is no longer a tab page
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
  padding-top: calc(var(--status-bar-height) + 10rpx); /* Safe area + 10rpx shift */
  background: #FFFFFF;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 999;
}

.nav-content {
  position: relative;
  height: 88rpx; /* Standard nav height */
  display: flex;
  align-items: center;
  padding-left: 20rpx;
  padding-bottom: 20rpx; /* User requested 20rpx to line */
  box-sizing: content-box; /* To add padding to height if needed, but flex handles alignment */
  margin-top: 10rpx; /* Additional shift down for arrow */
}

.nav-title {
  position: absolute;
  left: 50%;
  transform: translate(-50%, 30rpx);
  font-family: "PingFang SC", sans-serif;
  font-size: 28rpx; /* 14px */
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

/* CSS Left Arrow */
.arrow-left {
  width: 20rpx;
  height: 20rpx;
  border-left: 4rpx solid #333;
  border-bottom: 4rpx solid #333;
  transform: rotate(45deg);
}

.divider {
  width: 100%;
  height: 2rpx; /* 1px */
  background-color: #F0F0F0;
}

/* Chat Area */
.chat-list {
  flex: 1;
  width: 100%;
  padding: 30rpx 20rpx;
  /* Add padding-top to account for fixed header + 20rpx spacing: 
     Header Height = Status bar + 130rpx
     Spacing = 20rpx
     Total = Status bar + 150rpx
  */
  padding-top: calc(var(--status-bar-height) + 150rpx);
  background: #FFFFFF;
  box-sizing: border-box;
  transition: padding-bottom 0.25s cubic-bezier(0.25, 0.1, 0.25, 1);
}

.message-row {
  display: flex;
  width: 100%;
  margin-bottom: 20rpx;
  align-items: flex-start;
}

.ai-row {
  flex-direction: row;
}

.user-row {
  flex-direction: row;
  justify-content: flex-end;
}

.avatar {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ai-avatar {
  background-color: #E0E0E0;
  margin-right: 20rpx;
}

.user-avatar {
  background-color: #BCE663;
  margin-left: 20rpx;
}

.avatar-text {
  font-size: 24rpx;
  color: #FFF;
  font-weight: bold;
}

.ai-avatar .avatar-text {
  color: #555;
}

.bubble {
  max-width: 60%;
  padding: 24rpx 32rpx;
  border-radius: 32rpx;
  font-size: 28rpx;
  line-height: 1.5;
  display: flex;
  align-items: center;
}

.ai-bubble {
  background-color: #F2F4F7;
  color: #1F2024;
  border-bottom-left-radius: 4rpx; /* Flip vertical: Top-Left -> Bottom-Left */
  max-width: calc(100% - 92rpx); /* Allow shrinking, limit width */
  margin-right: 92rpx; /* 72rpx(avatar) + 20rpx(margin) to match user bubble right edge */
  padding: 24rpx 20rpx; /* Symmetric 20rpx padding */
  text-align: left; /* Left align text */
  word-break: break-word; /* Ensure wrapping */
}

.user-bubble {
  background-color: #BCE663;
  color: #1F2024;
  border-bottom-right-radius: 4rpx; /* Flip vertical: Top-Right -> Bottom-Right */
  max-width: calc(100% - 92rpx); /* Allow shrinking, limit width */
  margin-left: 92rpx; /* Reserve space for AI avatar side */
  padding: 24rpx 20rpx; /* Symmetric 20rpx padding */
  text-align: left; /* Left align text */
  word-break: break-word; /* Ensure wrapping */
}

.bottom-spacer {
  height: 180rpx; /* Space for footer */
}

/* Bottom Footer */
.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  box-sizing: border-box;
  background: #FFFFFF;
  display: flex;
  align-items: center;
  /* User specs: 
     Left +: 20rpx from edge. 
     Bottom: adjusted dynamically.
     Input Right: 20rpx from edge.
  */
  padding-left: 20rpx;
  padding-right: 20rpx;
  padding-bottom: 20rpx;
  padding-top: 20rpx; /* Add some top spacing */
  transition: bottom 0.25s cubic-bezier(0.25, 0.1, 0.25, 1), padding-bottom 0.25s cubic-bezier(0.25, 0.1, 0.25, 1);
  z-index: 1000; /* Above tab bar if needed, but tab bar is 9999 */
}

.plus-btn {
  width: 44rpx;
  height: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

/* CSS Plus Icon */
.plus-icon {
  width: 32rpx;
  height: 32rpx;
  position: relative;
}
.plus-icon::before, .plus-icon::after {
  content: '';
  position: absolute;
  background-color: #333;
  border-radius: 2rpx; /* Rounded ends */
}
/* Horizontal line */
.plus-icon::before {
  top: 50%;
  left: 0;
  width: 100%;
  height: 4rpx;
  transform: translateY(-50%);
}
/* Vertical line */
.plus-icon::after {
  left: 50%;
  top: 0;
  width: 4rpx;
  height: 100%;
  transform: translateX(-50%);
}

.input-wrapper {
  flex: 1;
  min-height: 80rpx;
  background-color: #F8F9FE;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
}

.chat-input {
  width: 100%;
  padding: 20rpx 32rpx;
  font-size: 28rpx;
  color: #1F2024;
  line-height: 40rpx;
  box-sizing: border-box;
  background: transparent;
}

.input-placeholder {
  font-family: "PingFang SC", sans-serif;
  font-size: 28rpx;
  color: #8F9098;
}
</style>
