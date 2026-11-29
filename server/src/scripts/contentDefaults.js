// Content confirmed by LN PAK LLC (Nov 2026). Shared by the starter content (seedData.js)
// and the one-time update for the live database (migrations.js), so both stay identical.

export const CONTACT_EMAIL = 'officelnpak@gmail.com';
export const OFFICE_HOURS = 'Working hours (05:00 AM – 12:00 PM UTC)';

export const ABOUT = {
  title: 'About LN PAK LLC',
  body: [
    'LN PAK LLC is an international education and consultancy company established in 2019.',
    'The company specialises in international student recruitment, university admissions, institutional partnerships, tourism, international business facilitation and advisory services.',
    'LN PAK LLC works with universities and international partners in Russia, Uzbekistan, Kyrgyzstan and Tajikistan, with expanding business interests in other countries.',
  ].join('\n\n'),
  mission: 'To connect people, institutions and businesses with international educational, professional, tourism and commercial opportunities.',
  vision: 'To become a trusted international platform facilitating education, travel, business cooperation and cross-border opportunities.',
  values: ['Transparency', 'Professionalism', 'International collaboration', 'Customer satisfaction', 'Reliability', 'Long-term partnerships'],
};

// Replaces the former "Immigration Services" card.
export const BUSINESS_SETUP_SERVICE = {
  title: 'Business Setup & Relocation',
  slug: 'business-setup-and-relocation',
  serviceType: 'business_setup',
  icon: 'Building2',
  shortDescription: 'Support for setting up a business abroad and relocating with confidence.',
  description: 'Support for setting up a business abroad and relocating with confidence.\n\nOur team explains the options honestly, helps you prepare the required documents and connects you with our international partners. We keep you updated at every step through your client portal.',
  features: ['Business setup guidance', 'Partner and market introductions', 'Relocation planning', 'Document preparation'],
};

// Destination pages added at LN PAK's request. Visa details are templates to be completed in the admin panel.
export const NEW_COUNTRIES = [
  ['Russia', 'RU', 'Europe & Asia'],
  ['Uzbekistan', 'UZ', 'Central Asia'],
  ['Kyrgyzstan', 'KG', 'Central Asia'],
  ['Tajikistan', 'TJ', 'Central Asia'],
];

// Order of countries on the website (lower = first).
export const COUNTRY_ORDER = [
  'United Kingdom', 'United States', 'Russia', 'Uzbekistan', 'Germany', 'Kyrgyzstan', 'France', 'Italy', 'Turkey',
  'Tajikistan', 'Canada', 'Australia', 'United Arab Emirates', 'Saudi Arabia', 'Malaysia', 'China',
];
// Homepage "Visa Destination Explorer" (Canada → Russia, Australia → Uzbekistan, Germany → Kyrgyzstan).
export const HOMEPAGE_COUNTRIES = ['United Kingdom', 'United States', 'Russia', 'Uzbekistan', 'Kyrgyzstan', 'France', 'Italy', 'Turkey'];
// Footer "Popular Destinations" (Canada → Russia, Australia → Uzbekistan, France → Kyrgyzstan).
export const FOOTER_COUNTRIES = ['United Kingdom', 'United States', 'Russia', 'Uzbekistan', 'Germany', 'Kyrgyzstan'];

// Built-in lead types. `value` is the key stored on each lead and never changes; the label can be edited in Admin → Lead Types.
export const LEAD_TYPE_DEFAULTS = [
  ['study_visa', 'Study Visa'], ['visit_visa', 'Visit Visa'], ['business_visa', 'Business Visa'], ['work_permit', 'Work Permit'],
  ['business_setup', 'Business Setup & Relocation'], ['hajj_umrah', 'Hajj & Umrah'], ['religious_tour', 'Religious & Spiritual Tour'],
  ['tour_booking', 'Tour Package'], ['university_admission', 'University Admission'], ['medical_university', 'Medical University'],
  ['scholarship', 'Scholarship Assistance'], ['documentation', 'Translation & Attestation'],
  ['research_support', 'Academic Research & Professional Support'], ['general', 'General Inquiry'],
];
export const LEGACY_LEAD_TYPES = [['immigration', 'Immigration']]; // old leads only; hidden from forms

// ---- Academic Research & Professional Support: the six cards and their detail pages (English + Russian + Chinese) ----
// Staff can edit all of this in Admin → Research Support; this is only the starting text.
const FAQ_GUIDE = {
  en: [{ question: 'Will you write my work for me?', answer: 'No. We guide, coach and review. The work, and the credit for it, stays yours.' }],
  ru: [{ question: 'Вы напишете работу за меня?', answer: 'Нет. Мы направляем, консультируем и проверяем. Работа и заслуга за неё остаются за вами.' }],
  zh: [{ question: '你们会替我完成作品吗？', answer: '不会。我们提供指导、辅导和审阅，作品及其成果始终属于您本人。' }],
};

