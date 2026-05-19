<template>
  <main class="home-page">
    <van-nav-bar title="语境单词学习" fixed placeholder />

    <section class="hero">
      <div>
        <p class="eyebrow">Today's review</p>
        <h1>先理解语境，再记住单词</h1>
        <p class="hero-copy">
          {{ activeList?.name || '词表' }} · {{ totalSenses }} 个义项 · {{ totalCards }} 条语境卡
        </p>
      </div>
      <button class="streak-button" type="button" aria-label="连续学习天数">
        <span>{{ streakDays }}</span>
        <small>day</small>
      </button>
    </section>

    <section class="stats-grid" aria-label="今日学习概览">
      <div class="stat-tile">
        <span>{{ todayNewCount }}</span>
        <p>今日新学</p>
      </div>
      <div class="stat-tile">
        <span>{{ reviewCount }}</span>
        <p>待复习</p>
      </div>
      <div class="stat-tile">
        <span>{{ masteredCount }}</span>
        <p>已掌握</p>
      </div>
    </section>

    <section class="panel">
      <div class="section-title">
        <div>
          <p class="eyebrow">Word list</p>
          <h2>选择词表</h2>
        </div>
        <van-icon name="records-o" />
      </div>
      <div class="word-list-row">
        <button
          v-for="wordList in wordLists"
          :key="wordList.id"
          class="word-list-chip"
          :class="{ active: wordList.id === activeListId }"
          type="button"
          @click="activeListId = wordList.id"
        >
          <strong>{{ wordList.name }}</strong>
          <span>{{ wordList.level }}</span>
        </button>
      </div>
    </section>

    <section
      v-if="currentWord && currentSense"
      class="flash-card"
      :class="{ flipped: isCardFlipped }"
      aria-label="当前学习卡片"
      @click="isCardFlipped = !isCardFlipped"
    >
      <div class="card-topline">
        <span>{{ currentSense.partOfSpeech }}</span>
        <span>{{ isCardFlipped ? '释义面' : '语境面' }}</span>
      </div>
      <h2>{{ currentWord.text }}</h2>
      <p class="phonetic">{{ currentWord.phonetic }}</p>

      <div v-if="studyCard" class="context-box">
        <template v-if="!isCardFlipped">
          <span>{{ studyCard.type }} · tap to flip</span>
          <p class="context-content">
            <template v-for="(segment, index) in highlightedContext" :key="`${segment.text}-${index}`">
              <mark v-if="segment.highlight">{{ segment.text }}</mark>
              <span v-else>{{ segment.text }}</span>
            </template>
          </p>
        </template>

        <template v-else>
          <span>语境翻译</span>
          <p>{{ studyCard.translation }}</p>
          <div class="all-meanings">
            <strong>单词全部语义</strong>
            <ul>
              <li v-for="sense in currentWordSenses" :key="sense.id">
                {{ sense.partOfSpeech }} {{ sense.meaning }}
              </li>
            </ul>
          </div>
        </template>
      </div>

      <div class="feedback-row" aria-label="学习反馈">
        <van-button block plain type="danger" @click.stop="submitFeedback('忘记')">忘记</van-button>
        <van-button block plain type="warning" @click.stop="submitFeedback('模糊')">模糊</van-button>
        <van-button block type="primary" @click.stop="submitFeedback('认识')">认识</van-button>
      </div>
    </section>

    <section class="panel context-list">
      <div class="section-title">
        <div>
          <p class="eyebrow">Context cards</p>
          <h2>语境样例</h2>
        </div>
        <van-tag plain type="primary">{{ currentCards.length }} 条</van-tag>
      </div>

      <article v-for="card in currentCards" :key="card.id" class="context-item">
        <header>
          <span>{{ card.type }}</span>
          <small>{{ card.source }}</small>
        </header>
        <p>{{ card.content }}</p>
        <small>{{ card.translation }}</small>
      </article>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { showToast } from 'vant'
import {
  MOCK_CONTEXT_CARDS,
  MOCK_SENSES,
  MOCK_WORD_LISTS,
  MOCK_WORDS,
} from '../utils/mock'

const activeListId = ref(MOCK_WORD_LISTS[0]?.id || '')
const currentSenseIndex = ref(0)
const completedCount = ref(0)
const isCardFlipped = ref(false)

const wordLists = computed(() => MOCK_WORD_LISTS)
const activeList = computed(() => wordLists.value.find((item) => item.id === activeListId.value))
const totalSenses = computed(() => MOCK_SENSES.length)
const totalCards = computed(() => MOCK_CONTEXT_CARDS.length)
const todayNewCount = computed(() => Math.min(totalSenses.value, 12))
const reviewCount = computed(() => Math.max(totalSenses.value - completedCount.value, 0))
const masteredCount = computed(() => completedCount.value)
const streakDays = computed(() => (completedCount.value > 0 ? 1 : 0))

const currentSense = computed(() => MOCK_SENSES[currentSenseIndex.value])
const currentWord = computed(() => {
  if (!currentSense.value) return undefined
  return MOCK_WORDS.find((word) => word.id === currentSense.value.wordId)
})
const currentCards = computed(() => {
  if (!currentSense.value) return []
  return MOCK_CONTEXT_CARDS.filter((card) => card.senseId === currentSense.value.id)
})
const studyCard = computed(() => currentCards.value.find((card) => card.source === 'user') || currentCards.value[0])
const currentWordSenses = computed(() => {
  if (!currentWord.value) return []
  return MOCK_SENSES.filter((sense) => sense.wordId === currentWord.value?.id)
})
const highlightedContext = computed(() => {
  if (!studyCard.value || !currentWord.value?.text) return []

  const pattern = new RegExp(`(${escapeRegExp(currentWord.value.text)})`, 'gi')
  return studyCard.value.content.split(pattern).map((text) => ({
    text,
    highlight: text.toLowerCase() === currentWord.value?.text.toLowerCase(),
  }))
})

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const submitFeedback = (label: '认识' | '模糊' | '忘记') => {
  completedCount.value += 1
  currentSenseIndex.value = (currentSenseIndex.value + 1) % Math.max(MOCK_SENSES.length, 1)
  isCardFlipped.value = false
  showToast(`已标记：${label}`)
}
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  padding: 14px 14px 28px;
  color: #17201a;
  background:
    linear-gradient(145deg, rgba(75, 110, 79, 0.14), transparent 34%),
    linear-gradient(0deg, #f4f1e8 0%, #eef5ed 100%);
}

