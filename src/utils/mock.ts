import { WordList, Word, Sense, ContextCard } from '../types';

type PartOfSpeech = 'n.' | 'vt.' | 'vi.' | 'adj.' | 'adv.' | 'conj.' | 'prep.';
type WordSeed = [text: string, meaning: string, partOfSpeech: PartOfSpeech, difficulty: number];
type ContextOverride = {
  definition: string;
  definitionTranslation: string;
  usage: string;
  usageTranslation: string;
  dialogue: string;
  dialogueTranslation: string;
};
type Scene =
  | 'school'
  | 'exam'
  | 'workplace'
  | 'news'
  | 'technology'
  | 'transport'
  | 'rule'
  | 'daily'
  | 'social'
  | 'health'
  | 'shopping';

const pad = (value: number) => String(value).padStart(3, '0');

const PART_OF_SPEECH_LABEL: Record<PartOfSpeech, string> = {
  'n.': 'noun',
  'vt.': 'verb',
  'vi.': 'verb',
  'adj.': 'adjective',
  'adv.': 'adverb',
  'conj.': 'conjunction',
  'prep.': 'preposition',
};

const WORD_SEEDS: WordSeed[] = [
  ['abandon', '放弃；抛弃', 'vt.', 3],
  ['ability', '能力；本领', 'n.', 2],
  ['able', '能够的；有能力的', 'adj.', 1],
  ['absent', '缺席的；不在场的', 'adj.', 2],
  ['absolute', '绝对的；完全的', 'adj.', 4],
  ['absorb', '吸收；理解', 'vt.', 4],
  ['abstract', '抽象的；摘要', 'adj.', 4],
  ['academic', '学术的；学院的', 'adj.', 3],
  ['accept', '接受；认可', 'vt.', 2],
  ['access', '接近；通道；访问', 'n.', 3],
  ['accident', '事故；意外', 'n.', 2],
  ['accompany', '陪伴；伴随', 'vt.', 4],
  ['accomplish', '完成；实现', 'vt.', 4],
  ['account', '账户；解释；说明', 'n.', 2],
  ['accurate', '准确的；精确的', 'adj.', 3],
  ['achieve', '实现；达到', 'vt.', 3],
  ['achievement', '成就；完成', 'n.', 3],
  ['acquire', '获得；学到', 'vt.', 4],
  ['adapt', '适应；改编', 'vt.', 3],
  ['addition', '增加；附加', 'n.', 2],
  ['adequate', '足够的；适当的', 'adj.', 3],
  ['adjust', '调整；适应', 'vt.', 3],
  ['advance', '前进；进展', 'vt.', 3],
  ['advantage', '优势；好处', 'n.', 2],
  ['advertise', '做广告；宣传', 'vt.', 3],
  ['advice', '建议；忠告', 'n.', 2],
  ['affect', '影响；感动', 'vt.', 3],
  ['afford', '买得起；承担得起', 'vt.', 2],
  ['aggressive', '好斗的；有进取心的', 'adj.', 4],
  ['agriculture', '农业', 'n.', 3],
  ['agree', '同意；一致', 'vi.', 1],
  ['agreement', '协议；一致', 'n.', 2],
  ['ahead', '在前面；提前', 'adv.', 2],
  ['aim', '目标；瞄准', 'n.', 2],
  ['airplane', '飞机', 'n.', 1],
  ['alcohol', '酒精', 'n.', 2],
  ['alive', '活着的；有活力的', 'adj.', 1],
  ['allow', '允许；让', 'vt.', 1],
  ['alter', '改变；修改', 'vt.', 3],
  ['although', '虽然；尽管', 'conj.', 2],
  ['ambition', '野心；抱负', 'n.', 3],
  ['ancient', '古代的；古老的', 'adj.', 2],
  ['anger', '生气；怒火', 'n.', 2],
  ['announce', '宣布；通知', 'vt.', 3],
  ['annual', '每年的；年度的', 'adj.', 3],
  ['anxiety', '焦虑；担忧', 'n.', 4],
  ['anxious', '焦虑的；渴望的', 'adj.', 3],
  ['apartment', '公寓', 'n.', 2],
  ['apologize', '道歉', 'vi.', 2],
  ['apparent', '明显的；表面上的', 'adj.', 4],
  ['appeal', '呼吁；吸引', 'vt.', 3],
  ['appearance', '外表；出现', 'n.', 2],
  ['application', '申请；应用', 'n.', 3],
  ['apply', '申请；应用', 'vt.', 2],
  ['appoint', '任命；约定', 'vt.', 3],
  ['appreciate', '欣赏；感激', 'vt.', 3],
  ['approach', '接近；方法', 'n.', 3],
  ['appropriate', '适当的；合适的', 'adj.', 4],
  ['approve', '赞成；批准', 'vt.', 3],
  ['approximately', '大约', 'adv.', 4],
  ['architecture', '建筑学；建筑风格', 'n.', 3],
  ['argument', '争论；理由', 'n.', 3],
  ['arrange', '安排；整理', 'vt.', 2],
  ['arrival', '到达；到来', 'n.', 2],
  ['article', '文章；物品', 'n.', 2],
  ['artificial', '人工的；假的', 'adj.', 4],
  ['aspect', '方面；角度', 'n.', 3],
  ['assemble', '集合；装配', 'vt.', 4],
  ['assess', '评估；估价', 'vt.', 4],
  ['assign', '分配；指派', 'vt.', 4],
  ['assist', '帮助；协助', 'vt.', 3],
  ['assume', '假定；承担', 'vt.', 3],
  ['attract', '吸引；引起', 'vt.', 3],
  ['available', '可获得的；可用的', 'adj.', 3],
  ['average', '平均的；平均数', 'n.', 2],
  ['aware', '意识到的；知道的', 'adj.', 3],
  ['balance', '平衡；天平', 'n.', 2],
  ['benefit', '益处；受益', 'n.', 2],
  ['beyond', '超过；在...之外', 'prep.', 2],
  ['bitter', '苦的；痛苦的', 'adj.', 2],
  ['boundary', '边界；界限', 'n.', 4],
  ['budget', '预算', 'n.', 3],
];