export const RESEARCH_SERVICE_DEFAULTS = [
  {
    slug: 'research-guidance', icon: 'BookOpen',
    en: {
      title: 'Research Guidance',
      shortDescription: 'Choosing a topic, shaping a research question and planning the work from proposal to submission.',
      description: 'Good research starts with a clear question. We help you choose a topic that fits your field and your deadline, turn it into a focused research question and plan each step up to submission.\n\nYou stay in charge of the research. We give structure, feedback and direction so you do not lose time.',
      features: ['Topic selection and scoping', 'Turning an idea into a clear research question', 'Choosing a suitable research method', 'A work plan with milestones', 'Feedback on your drafts and structure'],
      process: ['Free first call about your field, level and goal', 'We agree a plan and a schedule with you', 'Regular guidance sessions with written feedback', 'Final review before you submit'],
      documents: ['Your topic idea or current draft (if any)', 'University or supervisor requirements', 'Your deadlines'],
      faqs: FAQ_GUIDE.en,
    },
    ru: {
      title: 'Руководство исследованием',
      shortDescription: 'Выбор темы, формулировка исследовательского вопроса и планирование работы от заявки до сдачи.',
      description: 'Хорошее исследование начинается с чёткого вопроса. Мы помогаем выбрать тему, соответствующую вашей области и срокам, превратить её в конкретный исследовательский вопрос и спланировать каждый шаг до сдачи работы.\n\nИсследование остаётся за вами. Мы даём структуру, обратную связь и направление, чтобы вы не теряли время.',
      features: ['Выбор и уточнение темы', 'Превращение идеи в чёткий исследовательский вопрос', 'Подбор подходящего метода исследования', 'План работы с промежуточными этапами', 'Обратная связь по черновикам и структуре'],
      process: ['Бесплатный первый разговор о вашей области, уровне и цели', 'Согласуем с вами план и график', 'Регулярные консультации с письменной обратной связью', 'Финальная проверка перед сдачей'],
      documents: ['Ваша идея темы или текущий черновик (если есть)', 'Требования университета или научного руководителя', 'Ваши сроки'],
      faqs: FAQ_GUIDE.ru,
    },
    zh: {
      title: '研究指导',
      shortDescription: '协助您确定选题、提炼研究问题，并规划从开题到提交的全过程。',
      description: '好的研究始于清晰的问题。我们帮助您选择符合专业领域和时间安排的题目，将其凝练为明确的研究问题，并规划直至提交的每一步。\n\n研究由您自己完成，我们提供结构、反馈和方向，让您少走弯路。',
      features: ['选题与范围界定', '把想法转化为清晰的研究问题', '选择合适的研究方法', '带有阶段目标的工作计划', '对草稿和结构提供反馈'],
      process: ['就您的专业、层次和目标进行免费首次沟通', '与您商定计划和时间表', '定期指导并提供书面反馈', '提交前的最终审阅'],
      documents: ['您的选题想法或现有草稿（如有）', '学校或导师的要求', '您的截止日期'],
      faqs: FAQ_GUIDE.zh,
    },
  },
  {
    slug: 'literature-review-and-referencing', icon: 'FileText',
    en: {
      title: 'Literature Review & Referencing',
      shortDescription: 'Finding credible sources, organising the review and citing correctly in the style your university requires.',
      description: 'A strong literature review shows what is already known and where your work fits. We show you how to search, judge and organise sources, and how to cite them correctly.\n\nWe work in the referencing style your university or journal asks for, such as APA, Harvard, MLA or IEEE.',
      features: ['Search strategies and trustworthy databases', 'Judging the quality of sources', 'Organising the review by theme', 'APA, Harvard, MLA, IEEE and other styles', 'Checking citations and the reference list'],
      process: ['You share your topic and the required style', 'We show a search and note-taking method', 'You write; we review the structure and citations', 'Final check of the reference list'],
      documents: ['Your topic and research question', 'The required referencing style', 'Your draft review or source list (if any)'],
      faqs: FAQ_GUIDE.en,
    },
    ru: {
      title: 'Обзор литературы и оформление ссылок',
      shortDescription: 'Поиск надёжных источников, структура обзора и правильное цитирование в стиле, который требует ваш университет.',
      description: 'Сильный обзор литературы показывает, что уже известно и где место вашей работы. Мы учим искать, оценивать и систематизировать источники и правильно на них ссылаться.\n\nРаботаем в стиле оформления, который требует ваш университет или журнал: APA, Harvard, MLA, IEEE и другие.',
      features: ['Стратегии поиска и надёжные базы данных', 'Оценка качества источников', 'Структурирование обзора по темам', 'Стили APA, Harvard, MLA, IEEE и другие', 'Проверка ссылок и списка литературы'],
      process: ['Вы сообщаете тему и требуемый стиль', 'Показываем метод поиска и ведения заметок', 'Вы пишете, мы проверяем структуру и ссылки', 'Финальная проверка списка литературы'],
      documents: ['Тема и исследовательский вопрос', 'Требуемый стиль оформления ссылок', 'Черновик обзора или список источников (если есть)'],
      faqs: FAQ_GUIDE.ru,
    },
    zh: {
      title: '文献综述与引用规范',
      shortDescription: '查找可靠文献、梳理综述结构，并按学校要求的格式正确引用。',
      description: '出色的文献综述能说明已有研究现状以及您的研究的位置。我们教您如何检索、评估和整理文献，并正确引用。\n\n我们按您的学校或期刊要求的格式工作，例如 APA、Harvard、MLA 或 IEEE。',
      features: ['检索策略与可靠数据库', '评估文献质量', '按主题组织综述', 'APA、Harvard、MLA、IEEE 等格式', '核对引用和参考文献列表'],
      process: ['您提供题目和所需引用格式', '我们演示检索与笔记方法', '由您撰写，我们审阅结构和引用', '最终核对参考文献列表'],
      documents: ['您的题目和研究问题', '所需的引用格式', '综述草稿或文献清单（如有）'],
      faqs: FAQ_GUIDE.zh,
    },
  },
  {
    slug: 'research-proposals-and-study-plans', icon: 'Compass',
    en: {
      title: 'Research Proposals & Study Plans',
      shortDescription: 'Clear, well-structured proposals and statements of purpose for admissions and scholarship applications.',
      description: 'Admissions committees and scholarship panels read many applications. A clear proposal or study plan helps yours stand out.\n\nWe help you structure your ideas, explain your goals honestly and present them in the format the programme expects.',
      features: ['Research proposal structure', 'Statement of purpose and study plan', 'Aims, methods and timeline sections', 'Checking against programme requirements', 'Clear and concise language'],
      process: ['You share the programme and its requirements', 'We outline the proposal with you', 'You write; we give detailed feedback', 'Final read-through before you apply'],
      documents: ['Programme or scholarship requirements', 'Your CV and academic background', 'Your idea or first draft'],
      faqs: FAQ_GUIDE.en,
    },
    ru: {
      title: 'Исследовательские заявки и учебные планы',
      shortDescription: 'Чёткие, хорошо структурированные заявки и мотивационные письма для поступления и получения стипендий.',
      description: 'Приёмные комиссии и стипендиальные жюри читают множество заявок. Ясная заявка или учебный план помогает вашей выделиться.\n\nМы помогаем структурировать идеи, честно изложить цели и оформить их в формате, которого ждёт программа.',
      features: ['Структура исследовательской заявки', 'Мотивационное письмо и учебный план', 'Разделы целей, методов и сроков', 'Проверка на соответствие требованиям программы', 'Ясный и лаконичный язык'],
      process: ['Вы сообщаете программу и её требования', 'Вместе набрасываем структуру заявки', 'Вы пишете, мы даём подробную обратную связь', 'Финальное прочтение перед подачей'],
      documents: ['Требования программы или стипендии', 'Ваше резюме и академический опыт', 'Ваша идея или первый черновик'],
      faqs: FAQ_GUIDE.ru,
    },
    zh: {
      title: '研究计划书与学习计划',
      shortDescription: '为入学和奖学金申请撰写清晰、结构完整的研究计划书和个人陈述。',
      description: '招生委员会和奖学金评审会阅读大量申请材料。一份清晰的研究计划书或学习计划有助于您脱颖而出。\n\n我们帮助您梳理思路，如实阐述目标，并按项目要求的格式呈现。',
      features: ['研究计划书结构', '个人陈述与学习计划', '研究目标、方法和时间表部分', '对照项目要求逐项核对', '清晰简洁的语言'],
      process: ['您提供项目及其要求', '与您一起拟定计划书提纲', '由您撰写，我们提供详细反馈', '申请前的最终通读'],
      documents: ['项目或奖学金的要求', '您的简历和学术背景', '您的想法或初稿'],
      faqs: FAQ_GUIDE.zh,
    },
  },
  {
    slug: 'publication-and-journal-support', icon: 'Award',
    en: {
      title: 'Publication & Journal Support',
      shortDescription: 'Formatting, journal selection and guidance on responding to reviewers.',
      description: 'Publishing takes more than good research. We help you choose a suitable journal, prepare the manuscript in the required format and understand reviewer comments.\n\nWe do not promise acceptance. Journals and reviewers make their own decisions.',
      features: ['Choosing a suitable journal', 'Formatting to the journal template', 'Cover letter guidance', 'Understanding and answering reviewer comments', 'Avoiding predatory journals'],
      process: ['You share your manuscript and field', 'We suggest suitable journals', 'We review formatting and structure', 'Guidance through submission and revisions'],
      documents: ['Your manuscript', 'Target journal guidelines (if chosen)', 'Reviewer comments (if you already have them)'],
      faqs: [{ question: 'Can you guarantee my paper will be accepted?', answer: 'No. Acceptance is decided by the journal. We help you prepare a strong, correctly formatted submission.' }],
    },
    ru: {
      title: 'Поддержка публикаций и журналов',
      shortDescription: 'Оформление, выбор журнала и помощь в ответах рецензентам.',
      description: 'Для публикации недостаточно хорошего исследования. Мы помогаем выбрать подходящий журнал, оформить рукопись по требованиям и разобраться в замечаниях рецензентов.\n\nМы не обещаем принятие статьи: решения принимают журналы и рецензенты.',
      features: ['Выбор подходящего журнала', 'Оформление по шаблону журнала', 'Рекомендации по сопроводительному письму', 'Понимание замечаний рецензентов и ответы на них', 'Как избежать хищнических журналов'],
      process: ['Вы присылаете рукопись и сообщаете область', 'Предлагаем подходящие журналы', 'Проверяем оформление и структуру', 'Сопровождаем при подаче и доработках'],
      documents: ['Ваша рукопись', 'Требования выбранного журнала (если выбран)', 'Замечания рецензентов (если уже есть)'],
      faqs: [{ question: 'Можете ли вы гарантировать принятие моей статьи?', answer: 'Нет. Решение принимает журнал. Мы помогаем подготовить сильную и правильно оформленную заявку.' }],
    },
    zh: {
      title: '论文发表与期刊支持',
      shortDescription: '提供格式排版、期刊选择以及回复审稿意见的指导。',
      description: '发表论文不仅需要好的研究。我们帮助您选择合适的期刊，按要求格式整理稿件，并理解审稿人的意见。\n\n我们不承诺论文一定被录用，录用与否由期刊和审稿人决定。',
      features: ['选择合适的期刊', '按期刊模板排版', '投稿信指导', '理解并回复审稿意见', '识别并避开掠夺性期刊'],
      process: ['您提供稿件和研究领域', '我们推荐合适的期刊', '我们审阅格式和结构', '全程指导投稿与修改'],
      documents: ['您的稿件', '目标期刊的投稿须知（如已选定）', '审稿意见（如已收到）'],
      faqs: [{ question: '你们能保证我的论文被录用吗？', answer: '不能。录用由期刊决定。我们帮助您准备高质量且格式规范的投稿。' }],
    },
  },
  {
    slug: 'professional-documents', icon: 'Briefcase',
    en: {
      title: 'Professional Documents',
      shortDescription: 'CVs, cover letters, recommendation-letter guidance and professional profiles that present your work well.',
      description: 'Your CV and letters are often the first thing an employer or university sees. We help you present your real experience clearly and professionally.\n\nEvery document is based on your own facts and achievements.',
      features: ['CV and resume', 'Cover letters', 'Recommendation-letter guidance for your referees', 'LinkedIn and professional profiles', 'Formats for international applications'],
      process: ['You send your current CV and your goal', 'We discuss what to highlight', 'You receive feedback and a revised structure', 'A final polish before you send it'],
      documents: ['Your current CV', 'The job or programme you are applying to', 'Certificates and achievements you want included'],
      faqs: FAQ_GUIDE.en,
    },
    ru: {
      title: 'Профессиональные документы',
      shortDescription: 'Резюме, сопроводительные письма, помощь с рекомендательными письмами и профессиональные профили, которые выгодно представляют вас.',
      description: 'Резюме и письма — это часто первое, что видит работодатель или университет. Мы помогаем ясно и профессионально представить ваш реальный опыт.\n\nКаждый документ основан на ваших собственных фактах и достижениях.',
      features: ['Резюме', 'Сопроводительные письма', 'Помощь с рекомендательными письмами для ваших рекомендателей', 'Профили LinkedIn и профессиональные профили', 'Форматы для международных заявок'],
      process: ['Вы присылаете текущее резюме и цель', 'Обсуждаем, что подчеркнуть', 'Вы получаете обратную связь и новую структуру', 'Финальная доработка перед отправкой'],
      documents: ['Ваше текущее резюме', 'Вакансия или программа, на которую вы подаётесь', 'Сертификаты и достижения, которые нужно включить'],
      faqs: FAQ_GUIDE.ru,
    },
    zh: {
      title: '专业文书',
      shortDescription: '简历、求职信、推荐信指导以及能够良好展示您成果的职业档案。',
      description: '简历和信函往往是雇主或学校最先看到的材料。我们帮助您清晰、专业地展示真实的经历。\n\n每份文件都基于您本人的事实和成就。',
      features: ['个人简历（CV）', '求职信', '为推荐人提供推荐信写作指导', 'LinkedIn 与职业档案', '适用于国际申请的格式'],
      process: ['您发送现有简历和目标', '讨论需要突出的内容', '您将获得反馈和调整后的结构', '发送前的最后润色'],
      documents: ['您现有的简历', '您申请的职位或项目', '希望写入的证书和成就'],
      faqs: FAQ_GUIDE.zh,
    },
  },
  {
    slug: 'one-to-one-mentoring', icon: 'Users',
    en: {
      title: 'One-to-One Mentoring',
      shortDescription: 'Regular sessions with an experienced mentor to keep your research or career plan on track.',
      description: 'Sometimes the most useful help is a regular conversation with someone who has been through the same path. Mentoring sessions give you accountability, honest feedback and a clear next step.\n\nSessions are arranged around your schedule and time zone.',
      features: ['Regular one-to-one sessions', 'Goals and progress review', 'Honest feedback on your work', 'Advice on study, research and career choices', 'Flexible online scheduling'],
      process: ['A free introductory call', 'We agree your goals and session rhythm', 'Regular sessions with notes and action points', 'Review of progress and next steps'],
      documents: ['A short note on your goals', 'Your current plan or draft (if any)', 'Your availability and time zone'],
      faqs: [{ question: 'How often are the sessions?', answer: 'We agree this with you. Many students choose a weekly or two-weekly session, and it can change as your needs change.' }],
    },
    ru: {
      title: 'Индивидуальное наставничество',
      shortDescription: 'Регулярные встречи с опытным наставником, чтобы ваш исследовательский или карьерный план шёл по графику.',
      description: 'Иногда самая полезная помощь — регулярный разговор с тем, кто уже прошёл этот путь. Наставничество даёт самодисциплину, честную обратную связь и понятный следующий шаг.\n\nВстречи назначаются с учётом вашего графика и часового пояса.',
      features: ['Регулярные индивидуальные встречи', 'Обзор целей и прогресса', 'Честная обратная связь по вашей работе', 'Советы по учёбе, исследованиям и карьере', 'Гибкое онлайн-расписание'],
      process: ['Бесплатный вводный разговор', 'Согласуем цели и ритм встреч', 'Регулярные встречи с заметками и планом действий', 'Оценка прогресса и следующих шагов'],
      documents: ['Короткая записка о ваших целях', 'Ваш текущий план или черновик (если есть)', 'Ваше удобное время и часовой пояс'],
      faqs: [{ question: 'Как часто проходят встречи?', answer: 'Мы согласуем это с вами. Многие выбирают встречу раз в неделю или раз в две недели, и частоту можно менять.' }],
    },
    zh: {
      title: '一对一辅导',
      shortDescription: '由经验丰富的导师定期辅导，帮助您的研究或职业规划按计划推进。',
      description: '有时最有用的帮助，就是与走过同样道路的人定期交流。辅导课程能带来自律、坦诚的反馈和明确的下一步。\n\n课程时间会根据您的日程和时区安排。',
      features: ['定期一对一辅导', '目标与进展回顾', '对您的作品给予坦诚反馈', '关于学习、研究和职业选择的建议', '灵活的线上预约'],
      process: ['免费的初次沟通', '商定目标和辅导节奏', '定期辅导，附笔记和行动要点', '回顾进展并确定下一步'],
      documents: ['简要说明您的目标', '您现有的计划或草稿（如有）', '您的可用时间和时区'],
      faqs: [{ question: '多久辅导一次？', answer: '我们会与您商定。许多学生选择每周或每两周一次，也可以根据需要调整。' }],
    },
  },
];

