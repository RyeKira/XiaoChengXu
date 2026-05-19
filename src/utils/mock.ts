import { WordList, Word, Sense, ContextCard } from '../types';

export const MOCK_WORD_LISTS: WordList[] = [
  {
    id: 'cet4',
    name: '大学英语四级',
    description: '核心高频词汇，覆盖听力、阅读与写作。',
    level: 'College'
  },
  {
    id: 'highschool',
    name: '高中词汇',
    description: '高考基础必备单词。',
    level: 'High School'
  }
];

export const MOCK_WORDS: Word[] = [
  {
    id: 'w1',
    text: 'abandon',
    phonetic: '/əˈbændən/',
  },
  {
    id: 'w2',
    text: 'prohibit',
    phonetic: '/prəˈhɪbɪt/',
  }
];

export const MOCK_SENSES: Sense[] = [
  {
    id: 's1',
    wordId: 'w1',
    meaning: '放弃，抛弃',
    partOfSpeech: 'vt.',
    difficulty: 3
  },
  {
    id: 's2',
    wordId: 'w2',
    meaning: '禁止，阻止',
    partOfSpeech: 'vt.',
    difficulty: 4
  }
];

export const MOCK_CONTEXT_CARDS: ContextCard[] = [
  // abandon - s1
  {
    id: 'c1',
    senseId: 's1',
    type: 'sentence',
    content: 'To leave a place, thing, or person forever.',
    translation: '永远离开一个地方、事物或人。',
    source: 'system' // Oxford/Cambridge Dictionary Style
  },
  {
    id: 'c2',
    senseId: 's1',
    type: 'sentence',
    content: 'The sailors were forced to abandon the ship when it began to sink.',
    translation: '当船开始下沉时，水手们被迫弃船。',
    source: 'system'
  },
  {
    id: 'c3',
    senseId: 's1',
    type: 'dialogue',
    content: 'A: Why is this building so dusty?\nB: It was abandoned many years ago after the factory closed.',
    translation: 'A: 为什么这栋楼这么多灰？\nB: 工厂倒闭后，它在很多年前就被废弃了。',
    source: 'user'
  },
  // prohibit - s2
  {
    id: 'c4',
    senseId: 's2',
    type: 'sentence',
    content: 'To officially refuse to allow something.',
    translation: '正式拒绝允许某事发生（即禁止）。',
    source: 'system' // Merriam-Webster Style
  },
  {
    id: 'c5',
    senseId: 's2',
    type: 'sentence',
    content: 'Smoking is strictly prohibited in the library.',
    translation: '图书馆内严禁吸烟。',
    source: 'system'
  },
  {
    id: 'c6',
    senseId: 's2',
    type: 'dialogue',
    content: 'A: Can we park our car here?\nB: No, the signs say parking is prohibited during office hours.',
    translation: 'A: 我们可以把车停这吗？\nB: 不行，牌子上写着办公时间内禁止停车。',
    source: 'user'
  }
];