const WORD_SCENES: Record<string, Scene> = {
  abandon: 'news',
  ability: 'exam',
  able: 'school',
  absent: 'school',
  absolute: 'exam',
  absorb: 'school',
  abstract: 'school',
  academic: 'school',
  accept: 'daily',
  access: 'technology',
  accident: 'transport',
  accompany: 'daily',
  accomplish: 'workplace',
  account: 'shopping',
  accurate: 'exam',
  achieve: 'exam',
  achievement: 'exam',
  acquire: 'school',
  adapt: 'technology',
  addition: 'school',
  adequate: 'exam',
  adjust: 'technology',
  advance: 'workplace',
  advantage: 'workplace',
  advertise: 'social',
  advice: 'daily',
  affect: 'health',
  afford: 'shopping',
  aggressive: 'workplace',
  agriculture: 'news',
  agree: 'daily',
  agreement: 'workplace',
  ahead: 'transport',
  aim: 'exam',
  airplane: 'transport',
  alcohol: 'health',
  alive: 'health',
  allow: 'rule',
  alter: 'technology',
  although: 'school',
  ambition: 'exam',
  ancient: 'news',
  anger: 'daily',
  announce: 'news',
  annual: 'news',
  anxiety: 'health',
  anxious: 'exam',
  apartment: 'daily',
  apologize: 'daily',
  apparent: 'news',
  appeal: 'news',
  appearance: 'social',
  application: 'workplace',
  apply: 'workplace',
  appoint: 'workplace',
  appreciate: 'daily',
  approach: 'workplace',
  appropriate: 'exam',
  approve: 'workplace',
  approximately: 'exam',
  architecture: 'school',
  argument: 'daily',
  arrange: 'workplace',
  arrival: 'transport',
  article: 'school',
  artificial: 'technology',
  aspect: 'school',
  assemble: 'technology',
  assess: 'exam',
  assign: 'workplace',
  assist: 'workplace',
  assume: 'exam',
  attract: 'social',
  available: 'technology',
  average: 'exam',
  aware: 'daily',
  balance: 'shopping',
  benefit: 'health',
  beyond: 'exam',
  bitter: 'health',
  boundary: 'rule',
  budget: 'shopping',
};