// ---- Research page redesign (Nov 29): the six service cards now match the new page design ----
const FAQ_V2 = {
  en: [
    { question: 'Will you write my work for me?', answer: 'No. We guide, coach and review. The work, and the credit for it, stays yours.' },
    { question: 'Can you help with medical theses and dissertations?', answer: 'Yes. We support medical, MBBS and healthcare students and professionals with study design, analysis and manuscript preparation.' },
  ],
  ru: [
    { question: 'Вы напишете работу за меня?', answer: 'Нет. Мы направляем, консультируем и проверяем. Работа и заслуга за неё остаются вашими.' },
    { question: 'Помогаете ли вы с медицинскими диссертациями?', answer: 'Да. Мы поддерживаем студентов и специалистов медицины и здравоохранения: дизайн исследования, анализ данных и подготовка рукописи.' },
  ],
  zh: [
    { question: '你们会替我完成作品吗？', answer: '不会。我们提供指导、辅导和审阅，作品及其成果始终属于您本人。' },
    { question: '可以协助医学论文吗？', answer: '可以。我们为医学、MBBS 及医疗从业者提供研究设计、数据分析和稿件准备方面的支持。' },
  ],
};
const v2 = (slug, icon, en, ru, zh) => ({ slug, icon, en: { ...en, faqs: FAQ_V2.en }, ru: { ...ru, faqs: FAQ_V2.ru }, zh: { ...zh, faqs: FAQ_V2.zh } });