.hero {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
  padding: 22px 4px 18px;
}

.eyebrow {
  margin: 0 0 6px;
  color: #6d776f;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: uppercase;
}

.hero h1 {
  max-width: 260px;
  margin: 0;
  font-size: 30px;
  line-height: 1.12;
  font-weight: 850;
}

.hero-copy {
  margin: 10px 0 0;
  color: #667069;
  font-size: 14px;
  line-height: 1.5;
}

.streak-button {
  display: grid;
  width: 62px;
  height: 62px;
  flex: 0 0 62px;
  place-items: center;
  border: 1px solid rgba(23, 32, 26, 0.12);
  border-radius: 8px;
  color: #182019;
  background: #fdfbf2;
  box-shadow: 0 10px 28px rgba(45, 60, 48, 0.1);
}

.streak-button span {
  font-size: 24px;
  font-weight: 800;
  line-height: 1;
}

.streak-button small {
  margin-top: -14px;
  color: #7d857f;
  font-size: 11px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 12px;
}

.stat-tile,
.panel,
.flash-card {
  border: 1px solid rgba(23, 32, 26, 0.08);
  border-radius: 8px;
  background: rgba(255, 253, 245, 0.86);
  box-shadow: 0 14px 34px rgba(57, 73, 58, 0.1);
}

.stat-tile {
  min-height: 76px;
  padding: 12px;
}

.stat-tile span {
  display: block;
  font-size: 24px;
  font-weight: 850;
}

.stat-tile p {
  margin: 8px 0 0;
  color: #6d776f;
  font-size: 12px;
}

.panel {
  margin-top: 12px;
  padding: 14px;
}

.section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.section-title h2 {
  margin: 0;
  font-size: 18px;
  line-height: 1.2;
}

.word-list-row {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 2px;
}

.word-list-chip {
  min-width: 142px;
  padding: 12px;
  border: 1px solid rgba(23, 32, 26, 0.12);
  border-radius: 8px;
  color: #182019;
  text-align: left;
  background: #fffdf5;
}

.word-list-chip.active {
  border-color: #2e6f4f;
  color: #ffffff;
  background: #2e6f4f;
}

.word-list-chip strong,
.word-list-chip span {
  display: block;
}

.word-list-chip span {
  margin-top: 6px;
  font-size: 12px;
  opacity: 0.72;
}

.flash-card {
  margin-top: 12px;
  padding: 18px;
  background: #182019;
  color: #fffdf5;
  cursor: pointer;
  transition:
    background 180ms ease,
    transform 180ms ease;
}

.flash-card.flipped {
  background: #fffdf5;
  color: #17201a;
  transform: translateY(-1px);
}

.card-topline {
  display: flex;
  justify-content: space-between;
  color: rgba(255, 253, 245, 0.68);
  font-size: 12px;
}

.flash-card.flipped .card-topline,
.flash-card.flipped .phonetic {
  color: #6d776f;
}

.flash-card h2 {
  margin: 18px 0 0;
  font-size: 42px;
  line-height: 1;
}

.phonetic {
  margin: 8px 0 0;
  color: rgba(255, 253, 245, 0.68);
}

.meaning {
  margin: 16px 0;
  font-size: 20px;
  font-weight: 700;
}

.context-box {
  padding: 14px;
  border: 1px solid rgba(255, 253, 245, 0.12);
  border-radius: 8px;
  background: rgba(255, 253, 245, 0.08);
}

.flash-card.flipped .context-box {
  border-color: rgba(23, 32, 26, 0.1);
  background: rgba(46, 111, 79, 0.07);
}

.context-box span {
  color: #a8d8b9;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
}

.flash-card.flipped .context-box span {
  color: #2e6f4f;
}

.context-box p {
  margin: 8px 0;
  font-size: 16px;
  line-height: 1.55;
  white-space: pre-line;
}

.context-box small {
  color: rgba(255, 253, 245, 0.7);
  line-height: 1.5;
}

.context-content mark {
  padding: 0 4px;
  border-radius: 4px;
  color: #17201a;
  font-style: italic;
  font-weight: 850;
  background: #a8d8b9;
}

.all-meanings {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid rgba(23, 32, 26, 0.1);
}

.all-meanings strong {
  display: block;
  color: #2e6f4f;
  font-size: 13px;
  margin-bottom: 8px;
}

.all-meanings ul {
  display: grid;
  gap: 6px;
  margin: 0;
  padding-left: 18px;
}

.feedback-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin-top: 16px;
}

.context-list {
  margin-bottom: 20px;
}

.context-item {
  padding: 12px 0;
  border-top: 1px solid rgba(23, 32, 26, 0.08);
}

.context-item header {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  color: #2e6f4f;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
}

.context-item p {
  margin: 8px 0 6px;
  color: #17201a;
  font-size: 15px;
  line-height: 1.55;
}

.context-item small {
  color: #6d776f;
  line-height: 1.5;
}

@media (min-width: 720px) {
  .home-page {
    max-width: 430px;
    margin: 0 auto;
  }
}
</style>
