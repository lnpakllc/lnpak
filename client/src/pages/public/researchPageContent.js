// Fixed text of the Research & Support page in English / Русский / 中文: [en, ru, zh].
// The six service cards come from the admin (Admin → Research Support); everything here is the page frame.
export const pick = (lang, a) => (a ? a[lang === 'ru' ? 1 : lang === 'zh' ? 2 : 0] : '');

export const COPY = {
  crumbHome: ['Home', 'Главная', '首页'],
  crumbHere: ['Academic Services', 'Академические услуги', '学术服务'],
  title1: ['Academic Research &', 'Академические исследования и', '学术研究与'],
  title2: ['Professional Support', 'профессиональная поддержка', '专业支持'],
  tagline: ['Empowering Students, Researchers and Healthcare Professionals Through Research, Analysis and Publications', 'Поддержка студентов, исследователей и медицинских специалистов: исследования, анализ данных и публикации', '通过研究、分析与发表，助力学生、研究人员和医疗从业者'],
  intro: ['Comprehensive academic and research support — from study design and statistical analysis to thesis, dissertation and high-quality journal publications. Specialized support for medical and healthcare professionals.', 'Комплексная академическая и исследовательская поддержка — от дизайна исследования и статистического анализа до диссертаций и качественных публикаций в журналах. Специализированная поддержка для медицинских специалистов.', '全面的学术与研究支持——从研究设计、统计分析到论文、学位论文及高质量期刊发表。为医学和医疗专业人士提供专项支持。'],
  ctaSubmit: ['Submit Your Research Project', 'Отправить исследовательский проект', '提交您的研究项目'],
  ctaExplore: ['Explore Our Services', 'Наши услуги', '了解我们的服务'],
  whoTitle: ['Who We Support', 'Кого мы поддерживаем', '我们的服务对象'],
  whoSub: ['Tailored academic and research support for a wide range of professionals and learners.', 'Индивидуальная академическая и исследовательская поддержка для специалистов и студентов.', '为各类专业人士和学习者提供量身定制的学术与研究支持。'],
  svcTitle: ['Our Academic Services', 'Наши академические услуги', '我们的学术服务'],
  svcSub: ['End-to-end support across the entire research and publication journey.', 'Сопровождение на всём пути — от исследования до публикации.', '覆盖研究与发表全过程的一站式支持。'],
  medTitle: ['Medical & Healthcare Research Support', 'Поддержка медицинских исследований', '医学与医疗研究支持'],
  medSub: ['Specialized research and publication support for medical and healthcare professionals.', 'Специализированная поддержка исследований и публикаций для медицинских специалистов.', '为医学和医疗专业人士提供专项研究与发表支持。'],
  toolsTitle: ['Research & Statistical Tools', 'Исследовательские и статистические инструменты', '研究与统计工具'],
  toolsSub: ['We use industry-standard software and tools to ensure accurate, reliable and high-quality results.', 'Мы используем профессиональное ПО для точных, надёжных и качественных результатов.', '我们使用行业标准软件与工具，确保结果准确、可靠、高质量。'],
  procTitle: ['Our Working Process', 'Как мы работаем', '我们的工作流程'],
  procSub: ['A clear, structured and collaborative approach from idea to completion.', 'Чёткий, структурированный и совместный подход — от идеи до результата.', '从想法到完成，清晰、有序、协作的工作方式。'],
  whyTitle: ['Why Choose LN PAK?', 'Почему LN PAK?', '为什么选择 LN PAK？'],
  whySub: ['A trusted partner for academic and research excellence.', 'Надёжный партнёр для академических и исследовательских успехов.', '值得信赖的学术与研究合作伙伴。'],
  partTitle: ['Become an Academic Partner', 'Станьте академическим партнёром', '成为学术合作伙伴'],
  partSub: ['Join our network of researchers, supervisors and subject experts and collaborate on international academic projects.', 'Присоединяйтесь к нашей сети исследователей, научных руководителей и экспертов и участвуйте в международных академических проектах.', '加入我们的研究人员、导师和领域专家网络，参与国际学术项目合作。'],
  partBtn: ['Register as an Academic Partner', 'Стать академическим партнёром', '注册成为学术合作伙伴'],
  intTitle: ['Our Commitment to Academic Integrity', 'Наша приверженность академической честности', '我们对学术诚信的承诺'],
  intSub: ['We uphold the highest standards of research ethics and academic integrity in all our services.', 'Во всех услугах мы придерживаемся высочайших стандартов этики исследований и академической честности.', '在所有服务中，我们坚持最高标准的科研伦理与学术诚信。'],
  faqTitle: ['Frequently Asked Questions', 'Часто задаваемые вопросы', '常见问题'],
  formTitle: ['Submit Your Research Project', 'Отправьте ваш исследовательский проект', '提交您的研究项目'],
  formSub: ['Tell us about your research needs and our team will get back to you with a customized plan and quotation.', 'Расскажите о ваших задачах — наша команда пришлёт индивидуальный план и стоимость.', '告诉我们您的研究需求，团队将为您提供定制方案与报价。'],
  fName: ['Full Name', 'Полное имя', '姓名'], fEmail: ['Email Address', 'Email', '电子邮箱'], fWhats: ['WhatsApp Number', 'Номер WhatsApp', 'WhatsApp 号码'],
  fLevel: ['Academic Level', 'Уровень', '学历层次'], fSelect: ['Select Level', 'Выберите уровень', '请选择'], fTopic: ['Research Area / Topic', 'Область / тема исследования', '研究领域 / 主题'],
  fTopicPh: ['e.g. Pediatrics, Public Health, etc.', 'напр. Педиатрия, общественное здравоохранение', '例如：儿科、公共卫生'],
  fSubmit: ['Submit Inquiry', 'Отправить', '提交咨询'], sending: ['Sending…', 'Отправка…', '发送中…'],
  thanks: ['Thank you! Our team will contact you within one working day.', 'Спасибо! Наша команда свяжется с вами в течение одного рабочего дня.', '谢谢！我们的团队将在一个工作日内联系您。'],
  err: ['Please fill in all required fields.', 'Заполните все обязательные поля.', '请填写所有必填项。'],
  footTitle: ['Let’s Move Your Research Forward.', 'Двигаем ваше исследование вперёд.', '让您的研究更进一步。'],
  footSub: ['Whether you are a student, researcher, doctor or institution, LN PAK provides the expertise and support you need for successful academic and research outcomes.', 'Студент, исследователь, врач или учреждение — LN PAK даёт экспертизу и поддержку для успешных академических и научных результатов.', '无论您是学生、研究人员、医生还是机构，LN PAK 都能提供取得学术与研究成果所需的专业支持。'],
  learn: ['Learn More', 'Подробнее', '了解更多'],
};

