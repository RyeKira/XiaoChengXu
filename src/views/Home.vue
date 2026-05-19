<template>
  <div class="home">
    <van-nav-bar title="语境单词学习" />
    <div class="content">
      <van-button type="primary" block @click="startLearning">开始学习</van-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { showToast } from 'vant';

const startLearning = () => {
  showToast('开始学习');
};
</script>

<style scoped>
.content {
  padding: 16px;
}
</style>