const CONTEXT_OVERRIDES: Record<string, ContextOverride> = {
  attract: {
    definition: 'To attract means to make someone interested in something or to make something move toward it.',
    definitionTranslation: '英英释义：使某人对某事产生兴趣，或使某物向其靠近。',
    usage: 'The career fair attracted many students who were looking for internships.',
    usageTranslation: '招聘会吸引了许多正在寻找实习机会的学生。',
    dialogue: 'A: Why did this video attract so many views?\nB: It explained a difficult topic in a simple way.',
    dialogueTranslation: 'A：为什么这个视频吸引了这么多观看？\nB：它用简单方式解释了一个难题。',
  },
  available: {
    definition: 'If something is available, people can get it, use it, or find it when they need it.',
    definitionTranslation: '英英释义：某物可被获得、使用或找到。',
    usage: 'Free Wi-Fi is available in most areas of the campus library.',
    usageTranslation: '校园图书馆大多数区域都可以使用免费 Wi-Fi。',
    dialogue: 'A: Is the study room available this afternoon?\nB: Yes, you can book it in the app.',
    dialogueTranslation: 'A：今天下午自习室可用吗？\nB：可以，你能在 App 上预约。',
  },
  average: {
    definition: 'An average is the usual level or the number found by dividing a total by how many things there are.',
    definitionTranslation: '英英释义：平均水平，或总数除以数量后得到的数值。',
    usage: 'The average score in this listening test was higher than last month.',
    usageTranslation: '这次听力测试的平均分比上个月更高。',
    dialogue: 'A: What is the class average?\nB: It is about 78 points this time.',
    dialogueTranslation: 'A：班级平均分是多少？\nB：这次大约是 78 分。',
  },
  aware: {
    definition: 'If you are aware of something, you know that it exists or understand what is happening.',
    definitionTranslation: '英英释义：知道某事存在，或理解正在发生的情况。',
    usage: 'Students should be aware of the deadline before submitting the application.',
    usageTranslation: '学生在提交申请前应清楚截止日期。',
    dialogue: 'A: Are you aware that the classroom changed?\nB: Yes, the teacher posted a notice online.',
    dialogueTranslation: 'A：你知道教室换了吗？\nB：知道，老师在网上发了通知。',
  },
  balance: {
    definition: 'Balance is a state in which different parts are kept in the right amount or position.',
    definitionTranslation: '英英释义：不同部分在数量或位置上保持恰当、稳定的状态。',
    usage: 'Many college students try to keep a balance between study and part-time work.',
    usageTranslation: '许多大学生努力在学习和兼职之间保持平衡。',
    dialogue: 'A: How do you keep your study-life balance?\nB: I make a weekly plan and leave time to rest.',
    dialogueTranslation: 'A：你怎么保持学习和生活的平衡？\nB：我会做周计划，并留出休息时间。',
  },
  benefit: {
    definition: 'A benefit is a good or helpful result that comes from something.',
    definitionTranslation: '英英释义：某事带来的好处或有益结果。',
    usage: 'One benefit of daily review is that new words stay fresh in memory.',
    usageTranslation: '每日复习的一个好处是新单词能在记忆中保持清晰。',
    dialogue: 'A: What is the benefit of using context cards?\nB: They show how a word works in real sentences.',
    dialogueTranslation: 'A：使用语境卡有什么好处？\nB：它们展示单词在真实句子中的用法。',
  },
  beyond: {
    definition: 'Beyond means farther than a place, time, or limit, or more than what is expected.',
    definitionTranslation: '英英释义：超过某个地点、时间或限制，也可表示超出预期。',
    usage: 'The article goes beyond grammar and explains how the phrase is used in conversation.',
    usageTranslation: '这篇文章不只讲语法，还解释了这个短语在对话中的用法。',
    dialogue: 'A: Is this topic beyond the CET-4 level?\nB: A little, but it is useful for reading news.',
    dialogueTranslation: 'A：这个话题超出四级水平了吗？\nB：有一点，但对阅读新闻有帮助。',
  },
  bitter: {
    definition: 'Bitter describes a sharp, unpleasant taste, or a feeling of anger and disappointment.',
    definitionTranslation: '英英释义：形容刺鼻难入口的味道，也可指愤怒和失望的情绪。',
    usage: 'The medicine tasted bitter, but the doctor said it would help.',
    usageTranslation: '药尝起来很苦，但医生说它会有帮助。',
    dialogue: 'A: Why does this coffee taste bitter?\nB: It may have been brewed for too long.',
    dialogueTranslation: 'A：这杯咖啡为什么尝起来很苦？\nB：可能冲泡时间太长了。',
  },
  boundary: {
    definition: 'A boundary is a real or imagined line that marks the edge or limit of something.',
    definitionTranslation: '英英释义：标记某事物边缘或限制的真实或想象界线。',
    usage: 'The school set a clear boundary between public posts and private student information.',
    usageTranslation: '学校在公开发布内容和学生私人信息之间划定了清晰界限。',
    dialogue: 'A: Why did the app add privacy boundaries?\nB: To stop users from sharing sensitive data by mistake.',
    dialogueTranslation: 'A：这个 App 为什么加入隐私边界？\nB：为了防止用户误分享敏感数据。',
  },
  budget: {
    definition: 'A budget is a plan for how much money will be spent and how it will be used.',
    definitionTranslation: '英英释义：关于花多少钱以及如何使用这些钱的计划。',
    usage: 'The student made a monthly budget to control food and transport costs.',
    usageTranslation: '这名学生制定了月度预算来控制餐饮和交通费用。',
    dialogue: 'A: Can we buy a new tablet this month?\nB: Only if it fits our budget.',
    dialogueTranslation: 'A：这个月我们能买新平板吗？\nB：只有在预算允许的情况下才行。',
  },
};