export const HERO_CHECKS = [
  ['Research Design', 'Дизайн исследования', '研究设计'], ['Statistical Analysis', 'Статистический анализ', '统计分析'], ['Thesis & Dissertation', 'Диссертации', '学位论文'],
  ['Scientific Publications', 'Научные публикации', '学术发表'], ['Medical Research', 'Медицинские исследования', '医学研究'], ['International Expertise', 'Международный опыт', '国际经验'],
];

export const LEVELS = [
  ['MBBS / Medical Student', 'Студент-медик (MBBS)', 'MBBS / 医学生'], ['Undergraduate', 'Бакалавриат', '本科'], ['MS / MPhil', 'MS / MPhil', '硕士 / MPhil'], ['PhD', 'PhD', '博士'],
  ['Medical Doctor / Resident', 'Врач / ординатор', '医生 / 住院医师'], ['Faculty Member', 'Преподаватель', '高校教师'], ['Institution / Organization', 'Учреждение / организация', '机构 / 组织'],
];

// [icon, title, description, level index to pre-select in the form]
export const WHO = [
  ['Stethoscope', ['Medical & MBBS Students', 'Студенты-медики и MBBS', '医学与 MBBS 学生'], ['Research, analysis, thesis and publications', 'Исследования, анализ, диссертации и публикации', '研究、分析、论文与发表'], 0],
  ['GraduationCap', ['University Students', 'Студенты университетов', '大学生'], ['Academic support for undergraduate and postgraduate studies', 'Академическая поддержка для бакалавров и магистров', '为本科和研究生学习提供学术支持'], 1],
  ['BookOpen', ['MS, MPhil & PhD Researchers', 'Исследователи MS, MPhil и PhD', '硕士、MPhil 与博士研究者'], ['Advanced research, statistical analysis and dissertation consultation', 'Углублённые исследования, статистика и консультации по диссертации', '高阶研究、统计分析与学位论文咨询'], 2],
  ['Users', ['Medical Doctors & Residents', 'Врачи и ординаторы', '医生与住院医师'], ['Clinical research, data analysis and manuscript preparation', 'Клинические исследования, анализ данных и подготовка рукописей', '临床研究、数据分析与稿件准备'], 4],
  ['Building2', ['University Faculty Members', 'Преподаватели университетов', '高校教师'], ['Research collaboration, manuscript editing and publication support', 'Сотрудничество в исследованиях, редактирование рукописей и поддержка публикаций', '研究合作、稿件编辑与发表支持'], 5],
  ['Landmark', ['Research Institutions & Organizations', 'Научные учреждения и организации', '研究机构与组织'], ['End-to-end research support, project collaboration and reporting', 'Полное сопровождение исследований, проектное сотрудничество и отчётность', '全流程研究支持、项目合作与报告'], 6],
];