export const RESEARCH_SERVICE_DEFAULTS_V2 = [
  v2('research-methodology-study-design', 'Compass',
    { title: 'Research Methodology & Study Design', shortDescription: 'Research questions, study design, sampling and protocols planned properly from the start.',
      description: 'A strong study begins with the right design. We help you shape the research question, choose a suitable methodology and sample, and prepare a clear protocol or proposal.\n\nYou stay in charge of the research; we guide and review.',
      features: ['Research question and objectives', 'Study design and methodology choice', 'Sampling and sample-size planning', 'Protocol and proposal preparation', 'Ethics and approval guidance'],
      process: ['Share your idea and field', 'We review and propose a design', 'Refine the protocol together', 'Final check before submission'],
      documents: ['Your topic or draft proposal', 'Institution or supervisor requirements', 'Your deadlines'] },
    { title: 'Методология и дизайн исследования', shortDescription: 'Исследовательский вопрос, дизайн, выборка и протокол — продуманно с самого начала.',
      description: 'Сильное исследование начинается с правильного дизайна. Мы помогаем сформулировать вопрос, выбрать методологию и выборку и подготовить понятный протокол или заявку.\n\nИсследование остаётся за вами; мы консультируем и проверяем.',
      features: ['Исследовательский вопрос и цели', 'Дизайн и выбор методологии', 'Планирование выборки', 'Подготовка протокола и заявки', 'Консультации по этике и согласованиям'],
      process: ['Расскажите о вашей идее и области', 'Мы анализируем и предлагаем дизайн', 'Вместе дорабатываем протокол', 'Финальная проверка перед подачей'],
      documents: ['Тема или черновик заявки', 'Требования учреждения или руководителя', 'Ваши сроки'] },
    { title: '研究方法与研究设计', shortDescription: '从一开始就规划好研究问题、研究设计、抽样与方案。',
      description: '好的研究从合理的设计开始。我们帮助您确定研究问题、选择合适的方法和样本，并准备清晰的研究方案。\n\n研究由您主导，我们提供指导和审阅。',
      features: ['研究问题与目标', '研究设计与方法选择', '抽样与样本量规划', '研究方案与申请书准备', '伦理与审批指导'],
      process: ['分享您的想法与领域', '我们评估并提出设计建议', '共同完善研究方案', '提交前最终检查'],
      documents: ['您的题目或方案草稿', '院校或导师要求', '您的截止日期'] }),
  v2('biostatistics-data-analysis', 'Award',
    { title: 'Biostatistics & Data Analysis', shortDescription: 'Statistical planning, analysis and clear interpretation using SPSS, Stata, R and Excel.',
      description: 'We help you choose the right statistical tests, run the analysis with industry-standard software and interpret the results in plain language for your report or paper.\n\nYou learn what each result means, so you can explain and defend it.',
      features: ['Choosing suitable statistical tests', 'Data cleaning and coding', 'Analysis in SPSS, Stata, R and Excel', 'Tables, graphs and interpretation', 'Methods and results wording guidance'],
      process: ['Share your data and questions', 'We agree the analysis plan', 'Analysis and interpretation with you', 'Review of your results section'],
      documents: ['Your dataset or data-collection form', 'Research questions and hypotheses', 'Journal or university format'] },
    { title: 'Биостатистика и анализ данных', shortDescription: 'Статистическое планирование, анализ и понятная интерпретация в SPSS, Stata, R и Excel.',
      description: 'Мы помогаем выбрать подходящие статистические тесты, выполнить анализ в профессиональных программах и объяснить результаты простым языком для отчёта или статьи.\n\nВы понимаете смысл каждого результата и можете его объяснить и защитить.',
      features: ['Выбор статистических тестов', 'Очистка и кодирование данных', 'Анализ в SPSS, Stata, R и Excel', 'Таблицы, графики и интерпретация', 'Консультации по описанию методов и результатов'],
      process: ['Передайте данные и вопросы', 'Согласуем план анализа', 'Анализ и интерпретация вместе с вами', 'Проверка раздела с результатами'],
      documents: ['Набор данных или форма сбора данных', 'Вопросы и гипотезы исследования', 'Формат журнала или университета'] },
    { title: '生物统计与数据分析', shortDescription: '统计规划、分析与清晰解读，使用 SPSS、Stata、R 和 Excel。',
      description: '我们帮助您选择合适的统计方法，使用专业软件完成分析，并用通俗语言解读结果，便于写入报告或论文。\n\n您将理解每个结果的含义，能够自行解释和答辩。',
      features: ['选择合适的统计检验', '数据清理与编码', '使用 SPSS、Stata、R 和 Excel 分析', '图表与结果解读', '方法与结果撰写指导'],
      process: ['提供数据与研究问题', '确定分析方案', '与您一起分析并解读', '审阅结果部分'],
      documents: ['您的数据集或数据收集表', '研究问题与假设', '期刊或学校格式要求'] }),
  v2('thesis-dissertation-support', 'BookOpen',
    { title: 'Thesis & Dissertation Support', shortDescription: 'Structure, planning and feedback from proposal to final submission.',
      description: 'We guide you through every stage of a thesis or dissertation: structure, chapter planning, literature review, referencing and preparation for defence.\n\nWe coach and review. The writing, and the credit for it, stays yours.',
      features: ['Chapter structure and work plan', 'Literature review guidance', 'Referencing and citation style', 'Feedback on drafts', 'Defence and viva preparation'],
      process: ['Review your topic and requirements', 'Agree a chapter plan and schedule', 'Regular feedback on your drafts', 'Final formatting and review'],
      documents: ['Approved topic or proposal', 'University thesis guidelines', 'Current drafts (if any)'] },
    { title: 'Поддержка диссертаций и выпускных работ', shortDescription: 'Структура, планирование и обратная связь от заявки до финальной сдачи.',
      description: 'Мы сопровождаем вас на каждом этапе диссертации: структура, план глав, обзор литературы, оформление ссылок и подготовка к защите.\n\nМы консультируем и проверяем. Написание и заслуга остаются вашими.',
      features: ['Структура глав и план работы', 'Консультации по обзору литературы', 'Оформление ссылок и цитирования', 'Обратная связь по черновикам', 'Подготовка к защите'],
      process: ['Изучаем тему и требования', 'Согласуем план глав и график', 'Регулярная обратная связь по черновикам', 'Финальное оформление и проверка'],
      documents: ['Утверждённая тема или заявка', 'Требования университета к работе', 'Текущие черновики (если есть)'] },
    { title: '论文写作支持', shortDescription: '从开题到最终提交的结构规划与反馈。',
      description: '我们在论文写作的每个阶段为您提供指导：结构、章节规划、文献综述、引用格式及答辩准备。\n\n我们提供辅导和审阅，写作及其成果始终属于您本人。',
      features: ['章节结构与工作计划', '文献综述指导', '引用与参考文献格式', '草稿反馈', '答辩准备'],
      process: ['了解您的题目与要求', '确定章节计划与时间表', '定期反馈您的草稿', '最终排版与审阅'],
      documents: ['已批准的题目或开题报告', '学校论文规范', '现有草稿（如有）'] }),
  v2('scientific-publications-manuscript-support', 'Award',
    { title: 'Scientific Publications & Manuscript Support', shortDescription: 'Manuscript structure, journal selection, formatting and responding to reviewers.',
      description: 'We help you prepare a manuscript that fits your target journal: structure, formatting, journal selection, cover letters and responses to reviewer comments.\n\nWe do not guarantee acceptance and we do not offer authorship.',
      features: ['Manuscript structure review', 'Journal selection and formatting', 'Cover letter guidance', 'Responding to reviewer comments', 'Publication ethics guidance'],
      process: ['Review your manuscript and target journal', 'Agree the improvements needed', 'Guidance while you revise', 'Pre-submission check'],
      documents: ['Your manuscript draft', 'Target journal guidelines', 'Reviewer comments (if any)'] },
    { title: 'Научные публикации и подготовка рукописей', shortDescription: 'Структура рукописи, выбор журнала, оформление и ответы рецензентам.',
      description: 'Мы помогаем подготовить рукопись для выбранного журнала: структура, оформление, выбор журнала, сопроводительное письмо и ответы на замечания рецензентов.\n\nМы не гарантируем принятие статьи и не предлагаем соавторство.',
      features: ['Анализ структуры рукописи', 'Выбор журнала и оформление', 'Консультации по сопроводительному письму', 'Ответы на замечания рецензентов', 'Этика публикаций'],
      process: ['Изучаем рукопись и целевой журнал', 'Согласуем необходимые улучшения', 'Консультации во время доработки', 'Проверка перед подачей'],
      documents: ['Черновик рукописи', 'Требования целевого журнала', 'Замечания рецензентов (если есть)'] },
    { title: '学术发表与稿件支持', shortDescription: '稿件结构、期刊选择、格式规范及回复审稿意见。',
      description: '我们帮助您准备符合目标期刊要求的稿件：结构、格式、期刊选择、投稿信及审稿意见回复。\n\n我们不保证录用，也不提供署名作者服务。',
      features: ['稿件结构审阅', '期刊选择与格式', '投稿信指导', '回复审稿意见', '发表伦理指导'],
      process: ['审阅稿件与目标期刊', '确定需要改进之处', '修改期间提供指导', '投稿前检查'],
      documents: ['您的稿件草稿', '目标期刊投稿指南', '审稿意见（如有）'] }),
  v2('academic-editing-proofreading', 'FileText',
    { title: 'Academic Editing & Proofreading', shortDescription: 'Clarity, grammar, formatting and referencing checks for academic writing.',
      description: 'We review your own writing for clarity, grammar, flow, formatting and consistent referencing, with comments that help you improve it.\n\nThe ideas and the writing remain yours.',
      features: ['Grammar, clarity and flow review', 'Formatting to journal or university style', 'Reference list and citation checks', 'Consistency checks', 'Similarity-check guidance'],
      process: ['Send your document and requirements', 'We review and comment', 'You revise with our notes', 'Final proofreading pass'],
      documents: ['Your document', 'Style guide or template', 'Your deadline'] },
    { title: 'Академическое редактирование и корректура', shortDescription: 'Проверка ясности, грамматики, оформления и ссылок в академических текстах.',
      description: 'Мы проверяем ваш текст на ясность, грамматику, логику изложения, оформление и единообразие ссылок и даём комментарии, которые помогают его улучшить.\n\nИдеи и текст остаются вашими.',
      features: ['Проверка грамматики, ясности и логики', 'Оформление по стилю журнала или университета', 'Проверка списка литературы и цитат', 'Проверка единообразия', 'Консультации по проверке на заимствования'],
      process: ['Отправьте документ и требования', 'Мы проверяем и комментируем', 'Вы дорабатываете с учётом замечаний', 'Финальная корректура'],
      documents: ['Ваш документ', 'Руководство по стилю или шаблон', 'Ваш срок'] },
    { title: '学术编辑与校对', shortDescription: '检查学术写作的清晰度、语法、格式和引用。',
      description: '我们审阅您自己的文稿，检查表达清晰度、语法、逻辑、格式和引用一致性，并给出有助于改进的批注。\n\n观点与写作仍属于您本人。',
      features: ['语法、清晰度与行文检查', '按期刊或学校格式排版', '参考文献与引用检查', '一致性检查', '查重指导'],
      process: ['发送文稿与要求', '我们审阅并批注', '您根据意见修改', '最终校对'],
      documents: ['您的文稿', '格式指南或模板', '您的截止日期'] }),
  v2('systematic-reviews-meta-analysis', 'Users',
    { title: 'Systematic Reviews & Meta-Analysis', shortDescription: 'Search strategy, screening, data extraction and meta-analysis guidance.',
      description: 'We guide you through the full systematic review process: protocol, search strategy, screening, quality assessment, data extraction and meta-analysis, following PRISMA guidance.\n\nYou lead the review; we coach and check.',
      features: ['Review protocol and registration guidance', 'Search strategy for major databases', 'Screening and quality assessment', 'Data extraction and meta-analysis', 'PRISMA flow diagram and reporting'],
      process: ['Define the review question', 'Plan the search and screening', 'Extract data and analyse', 'Report and review the write-up'],
      documents: ['Your review question', 'Inclusion and exclusion criteria', 'Target journal or university format'] },
    { title: 'Систематические обзоры и метаанализ', shortDescription: 'Стратегия поиска, скрининг, извлечение данных и консультации по метаанализу.',
      description: 'Мы сопровождаем весь процесс систематического обзора: протокол, стратегия поиска, скрининг, оценка качества, извлечение данных и метаанализ по рекомендациям PRISMA.\n\nОбзор ведёте вы; мы консультируем и проверяем.',
      features: ['Протокол обзора и регистрация', 'Стратегия поиска в основных базах', 'Скрининг и оценка качества', 'Извлечение данных и метаанализ', 'Диаграмма PRISMA и оформление отчёта'],
      process: ['Формулируем вопрос обзора', 'Планируем поиск и скрининг', 'Извлекаем данные и анализируем', 'Оформляем и проверяем текст'],
      documents: ['Вопрос вашего обзора', 'Критерии включения и исключения', 'Формат журнала или университета'] },
    { title: '系统综述与荟萃分析', shortDescription: '检索策略、文献筛选、数据提取与荟萃分析指导。',
      description: '我们按照 PRISMA 指南，指导您完成系统综述的全过程：研究方案、检索策略、文献筛选、质量评价、数据提取和荟萃分析。\n\n综述由您主导，我们提供辅导和检查。',
      features: ['综述方案与注册指导', '主要数据库检索策略', '筛选与质量评价', '数据提取与荟萃分析', 'PRISMA 流程图与报告'],
      process: ['明确综述问题', '规划检索与筛选', '提取数据并分析', '撰写报告并审阅'],
      documents: ['您的综述问题', '纳入与排除标准', '目标期刊或学校格式'] }),
];