const toSense = (
  [text, meaning, partOfSpeech, difficulty]: WordSeed,
  wordId: string,
  senseId: string,
): Sense => ({
  id: senseId,
  wordId,
  meaning,
  partOfSpeech,
  difficulty,
});

const buildDefinitionContent = (text: string, meaning: string, partOfSpeech: PartOfSpeech) =>
  `The ${PART_OF_SPEECH_LABEL[partOfSpeech]} ${text} means ${meaning}.`;

const buildUsageSentence = (text: string, meaning: string, partOfSpeech: PartOfSpeech) => {
  const scene = WORD_SCENES[text] ?? 'daily';

  switch (scene) {
    case 'school':
      if (partOfSpeech === 'n.') return `The teacher introduced ${text} in class as a key topic.`;
      if (partOfSpeech === 'adj.') return `The reading task became ${text} after the teacher explained it.`;
      if (partOfSpeech === 'adv.') return `The student read the answer ${text} in the pronunciation drill.`;
      return `The teacher asked students to ${text} the idea in a short exercise.`;
    case 'exam':
      if (partOfSpeech === 'n.') return `The exam included ${text} as part of the reading section.`;
      if (partOfSpeech === 'adj.') return `The test result looked ${text} for this level.`;
      if (partOfSpeech === 'adv.') return `The candidate answered ${text} under exam pressure.`;
      return `The test asked students to ${text} the problem in a clear way.`;
    case 'workplace':
      if (partOfSpeech === 'n.') return `The manager discussed ${text} during the meeting.`;
      if (partOfSpeech === 'adj.') return `The team kept the plan ${text} to meet the deadline.`;
      if (partOfSpeech === 'adv.') return `The staff replied ${text} in the project chat.`;
      return `The manager asked the team to ${text} the report before Friday.`;
    case 'news':
      if (partOfSpeech === 'n.') return `The news report highlighted ${text} in today's story.`;
      if (partOfSpeech === 'adj.') return `The report described the situation as ${text}.`;
      if (partOfSpeech === 'adv.') return `The spokesperson explained it ${text} in the broadcast.`;
      return `The journalist said the government would ${text} the policy after review.`;
    case 'technology':
      if (partOfSpeech === 'n.') return `The app shows ${text} in the settings page.`;
      if (partOfSpeech === 'adj.') return `The platform uses a ${text} feature for users.`;
      if (partOfSpeech === 'adv.') return `The device responded ${text} in the demo.`;
      return `The platform can ${text} data quickly for the user.`;
    case 'transport':
      if (partOfSpeech === 'n.') return `The sign at the station mentions ${text}.`;
      if (partOfSpeech === 'adj.') return `The route felt ${text} during the rush hour trip.`;
      if (partOfSpeech === 'adv.') return `The taxi moved ${text} through the traffic.`;
      return `The driver had to ${text} the route because of road works.`;
    case 'rule':
      if (partOfSpeech === 'n.') return `The notice explains the ${text} clearly.`;
      if (partOfSpeech === 'adj.') return `The policy makes the area ${text} after 10 p.m.`;
      if (partOfSpeech === 'adv.') return `The rule was enforced ${text} at the gate.`;
      return `The sign says you cannot ${text} here.`;
    case 'social':
      if (partOfSpeech === 'n.') return `The post on social media mentioned ${text}.`;
      if (partOfSpeech === 'adj.') return `The comment sounded ${text} in the group chat.`;
      if (partOfSpeech === 'adv.') return `He replied ${text} under the post.`;
      return `The creator used ${text} in a short caption online.`;
    case 'health':
      if (partOfSpeech === 'n.') return `The doctor talked about ${text} during the checkup.`;
      if (partOfSpeech === 'adj.') return `The patient felt ${text} after the long flight.`;
      if (partOfSpeech === 'adv.') return `She recovered ${text} after a few days.`;
      return `The doctor told the patient to ${text} the habit carefully.`;
    case 'shopping':
      if (partOfSpeech === 'n.') return `The store listed ${text} on the price tag.`;
      if (partOfSpeech === 'adj.') return `The offer stayed ${text} for a small purchase.`;
      if (partOfSpeech === 'adv.') return `The customer paid ${text} at the cashier.`;
      return `The family tried to ${text} the total cost before paying.`;
    case 'daily':
    default:
      if (partOfSpeech === 'n.') return `People use ${text} in everyday conversation.`;
      if (partOfSpeech === 'adj.') return `The word feels ${text} in a normal conversation.`;
      if (partOfSpeech === 'adv.') return `She said it ${text} in a calm conversation.`;
      return `We often ${text} this idea in daily conversation.`;
  }
};