export const MEDICAL = [
  ['Clinical Research Support', 'Поддержка клинических исследований', '临床研究支持'], ['Public Health Research', 'Исследования в общественном здравоохранении', '公共卫生研究'],
  ['Epidemiological Studies', 'Эпидемиологические исследования', '流行病学研究'], ['Medical Statistics', 'Медицинская статистика', '医学统计'],
  ['Clinical Data Analysis', 'Анализ клинических данных', '临床数据分析'], ['Nursing Research', 'Сестринские исследования', '护理研究'],
  ['Pharmaceutical Research', 'Фармацевтические исследования', '药学研究'], ['Biomedical Research', 'Биомедицинские исследования', '生物医学研究'],
  ['Medical Literature Reviews', 'Обзоры медицинской литературы', '医学文献综述'], ['Healthcare Publications', 'Публикации в здравоохранении', '医疗健康类发表'],
];

export const TOOLS = ['IBM SPSS', 'Stata', 'R Programming', 'Microsoft Excel', 'GraphPad Prism', 'EndNote', 'Mendeley', 'Zotero'];

export const PROCESS = [
  [['Project Inquiry', 'Заявка на проект', '项目咨询'], ['Share your research idea or requirements.', 'Расскажите о вашей идее или требованиях.', '分享您的研究想法或需求。'], 'FileText'],
  [['Assessment & Proposal', 'Оценка и предложение', '评估与方案'], ['We review your needs and provide a tailored project plan and quotation.', 'Мы изучаем задачу и готовим индивидуальный план и стоимость.', '我们评估您的需求，并提供定制方案与报价。'], 'Search'],
  [['Guided Execution', 'Работа над проектом', '指导实施'], ['Research, analysis and development with expert guidance at every step.', 'Исследование, анализ и разработка при поддержке экспертов на каждом шаге.', '在每一步都有专家指导下开展研究、分析与完善。'], 'Layers'],
  [['Quality Review', 'Контроль качества', '质量审核'], ['In-depth review, editing and plagiarism check for academic standards.', 'Подробная проверка, редактирование и проверка на заимствования по академическим стандартам.', '深入审阅、编辑并按学术标准进行查重。'], 'BadgeCheck'],
  [['Delivery & Support', 'Результат и поддержка', '交付与支持'], ['Final delivery with necessary revisions and ongoing support.', 'Финальная передача, необходимые правки и постоянная поддержка.', '最终交付、必要修订及持续支持。'], 'Rocket'],
];

export const WHY = [
  ['Users', ['Experienced Team', 'Опытная команда', '经验丰富的团队'], ['Researchers, statisticians and subject experts', 'Исследователи, статистики и эксперты', '研究人员、统计师与领域专家']],
  ['Layers', ['Multidisciplinary', 'Междисциплинарность', '多学科'], ['Across medical, health and social sciences', 'Медицина, здравоохранение и социальные науки', '涵盖医学、健康与社会科学']],
  ['ShieldCheck', ['Quality & Accuracy', 'Качество и точность', '质量与准确'], ['Methodological and statistical rigor', 'Методологическая и статистическая строгость', '方法学与统计严谨']],
  ['Lock', ['Confidentiality', 'Конфиденциальность', '保密'], ['Your data and research remain secure', 'Ваши данные и исследования защищены', '您的数据与研究安全保密']],
  ['Clock', ['Timely Delivery', 'Своевременность', '按时交付'], ['Clear timelines and regular updates', 'Чёткие сроки и регулярные обновления', '清晰的时间表与定期更新']],
  ['Headphones', ['Personalized Support', 'Индивидуальная поддержка', '个性化支持'], ['Solutions tailored to your specific goals', 'Решения под ваши цели', '根据您的目标量身定制']],
];

export const PARTNER_POINTS = [
  ['Collaborate on research and publication projects', 'Сотрудничество в исследованиях и публикациях', '合作开展研究与发表项目'],
  ['Work with students, doctors and institutions', 'Работа со студентами, врачами и учреждениями', '与学生、医生和机构合作'],
  ['Access multidisciplinary research opportunities', 'Доступ к междисциплинарным исследовательским возможностям', '获得多学科研究机会'],
  ['Build your academic and professional profile', 'Развивайте академический и профессиональный профиль', '提升您的学术与职业形象'],
];

export const INTEGRITY = [
  ['Original and plagiarism-free work', 'Оригинальные работы без заимствований', '原创、无抄袭'],
  ['No data fabrication or falsification', 'Никакой фабрикации или фальсификации данных', '不伪造、不篡改数据'],
  ['Proper citation and referencing', 'Правильное цитирование и оформление ссылок', '规范引用与参考文献'],
  ['Confidential handling of all information', 'Конфиденциальная работа со всей информацией', '所有信息严格保密'],
  ['Compliance with international academic and journal ethics', 'Соблюдение международных академических и журнальных этических норм', '遵守国际学术与期刊伦理'],
];
