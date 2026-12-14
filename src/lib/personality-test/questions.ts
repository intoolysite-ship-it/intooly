export type PersonalityDimension =
  | 'openness'
  | 'conscientiousness'
  | 'extraversion'
  | 'agreeableness'
  | 'emotionalStability';

export interface PersonalityQuestion {
  id: number;
  dimension: PersonalityDimension;
  text: string;
  reverse: boolean;
}

export const DIMENSIONS = [
  {
    id: 'openness',
    name: 'الانفتاح على التجارب',
    description: 'مدى فضولك واستعدادك لاستكشاف الأفكار والتجارب الجديدة.',
  },
  {
    id: 'conscientiousness',
    name: 'الضمير والانضباط',
    description: 'مدى تنظيمك والتزامك وتحملك للمسؤولية.',
  },
  {
    id: 'extraversion',
    name: 'الانبساطية',
    description: 'مدى ارتياحك للتفاعل الاجتماعي والتعبير عن نفسك.',
  },
  {
    id: 'agreeableness',
    name: 'التوافق والتعاون',
    description: 'مدى اهتمامك بالآخرين وتعاونك وتفهمك لوجهات نظرهم.',
  },
  {
    id: 'emotionalStability',
    name: 'الاستقرار الانفعالي',
    description: 'مدى قدرتك على التعامل مع الضغوط والمواقف المزعجة بهدوء.',
  },
] as const;

export const ANSWER_OPTIONS = [
  { value: 1, label: 'لا تنطبق علي إطلاقًا' },
  { value: 2, label: 'لا تنطبق علي غالبًا' },
  { value: 3, label: 'أحيانًا' },
  { value: 4, label: 'تنطبق علي غالبًا' },
  { value: 5, label: 'تنطبق علي تمامًا' },
] as const;

export const QUESTIONS: PersonalityQuestion[] = [
  // الانفتاح على التجارب
  { id: 1, dimension: 'openness', text: 'أحب تجربة أشياء جديدة حتى لو لم أكن أعرف ما الذي ينتظرني.', reverse: false },
  { id: 2, dimension: 'openness', text: 'أستمتع بالتعرف على أفكار وثقافات مختلفة عن ثقافتي.', reverse: false },
  { id: 3, dimension: 'openness', text: 'أميل إلى اختيار الطرق المألوفة بدل تجربة أساليب جديدة.', reverse: true },
  { id: 4, dimension: 'openness', text: 'أستخدم خيالي كثيرًا عند التفكير في الاحتمالات والأفكار.', reverse: false },
  { id: 5, dimension: 'openness', text: 'أشعر بالفضول تجاه الموضوعات التي لا أعرف عنها الكثير.', reverse: false },
  { id: 6, dimension: 'openness', text: 'أفضل أن تسير حياتي بالطريقة نفسها دون تغييرات كثيرة.', reverse: true },

  // الضمير والانضباط
  { id: 7, dimension: 'conscientiousness', text: 'أضع خططًا واضحة قبل البدء في تنفيذ المهام المهمة.', reverse: false },
  { id: 8, dimension: 'conscientiousness', text: 'أحرص على إنهاء ما أبدأه حتى عندما يصبح صعبًا.', reverse: false },
  { id: 9, dimension: 'conscientiousness', text: 'كثيرًا ما أؤجل المهام رغم معرفتي بأهميتها.', reverse: true },
  { id: 10, dimension: 'conscientiousness', text: 'ألتزم بالمواعيد والوعود التي أقطعها للآخرين.', reverse: false },
  { id: 11, dimension: 'conscientiousness', text: 'أرتب أولوياتي حتى لا أضيع وقتي في أمور أقل أهمية.', reverse: false },
  { id: 12, dimension: 'conscientiousness', text: 'أجد صعوبة في الاستمرار على خطة لفترة طويلة.', reverse: true },

  // الانبساطية
  { id: 13, dimension: 'extraversion', text: 'أستمتع بالتعرف على أشخاص جدد والتحدث معهم.', reverse: false },
  { id: 14, dimension: 'extraversion', text: 'أشعر بالحيوية عندما أشارك في الأنشطة الجماعية.', reverse: false },
  { id: 15, dimension: 'extraversion', text: 'أفضل قضاء معظم وقتي بمفردي بدل الاختلاط بالآخرين.', reverse: true },
  { id: 16, dimension: 'extraversion', text: 'لا أتردد في التعبير عن رأيي أمام مجموعة من الأشخاص.', reverse: false },
  { id: 17, dimension: 'extraversion', text: 'أبادر عادةً ببدء المحادثات في التجمعات.', reverse: false },
  { id: 18, dimension: 'extraversion', text: 'أحتاج إلى وقت طويل حتى أشعر بالراحة في المناسبات الاجتماعية.', reverse: true },

  // التوافق والتعاون
  { id: 19, dimension: 'agreeableness', text: 'أحاول فهم مشاعر الآخرين قبل الحكم على تصرفاتهم.', reverse: false },
  { id: 20, dimension: 'agreeableness', text: 'أستمتع بمساعدة الآخرين عندما يحتاجون إلى الدعم.', reverse: false },
  { id: 21, dimension: 'agreeableness', text: 'أجد صعوبة في تقبّل وجهات النظر التي تختلف مع رأيي.', reverse: true },
  { id: 22, dimension: 'agreeableness', text: 'أحرص على حل الخلافات بطريقة هادئة ومحترمة.', reverse: false },
  { id: 23, dimension: 'agreeableness', text: 'أضع نفسي أحيانًا مكان الآخرين لفهم ما يمرون به.', reverse: false },
  { id: 24, dimension: 'agreeableness', text: 'أميل إلى الشك في نوايا الآخرين حتى دون وجود سبب واضح.', reverse: true },

  // الاستقرار الانفعالي
  { id: 25, dimension: 'emotionalStability', text: 'أستطيع الحفاظ على هدوئي عندما تواجهني مشكلة مفاجئة.', reverse: false },
  { id: 26, dimension: 'emotionalStability', text: 'أتعافى عادةً من المواقف المزعجة دون أن تسيطر علي لفترة طويلة.', reverse: false },
  { id: 27, dimension: 'emotionalStability', text: 'أشعر بالقلق بسهولة حتى تجاه الأمور البسيطة.', reverse: true },
  { id: 28, dimension: 'emotionalStability', text: 'أتمكن من التفكير بوضوح عندما أكون تحت الضغط.', reverse: false },
  { id: 29, dimension: 'emotionalStability', text: 'تؤثر الانتقادات في مزاجي لفترة طويلة.', reverse: true },
  { id: 30, dimension: 'emotionalStability', text: 'أستطيع التعامل مع التغييرات غير المتوقعة دون توتر شديد.', reverse: false },
];