const buildDialogue = (text: string, partOfSpeech: PartOfSpeech) => {
  const scene = WORD_SCENES[text] ?? 'daily';

  switch (scene) {
    case 'school':
      if (partOfSpeech === 'n.') return `A: Did the teacher explain ${text} today?\nB: Yes, it came up in class.`;
      if (partOfSpeech === 'adj.') return `A: Was the reading task ${text}?\nB: Yes, but the teacher broke it down.`;
      if (partOfSpeech === 'adv.') return `A: Did you read the sentence ${text}?\nB: Yes, it was part of the drill.`;
      return `A: Did the teacher ask you to ${text} the idea?\nB: Yes, we practiced it in class.`;
    case 'exam':
      if (partOfSpeech === 'n.') return `A: Was ${text} on the test?\nB: Yes, it was a key point.`;
      if (partOfSpeech === 'adj.') return `A: Did the score look ${text}?\nB: Yes, it was good enough.`;
      if (partOfSpeech === 'adv.') return `A: Did you answer ${text}?\nB: Yes, I stayed calm.`;
      return `A: Did the exam ask you to ${text} the problem?\nB: Yes, that was the main task.`;
    case 'workplace':
      if (partOfSpeech === 'n.') return `A: Did the manager mention ${text}?\nB: Yes, we covered it in the meeting.`;
      if (partOfSpeech === 'adj.') return `A: Is the plan ${text} enough for the deadline?\nB: Yes, the team agreed.`;
      if (partOfSpeech === 'adv.') return `A: Did the team reply ${text}?\nB: Yes, they answered in the chat.`;
      return `A: Should we ${text} the report now?\nB: Yes, let's finish it before Friday.`;
    case 'news':
      if (partOfSpeech === 'n.') return `A: Did you read the report about ${text}?\nB: Yes, it was in today's news.`;
      if (partOfSpeech === 'adj.') return `A: Did the article sound ${text}?\nB: Yes, it matched the report.`;
      if (partOfSpeech === 'adv.') return `A: Did the spokesperson explain it ${text}?\nB: Yes, very clearly.`;
      return `A: Did the news say they would ${text} the policy?\nB: Yes, that was the update.`;
    case 'technology':
      if (partOfSpeech === 'n.') return `A: Does the app support ${text}?\nB: Yes, it's in the settings page.`;
      if (partOfSpeech === 'adj.') return `A: Is the feature ${text}?\nB: Yes, users can turn it on.`;
      if (partOfSpeech === 'adv.') return `A: Did the device respond ${text}?\nB: Yes, it worked smoothly.`;
      return `A: Can the platform ${text} the file?\nB: Yes, that feature is built in.`;
    case 'transport':
      if (partOfSpeech === 'n.') return `A: Did the station sign mention ${text}?\nB: Yes, I saw it near the platform.`;
      if (partOfSpeech === 'adj.') return `A: Was the route ${text} in rush hour?\nB: Yes, traffic was heavy.`;
      if (partOfSpeech === 'adv.') return `A: Did the taxi move ${text}?\nB: Yes, it moved through the traffic.`;
      return `A: Did the driver have to ${text} the route?\nB: Yes, the road was blocked.`;
    case 'rule':
      if (partOfSpeech === 'n.') return `A: Did you see the ${text} on the notice?\nB: Yes, it was clearly posted.`;
      if (partOfSpeech === 'adj.') return `A: Is the area ${text} after 10 p.m.?\nB: Yes, the sign says so.`;
      if (partOfSpeech === 'adv.') return `A: Was the rule enforced ${text}?\nB: Yes, at the gate.`;
      return `A: Is it okay to ${text} here?\nB: No, the sign says it's restricted.`;
    case 'social':
      if (partOfSpeech === 'n.') return `A: Did you see the post about ${text}?\nB: Yes, it got a lot of comments.`;
      if (partOfSpeech === 'adj.') return `A: Did the comment sound ${text}?\nB: Yes, that was the tone.`;
      if (partOfSpeech === 'adv.') return `A: Did he reply ${text}?\nB: Yes, under the post.`;
      return `A: Did the creator use ${text} in the caption?\nB: Yes, I saw it online.`;
    case 'health':
      if (partOfSpeech === 'n.') return `A: What did the doctor say about ${text}?\nB: He mentioned it during the checkup.`;
      if (partOfSpeech === 'adj.') return `A: Did you feel ${text} after the trip?\nB: Yes, but I rested later.`;
      if (partOfSpeech === 'adv.') return `A: Did she recover ${text}?\nB: Yes, after a few days.`;
      return `A: Did the doctor tell you to ${text} the habit?\nB: Yes, that was the advice.`;
    case 'shopping':
      if (partOfSpeech === 'n.') return `A: Did the store list ${text} on the tag?\nB: Yes, it was on the receipt.`;
      if (partOfSpeech === 'adj.') return `A: Was the offer ${text} for the sale?\nB: Yes, it was pretty good.`;
      if (partOfSpeech === 'adv.') return `A: Did you pay ${text} at the cashier?\nB: Yes, I finished quickly.`;
      return `A: Did the family try to ${text} the cost?\nB: Yes, that was the goal.`;
    case 'daily':
    default:
      if (partOfSpeech === 'n.') return `A: Do people still use ${text} like that?\nB: Yes, it's common in conversation.`;
      if (partOfSpeech === 'adj.') return `A: Does that sound ${text}?\nB: Yes, it's a normal expression.`;
      if (partOfSpeech === 'adv.') return `A: Did she say it ${text}?\nB: Yes, very naturally.`;
      return `A: Do you use ${text} in daily speech?\nB: Yes, quite often.`;
  }
};

const toCards = (
  [text, meaning, partOfSpeech]: WordSeed,
  senseId: string,
  cardPrefix: string,
): ContextCard[] => {
  const override = CONTEXT_OVERRIDES[text];
  const definition = override?.definition ?? buildDefinitionContent(text, meaning, partOfSpeech);
  const usage = override?.usage ?? buildUsageSentence(text, meaning, partOfSpeech);
  const dialogue = override?.dialogue ?? buildDialogue(text, partOfSpeech);

  return [
    {
      id: `${cardPrefix}-1`,
      senseId,
      type: 'sentence',
      content: definition,
      translation: override?.definitionTranslation ?? `权威释义：${meaning}`,
      source: 'system',
    },
    {
      id: `${cardPrefix}-2`,
      senseId,
      type: 'sentence',
      content: usage,
      translation: override?.usageTranslation ?? `示例用法：${text} 的常见语境练习。`,
      source: 'user',
    },
    {
      id: `${cardPrefix}-3`,
      senseId,
      type: 'dialogue',
      content: dialogue,
      translation: override?.dialogueTranslation ?? `对话练习：${text} 的口语语境。`,
      source: 'user',
    },
  ];
};

const seededWords = WORD_SEEDS.map((seed, index) => {
  const wordId = `w${pad(index + 1)}`;
  const senseId = `s${pad(index + 1)}`;
  const cardPrefix = `c${pad(index + 1)}`;

  return {
    word: {
      id: wordId,
      text: seed[0],
      phonetic: `/${seed[0]}/`,
    } satisfies Word,
    sense: toSense(seed, wordId, senseId),
    cards: toCards(seed, senseId, cardPrefix),
  };
});

export const MOCK_WORD_LISTS: WordList[] = [
  {
    id: 'cet4',
    name: '大学英语四级',
    description: '核心 CET-4 风格词汇，覆盖阅读、听力与写作常见语境。',
    level: 'College',
  },
  {
    id: 'highschool',
    name: '高中词汇',
    description: '高考基础高频词汇。',
    level: 'High School',
  },
];

export const MOCK_WORDS: Word[] = seededWords.map(({ word }) => word);

export const MOCK_SENSES: Sense[] = seededWords.map(({ sense }) => sense);

export const MOCK_CONTEXT_CARDS: ContextCard[] = seededWords.flatMap(({ cards }) => cards);
