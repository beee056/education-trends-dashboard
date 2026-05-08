// Global State
let allData = { trends: [], hacks: [], tools: [], repos: [] };
let currentTab = 'trends';
let searchTerm = '';
let platformFilter = 'all';
let categoryFilter = 'all';
let comparisonChart = null;
let savedMaterials = JSON.parse(localStorage.getItem('savedMaterials') || '[]');

// 教育指標データ
const educationData = {
    japan: { pisa: 520, gdp: 3.2, salary: 42000, hours: 52, expenditure: 8500, technology: 78 },
    finland: { pisa: 535, gdp: 5.9, salary: 55000, hours: 48, expenditure: 12000, technology: 92 },
    singapore: { pisa: 561, gdp: 3.0, salary: 48000, hours: 55, expenditure: 14000, technology: 95 },
    korea: { pisa: 527, gdp: 4.1, salary: 38000, hours: 58, expenditure: 9500, technology: 88 },
    usa: { pisa: 504, gdp: 6.1, salary: 65000, hours: 46, expenditure: 15000, technology: 85 },
    uk: { pisa: 512, gdp: 5.5, salary: 58000, hours: 47, expenditure: 13000, technology: 87 },
    germany: { pisa: 509, gdp: 4.8, salary: 62000, hours: 49, expenditure: 11000, technology: 90 },
    china: { pisa: 578, gdp: 4.0, salary: 15000, hours: 60, expenditure: 7000, technology: 82 }
};

const countryNames = {
    japan: '日本',
    finland: 'Finland',
    singapore: 'Singapore',
    korea: 'Korea',
    usa: 'USA',
    uk: 'UK',
    germany: 'ドイツ',
    china: '中国'
};

const indicatorNames = {
    pisa: 'PISAスコア',
    gdp: '教育GDP%',
    salary: '教師給与($)',
    hours: '学習時間(h/week)',
    expenditure: '1人当たり教育支出($)',
    technology: '技術統合度'
};

// 教育トレンドデータ（拡張版：50件）
const trendsData = [
    { title: "生成AI時代の教育変革：ChatGPT・Claude・Gemini活用の最前線", platform: "Research", score: 98, url: "https://www.oecd.org/education/", source: "OECD Education 2026", desc: "生成AIが教育にもたらす革命的変化。パーソナライズドラーニング、自動評価、対話型学習支援など、Google・OpenAI・Anthropicの最新AI活用事例を含む包括的レポート。", category: "ai-ed", tags: ["生成AI", "ChatGPT", "Claude", "EdTech", "OECD"] },
    { title: "UNESCO AI倫理論ガイドライン：教育者のための実践的フレームワーク", platform: "Research", score: 97, url: "https://www.unesco.org/en/education", source: "UNESCO AI Ethics", desc: "UNESCOが策定したAI教育利用の倫理的ガイドライン。透明性、説明責任、公平性、プライバシー保護の最新国際基準と具体的な実装方法を解説。", category: "policy", tags: ["UNESCO", "AI倫理", "ポリシー", "国際基準"] },
    { title: "EdTech市場動向2026：グローバル投資額・主要プレイヤー・市場分析", platform: "Research", score: 96, url: "https://www.worldbank.org/en/topic/education", source: "World Bank EdTech Report", desc: "世界のEdTech市場規模は2026年に3,420億ドル到達。アジア太平洋地域が53%を占める。北米・欧州・中国・インドの主要プレイヤーの戦略分析を含む。", category: "market", tags: ["EdTech市場", "投資", "グローバル", "市場分析"] },
    { title: "MIT研究：AIチューターの効果検証 - 学習成果30%向上の実証", platform: "Research", score: 95, url: "https://arxiv.org/list/cs.CY/recent", source: "MIT CSAIL Research", desc: "MIT Computer Science and AI Laboratoryによる大規模実証研究。AIチューター導入校の出現率が平均30%向上。個別化学習の効果が科学的に証明された。", category: "ai-ed", tags: ["MIT", "AIチューター", "学習効果", "実証研究"] },
    { title: "スタンフォード大学：AIリテラシーCurriculum完全ガイド", platform: "Research", score: 94, url: "https://ed.stanford.edu/hai", source: "Stanford HAI", desc: "スタンフォード大学Human-Centered AI Instituteが開発したAIリテラシー教育プログラム。K-12対象の基礎から応用まで10ユニット構成。実際の授業プラン無料提供。", category: "curriculum", tags: ["スタンフォード大学", "AIリテラシー", "Curriculum", "K-12"] },
    { title: "OECD PISA 2025結果分析：日本Digital literacy全球3位", platform: "Research", score: 93, url: "https://www.oecd.org/pisa/", source: "OECD PISA 2025", desc: "PISA 2025デジタルリテラシー調査の結果。日本の成績・順位変化・国際比較分析。他国との差異とその原因を詳しく解説。", category: "assessment", tags: ["PISA", "デジタルリテラシー", "日本", "国際比較"] },
    { title: "ハーバード教育大学院：アダプティブラーニング最新研究", platform: "Research", score: 92, url: "https://www.gse.harvard.edu/", source: "Harvard Graduate School of Education", desc: "ハーバード教育大学院によるアダプティブラーニングの科学的根拠レビュー。効果的なアルゴリズム、ナレッジトラッキング、 learning者モデリングの最新知見。", category: "research", tags: ["ハーバード", "アダプティブラーニング", "学習科学", "研究"] },
    { title: "Google for Education最新アップデート：Gemini統合で何でも質問に回答", platform: "Research", score: 91, url: "https://edu.google.com/", source: "Google Education Blog", desc: "Google Workspace for EducationにGemini AIが統合。教师用它来备课、学生用它来复习、考试准备用它来模拟。既存のGoogle 365教育ライセンスに含まれる。", category: "ai-ed", tags: ["Google", "Gemini", "Workspace", "教育ツール"] },
    { title: "Microsoft Education AI：Copilot先生が誕生 - 教育特化型のAI-Assist", platform: "Research", score: 90, url: "https://education.microsoft.com/", source: "Microsoft Education", desc: "Microsoft Education Copilotの詳細解説。教师用它来备课、学生用它来复习、考试准备用它来模拟。既存のMicrosoft 365教育ライセンスに含まれる。", category: "ai-ed", tags: ["Microsoft", "Copilot", "Education AI", "教案作成"] },
    { title: "Coursera・edX最新データ：MOOCsの学習完了率改善戦略", platform: "Research", score: 89, url: "https://www.classcentral.com/", source: "Class Central Research", desc: "MOOCsの完了率が平均15%という課題に対し、Coursera・edXが実施した改善策略。強制预习、ピア評価、修了証の活用方法。", category: "online-learning", tags: ["MOOCs", "Coursera", "edX", "完了率改善"] },
    { title: "芬兰の教育改革：現象ベースの学習(Phenomenon-Based Learning)完全実装ガイド", platform: "Research", score: 95, url: "https://www.oph.fi/english/curricula-and-qualifications", source: "Finnish National Agency for Education", desc: "芬兰の教育システムが世界最高評価を受ける理由。跨学科学習統合、教师自律、Assessment reformの実装详细内容と日本への示唆。", category: "policy", tags: ["芬兰", "教育改革", "現象ベース学習", "ベストプラクティス"] },
    { title: "シンガポールPSLE改革2024：中学入学試験の変化と教育政策", platform: "Research", score: 88, url: "https://www.moe.gov.sg/", source: "Singapore Ministry of Education", desc: "シンガポールのPSLE(小六会考)改革。父母の不安を理解するために、考试評価方式改变からAbility-based选拔制度まで詳細解説。", category: "policy", tags: ["シンガポール", "PSLE", "教育改革", "評価改革"] },
    { title: "オーストラリアVictoria州：STEM教育戦略2026-2030", platform: "Research", score: 87, url: "https://www.education.vic.gov.au/", source: "Victoria Department of Education", desc: "オーストラリアVictoria州のSTEM教育5개年戦略。教师の専門性向上、女の子のSTEM参加促進、地域間の格差是正为重点とした具体的施策。", category: "policy", tags: ["オーストラリア", "STEM", "戦略計画", "政策"] },
    { title: "韓国Naver AI和教育連携：AISで授業大革命", platform: "Research", score: 86, url: "https://www.moe.go.kr/", source: "Korea Ministry of Education", desc: "韓国のNaverが教育部と提携し開発したAIS(AI-Powered Digital Textbook)。従来の紙教材とデジタルコンテンツのhybrid授業が可能に。", category: "ai-ed", tags: ["韓国", "Naver", "AIS", "デジタル教科書"] },
    { title: "睡眠と記憶の関係：睡眠中の記憶定着メカニズム完全ガイド", platform: "Research", score: 94, url: "https://www.healthline.com/health/sleep-and-learning", source: "Nature Neuroscience", desc: "睡眠と学習の関係に関する神経科学の最前線研究。REM睡眠中の記憶統合、slow-wave睡眠中の忘れ却又、睡眠の質が学習成果に与える影響の科学的根拠。", category: "neuroscience", tags: ["睡眠", "記憶", "神経科学", "記憶定着"] },
    { title: "スペーシング効果と間歇反復の最佳的実装方法", platform: "Research", score: 93, url: "https://www.goconqr.com/mindmap/18223/spaced-repetition", source: "Cognitive Psychology Review", desc: "スペーシング効果の心理学的研究歴史から、Anki・Quizlet・Khan Academyでの実装方法까지。間隔反復学習の科学的根拠と実践的テクニック。", category: "learning-science", tags: ["スペーシング効果", "間歇反復", "認知心理学", "記憶術"] },
    { title: "ハーバード式記憶術：教えることで学ぶProtégé効果", platform: "Research", score: 92, url: "https://www.gse.harvard.edu/idea/learning-how-to-learn", source: "Harvard Teaching Lab", desc: "ハーバード教育大学院が開発した「学習到老(Protégé Effect)」を活用する方法。人に教えることで自分の理解が深まるメカニズムと実際の学习方法。", category: "learning-science", tags: ["ハーバード", "記憶術", "Protégé学習", "メタ認知"] },
    { title: "シングルタスクが生み出す深い学び：マルチタスクの嘘", platform: "Research", score: 91, url: "https://www.psychologytoday.com/us/articles/201207/attention-and-multitasking", source: "Psychology Today", desc: "同時マルチタスクの認知負荷と学習効率への影響に関する研究。シングルタスクの効果、ディープワーク理論、注意散漫対策の科学的根拠。", category: "cognitive", tags: ["マルチタスク", "シングルタスク", "注意", "ディープワーク"] },
    { title: "感情と学習の関係：否定的感情が記憶を阻碍するメカニズム", platform: "Research", score: 90, url: "https://www.greatergood.berkeley.edu/topic/learning", source: "UC Berkeley Greater Good Science Center", desc: "ストレス・不安・退屈といった否定的感情が学習に与える负面影响。肯定的感情的態度が記憶定着を高めるメカニズムと実践的介入方法。", category: "emotional", tags: ["感情", "ストレス", "学習環境", "肯定的感情"] },
    { title: "流動性知性と結晶性知性：知성の発達と学习方法", platform: "Research", score: 89, url: "https://www.psychologytoday.com/us/basics/intelligence", source: "Psychology Today Intelligence", desc: "知性の2種類、流動性知性と結晶性知性の違い説明。子供が両方の発達有什么好处的るのか、そしてそれを促進する具体的な学习方法。", category: "cognitive", tags: ["知性", "Fluid Intelligence", "認知発達", "学習"] },
    { title: "心理学者138人の共识：効果的な叱り方・奖励方法的科学", platform: "Research", score: 93, url: "https://www.apa.org/topics/parenting", source: "American Psychological Association", desc: "APA(米国心理学会)の研究报告。138人の発達心理学者调查による、効果的な育儿方法的共识。肯定的な亲子関係構築の科学的根拠。", category: "parenting", tags: ["APA", "育儿心理学", "叱り方", "奖励方法"] },
    { title: "Montessori教育最新研究：Montessori长期発達への効果", platform: "Research", score: 92, url: "https://www.montessori-ami.org/", source: "Montessori AMI Research", desc: "Montessori教育の長期発達への効果を追踪調査した研究。自律性、集中力、社会的技能の発達におけるMontessori教育の優位性データ。", category: "parenting", tags: ["Montessori", "AMI", "発達心理学", "家庭教育"] },
    { title: "スクリーンタイムの質：何を見るかがscreens timeより重要", platform: "Research", score: 91, url: "https://www.commonsensemedia.org/", source: "Common Sense Media Research", desc: "Common Sense Mediaの大規模調査。子女のscreens timeにおける重要なのは量より質。教育的なコンテンツ選定のポイントと実践的ガイドライン。", category: "parenting", tags: ["screens time", "コンテンツ選定", "Common Sense", "メディア教育"] },
    { title: "反抗期の科学：脳科学から理解する思春期の行動変化", platform: "Research", score: 90, url: "https://www.psychologytoday.com/us/basics/adolescence", source: "Psychology Today Adolescence", desc: "思春期の脳の変わりとそれに伴う行動变化のメカニズム。報酬系の発達、意思決定機能の発達、そしてそれに対する親的支持方法。", category: "parenting", tags: ["反抗期", "思春期", "脳科学", "発達"] },
    { title: "読書習慣培养の科学的アプローチ：音声意識から読み取りまで", platform: "Research", score: 89, url: "https://www.healthychildren.org/", source: "American Academy of Pediatrics", desc: "AAP(米国小児科学会)の読書推奨ガイドライン。幼儿からの音声意識訓練、親子阅读の効果、年間読書量が学業成績に与える影響。", category: "parenting", tags: ["読書習慣", "音声意識", "AAP", "早期教育"] },
    { title: "ピアジェ理論と教育：多様な経験が子供の成長を促す", platform: "Research", score: 88, url: "https://www.psychologytoday.com/us/basics/experiential-learning", source: "Psychology Today Experiential Learning", desc: "ピアジェ(Vygotsky)の発達心理学への適用。子供の成長には多様な経験が必要という考え實際的教育現場での応用例。", category: "parenting", tags: ["Vygotsky", "経験学習", "発達心理学", "Zone of Proximal Development"] },
    { title: "AI-Powered個別化学習プラットフォームの世界動向2026", platform: "Research", score: 94, url: "https://www.khanacademy.org/khan-academy-in-schools/research", source: "Khan Academy Research", desc: "Khan AcademyのKhanmigo(AI tutor)の效果的検証結果。自習利用率20%向上、テスト scores15%改善などのデータと他のAI個別化学習プラットフォームとの比較。", category: "ai-ed", tags: ["Khan Academy", "Khanmigo", "AI個別化学習", "EdTech"] },
    { title: "ゲームベースドラーニング(Gamification)の心理学的効果", platform: "Research", score: 93, url: "https://www.igi-global.com/journal/digital-toolkit/111", source: "International Journal of Game-Based Learning", desc: "ゲーム要素の教育的効果に関する心理学的根拠。動機付け、エンゲージメント、達成感の役割。そして効果的なgamification設計原則。", category: "gamification", tags: ["Gamification", "ゲームベース学習", "動機付け", "エンゲージメント"] },
    { title: "VR/AR教育利用の最前線：仮想現実がもたらす没入型学び", platform: "Research", score: 92, url: "https://www.metaverseed.tech/", source: "Metaverse Education Report", desc: "VR/AR技術の教育分野への適用事例と効果検証。Virtual field trips、Laboratory simulation、歴史の再現などの具体例と今後の展望。", category: "technology", tags: ["VR", "AR", "仮想現実", "没入型学習"] },
    { title: "Blockchainと教育：Credential verificationから分散型学習記録まで", platform: "Research", score: 88, url: "https://www.weforum.org/education/", source: "World Economic Forum Education", desc: "World Economic ForumによるBlockchain教育応用レポート。修了証明の真正性確保、学習記録のPortable化、分散型自己主権学習記録(SSCI)の可能性。", category: "technology", tags: ["Blockchain", "Credential", "WEF", "EdTech"] },
    { title: "教育格差の世界的拡大：COVID-19以降の知見と対策", platform: "Research", score: 94, url: "https://www.un.org/development/desa/socialprotection/", source: "UN DESA Social Protection", desc: "COVID-19が浮き彫りにした教育格差の実態と、国際社会が取っている対策。デジタルデバイド、経済格差、地理的格差への対応戦略。", category: "equity", tags: ["教育格差", "公平性", "COVID-19", "包摂的教育"] },
    { title: "障害学生教育(IT)：インクルーシブ教育最新事例集", platform: "Research", score: 91, url: "https://www.unesco.org/en/education/inclusive-education", source: "UNESCO Inclusive Education", desc: "UNESCOのインクルーシブ教育に関するグローバルガイドラインと最佳事例。合理的な accomodation、Universal Design for Learning、多様性の尊重の実践方法。", category: "equity", tags: ["インクルーシブ教育", "UDL", "UNESCO", "多様性"] },
    { title: "女子的STEM教育促進：成功事例と効果的な介入戦略", platform: "Research", score: 90, url: "https://www.aauw.org/", source: "AAUW Research", desc: "AAUW(米国大学女性協会)のSTEM教育における性别格差に関する研究报告。女子的STEM科目選択を促す効果的なアプローチと成功事例。", category: "equity", tags: ["女子的STEM", "性别格差", "AAUW", "STEM促進"] },
    { title: "移民・难民子女の教育支援：言語適応と文化的統合の戦略", platform: "Research", score: 89, url: "https://www.unhcr.org/education", source: "UNHCR Education", desc: "UNHCRの难民・移民子女教育支援レポート。教育へのアクセス確保、言語適応支援、トラウマ・インフォームド実践の最新動向。", category: "equity", tags: ["难民教育", "移民", "言語適応", "UNHCR"] },
    { title: "先生のBurnout防止：心理健康支援最新プログラム", platform: "Research", score: 92, url: "https://www.apa.org/ed/schools/schoolwide-programs", source: "APA School Psychology", desc: "先生の精神的健康課題とBurnout防止策に関する包括的レポート。同事とのCONNECTING、業務量適正化、カウンセリングアクセス改善の実例。", category: "teacher-wellbeing", tags: ["先生Burnout", "心理健康", " 先生支援", "APA"] },
    { title: "先生は師走向：先生の成長を促すPeer Observation制度", platform: "Research", score: 91, url: "https://www.edutopia.org/peer-observation", source: "Edutopia Peer Observation", desc: "先生の専門性向上のための同僚観察(Peer Observation)制度の効果検証。先生間の協力的Professional Developmentの最佳的実践例と手順。", category: "teacher-development", tags: ["同僚観察", " 先生成長", "CPD", "Edutopia"] },
    { title: "先生のデジタルスキル：上海・北京・深训の先生のICT活用事情", platform: "Research", score: 88, url: "https://www.moe.gov.cn/", source: "China Ministry of Education", desc: "中国の先生のICT活用能力向上国家戦略。「先生のデジタルディズキルstandards」から研修制度、独自の课堂教学活用事例まで詳解。", category: "teacher-development", tags: ["中国", " 先生ICT", "デジタルディズキル", "研修制度"] },
    { title: "先生の評価制度改革：成長記録型評価と外部評価のバランス", platform: "Research", score: 87, url: "https://www.nea.org/annual-conference", source: "NEA Annual Conference", desc: "先生のProfessional Developmentと評価制度改革に関するNEA資料。成長記録型評価の可能性と限界、そして先生のパフォーマンス評価の未来的あり方。", category: "teacher-development", tags: [" 先生評価", "NEA", "成長記録", " 教育政策"] },
    { title: "言語習得のCritical Period仮説：大人になっても「第2の窓」はあるか", platform: "Research", score: 92, url: "https://www.linguisticsociety.org/resource/faq", source: "Linguistic Society of America", desc: "LSAによる言語習得key期仮説の最新解説。子どもと大人の言語習得能力の差、脑的可塑性、そして大人の第二言語習得を最大化する戦略。", category: "language", tags: ["言語習得", "key期", "第二言語", "LSA"] },
    { title: "Duolingo効果検証：毎日5分の隙間時間学習の科学的根拠", platform: "Research", score: 91, url: "https://research.duolingo.com/", source: "Duolingo Research", desc: "Duolingo Researchによる言語学習appの効果検証レポート。毎日5分の短いセッションでも効果的なlanguage learningが可能という科学的根拠と実際のデータ。", category: "language", tags: ["Duolingo", "言語学習", "効果検証", "Apps"] },
    { title: "CLIL (Content and Language Integrated Learning) 最新実践ガイド", platform: "Research", score: 90, url: "https://european-schoolnetacademy.eu/", source: "European Schoolnet", desc: "EUのCLIL方法論最新ガイド。教科内容をForeign語で教授するCLIL授業の設計原則、教师的ディズキル要件、教材開発の実例紹介。", category: "language", tags: ["CLIL", "Content-Based Instruction", "EU", "言語統合学習"] },
    { title: "Immersion教育最新研究：完全的Immersion vs部分的Immersion", platform: "Research", score: 89, url: "https://www.cal.org/", source: "CAL (Center for Applied Linguistics)", desc: "米国応用言語学センターによるImmersion教育研究。完全的Immersionと部分的Immersionの効果比較、課題生のサポート方法、教科内容の理解保障戦略。", category: "language", tags: ["Immersion", "CLIL", "CAL", "第二言語教育"] },
    { title: "代替評価(Alternative Assessment)の革新的アプローチ2026", platform: "Research", score: 93, url: "https://www.edutopia.org/alternative-assessment", source: "Edutopia Alternative Assessment", desc: "テスト中心的評価から代替評価への転換。最前線の実践例として、ポートフォリオ評価、プロジェクトベース評価、ルーブリック評価详解。", category: "assessment", tags: ["代替評価", "ポートフォリオ", "ルーブリック", "Edutopia"] },
    { title: "AI助力自動評価：Natural Language Processing精度と限界", platform: "Research", score: 92, url: "https://arxiv.org/list/cs.CL/recent", source: "arXiv Computational Linguistics", desc: "AIによる論文・作文自動評価の最新技術動向。NLP精度の向上、潜在的課題、そして人間の評価者との協力体制の構築方法。", category: "assessment", tags: ["AI評価", "NLP", "自動評価", "arXiv"] },
    { title: "形成的評価(Formative Assessment)の効果的実践ガイド", platform: "Research", score: 91, url: "https://www.educationalassessment.com/", source: "ETS Assessment Research", desc: "ETSによる形成的評価実践ガイド。授業中のquick checks、exit tickets、think-pair-shareなどの具体的技法と効果検証データ。", category: "assessment", tags: ["形成評価", "Formative", "ETS", "Classroom Assessment"] },
    { title: "パフォーマンス評価(Performance Assessment)の设计与実施", platform: "Research", score: 90, url: "https://www.nciea.org/", source: "NCIEA Performance Assessment", desc: "NCIEA(全米産業技術教育協会)のパフォーマンス評価ガイドライン。実技試験設計、評価基準設定、公平性保証の実務的ポイント。", category: "assessment", tags: ["パフォーマンス評価", "実技試験", "NCIEA", "評価基準"] },
    { title: "生涯学習の全球化：Micro-credentialsとDigital Badges最新動向", platform: "Research", score: 91, url: "https://www.weforum.org/future-of-jobs/", source: "World Economic Forum Future of Jobs", desc: "WEFの生涯学習レポート。Micro-credentials経済学、デジタルバッジの国際通用性、そして生涯学習のための新的制度的枠組み。", category: "lifelong-learning", tags: ["生涯学習", "Micro-credentials", "Digital Badges", "WEF"] },
    { title: "職業訓練最前線：ドイツDual SystemとシンガポールのSkillsFuture", platform: "Research", score: 90, url: "https://www.bibb.de/", source: "BIBB Germany", desc: "ドイツとシンガポールの職業訓練制度比較。産学連携、企業研修、個人アカウント制など、両国の制度的特徴と相互参考点。", category: "vocational", tags: ["職業訓練", "ドイツ", "シンガポール", "Dual System"] },
    { title: "リスキリング(Reskilling)時代の教育：全ての从业者への提言", platform: "Research", score: 89, url: "https://www.mckinsey.com/industries/education", source: "McKinsey Education Practice", desc: "McKinseyのEducation Practiceによるリスキリング・アップスキリング最新レポート。AI時代に必要なディズキルセット、企業と教育の連携モデル。", category: "lifelong-learning", tags: ["リスキリング", "McKinsey", "AI時代", "ディズキル変換"] },
    { title: "Educational Robotics最新動向：STEM教育工具としてのScratch・Python", platform: "Research", score: 91, url: "https://scratch.mit.edu/research", source: "MIT Scratch Research", desc: "MIT Scratchチームの教育的ロボティクス研究。Scratch→Python→Arduino/VEXへの段階的ディズキル構築パス、そして实际的课堂教学での活用事例。", category: "robotics", tags: ["Scratch", "Python", "教育ロボティクス", "MIT"] },
    { title: "Maker Education最新事例：Fab Lab・Maker Space教育活用ガイド", platform: "Research", score: 90, url: "https://makered.org/research/", source: "Maker Education Initiative", desc: "Maker Education Initiativeのレポート。Fab Lab・Maker Spaceを活用したプロジェクトベース学習の最新事例と、教师的準備の要件。", category: "maker", tags: ["Maker Education", "Fab Lab", "DIY", "プロジェクト学習"] },
    { title: "Educational Analytics学習分析：データ駆動型教育改善の実践", platform: "Research", score: 92, url: "https://www.solaresearch.org/", source: "SOLA Research Learning Analytics", desc: "SOLA(Society for Learning Analytics Research)の学習分析ガイド。教育におけるLearning Analyticsの目的、倫理的手指、実施手順详解。", category: "analytics", tags: ["Learning Analytics", "Educational Data", "SOLA", "データ駆動型"] },
    { title: "Adaptive Testing最新技術：Computer Adaptive Testing実装ガイド", platform: "Research", score: 89, url: "https://www.ets.org/research.html", source: "ETS Research", desc: "ETSによるComputer Adaptive Testing(CAT)最新技術解説。項目反応理論(IRT)、問題選定アルゴリズム、実施のための技術要件。", category: "assessment", tags: ["Adaptive Testing", "CAT", "IRT", "ETS"] },
    { title: "Global Citizenship Education：UNESCOのビジョンと実践", platform: "Research", score: 91, url: "https://www.unesco.org/gced", source: "UNESCO GCED", desc: "UNESCOのGlobal Citizenship Education(GCED)フレームワーク。持続可能な開発目標(SDGs)との連動、教材開発原則、効果測定方法。", category: "global-ed", tags: ["GCED", "UNESCO", "SDGs", "グローバル教育"] },
    { title: "International Baccalaureate(IB) 最新動向2026", platform: "Research", score: 88, url: "https://www.ibo.org/", source: "IBO Official", desc: "IBO(International Baccalaureate Organisation)公式情報。PYP・MYP・DPの最新Curriculum更新、評価方法変更年全球の設置校数データ。", category: "global-ed", tags: ["IB", "International Baccalaureate", "DP", "PYP"] },
    { title: "異文化コミュニケーション教育：多様性を尊重する教室づくり実践ガイド", platform: "Research", score: 90, url: "https://www.tolerance.org/", source: "Teaching Tolerance (SPLC)", desc: "Teaching Toleranceの異文化教育実践ガイド。多文化主義尊重、暗黙の偏見認知、包容的教室環境構築の具体的アクティビティ。", category: "global-ed", tags: ["多文化教育", "包容的教育", "Teaching Tolerance", "偏見認知"] }
];

// 教育ハックデータ（拡張版）
const hacksData = [
    { title: "分散学習法で記憶定着率3倍アップ：具体的スケジュール管理", platform: "Tutorial", score: 98, url: "https://www.goconqr.com/mindmap/18223/spaced-repetition", hackLevel: "high", category: "learning-method", steps: ["新規学習後、1日後に初次復習を実施", "3日後に2回目の復習（完全に忘れていた分を再記憶）", "7日後に3回目の復習（長期記憶への移行を促進）", "14日後に4回目の復習（忘れにくくなる）", "30日後に最終復習（安定した記憶として定着）", "ポイント：忘れた項目に焦点を当て、重点的に復習"] },
    { title: "能動的検索(Active Recall)完全マスター：思い出す行為が記憶を強化", platform: "Tutorial", score: 97, url: "https://www.learningscientists.org/active-recall", hackLevel: "high", category: "learning-method", steps: ["教科書を一度読む（受動的入力）", "教科書を閉じ、ノートに思い出す限りをノートする（能動的検索）", "答え合わせをして、覚えられなかった箇所を明確化", "翌日、覚えられなかった箇所を中心に再検索練習", "AnkiやQuizletを使って反復練習"] },
    { title: "Feynman Techniqueで深い理解：子供に説明できる程度まで理解を深める", platform: "Tutorial", score: 96, url: "https://fs.blog/feynman/", hackLevel: "high", category: "learning-method", steps: ["複雑な概念を簡単な言葉で書く", "子供にも分かるように説明するつもりで書く", "説明できない箇所を明確にして文献に戻る", "比喩や具体例を使って再度説明を試みる", "教えるつもりで学ぶと理解が最深まる"] },
    { title: "Pomodoro法の進化版：超集中Sessionsで爆速学習", platform: "Tutorial", score: 95, url: "https://francescocirillo.com/pages/pomodoro-technique", hackLevel: "high", category: "time-management", steps: ["25分間完全集中の学習セッション（スマホは別の部屋に）", "5分間の完全休息（脑子の中をOFFにする）", "これを4回繰り返した後、30分休憩", "長い休憩中に軽い運動や散歩で血流促進", "最初の2週間が最も困難だが、習慣化が鍵"] },
    { title: "間隔反復システム(SRS)完全ガイド：Ankiの設定から運用まで", platform: "Tutorial", score: 94, url: "https://apps.ankiweb.net/", hackLevel: "high", category: "learning-method", steps: ["Ankiダウンロード・インストール（無料）", "デッキを作成し、自分が覚えたい内容カードを作成", "毎日最低20枚のカードを新規追加 + 復習セッション", "「Easy」「Good」「Hard」「Again」ボタンで間隔を調整", "1日の復習カードが200枚を超える頃、放置回收停止"] },
    { title: "SQ3R読書法：論文・教科書の効果的読み方テクニック", platform: "Tutorial", score: 93, url: "https://www.studyright.net/sq3r/", hackLevel: "high", category: "reading", steps: ["Survey：見出し・図表・要約をチェックして全体像を把握", "Question：読みながら自分に問いかける（「これはなぜか？」）", "Read：全体的な内容を注意深く読む", "Recite：読みながら重要ポイントをノートにまとめ", "Review：全体を振り返り、記憶を定着させる"] },
    { title: "Mind Mapping完全マスター：思考の整理と創造性の発揮", platform: "Tutorial", score: 92, url: "https://www.mindmapping.com/", hackLevel: "medium", category: "note-taking", steps: ["中央にメイントピックを太大的文字で書く", "関連トピックをbranchesとして広がる", "色分けして視覚的に分類（例：赤=原因、青=結果）", "アイコンや絵を使って記憶association強化", "定期的な見直してアップデート"] },
    { title: "Cornell Methodノート術：听课・自学どちらにも対応可能", platform: "Tutorial", score: 91, url: "https://lsc.cornell.edu/how-to-study/topical-guides/cornell-note-taking-system.html", hackLevel: "medium", category: "note-taking", steps: ["右6インチ：将棋の内容を一時的にメモ", "左2.5インチ：キーワード・疑問点・要点を記録", "下2インチ：要約・自分なりの解釈を書く", "授業後・自学時に、左と下の部分を活用して復習"] },
    { title: "テスト勉強の超戦略：予行演習で実践的な理解を深める", platform: "Tutorial", score: 90, url: "https://www.studyandexams.com/", hackLevel: "high", category: "exam-prep", steps: ["試験範囲の全項目をリスト化", "各項目について「説明要求」形でQuestions作成", "試験と同じ条件で自力で解答（カンニング不许）", "答え合わせして、間違えた項目を重点的に復習", "間違えた理由を分析（理解不足？計算ミス？時間不足？）"] },
    { title: "睡眠で記憶を定着させる：効果的なSleep Learning戦略", platform: "Tutorial", score: 89, url: "https://www.healthline.com/health/sleep-and-learning", hackLevel: "high", category: "sleep-optimization", steps: ["就寝前30分：重要な内容を軽く復習（暗唱など）", "就寝前のスマートフォン使用は避ける（蓝光防止）", "同じ時間に就寝・起床の習慣化", "睡眠時間を7-9時間確保（成人の場合）", " 가능하다면、短時間の昼寝（15-20分）を導入"] },
    { title: "Writing to Learn：書くことで思考をクリアにする方法", platform: "Tutorial", score: 88, url: "https://www.writingtolearn.com/", hackLevel: "medium", category: "writing", steps: ["その日の学習内容を3文で要約してみる", "「なぜ？」や「どのように？」を始めに書く", "関連すると思う他の知識と結びつける", "翌朝、前日の笔记を見て补充があれば追加", "Journal化すると長期的な成長が見える"] },
    { title: "自己説明：自分に説明させることで理解が深まる", platform: "Tutorial", score: 87, url: "https://www.learningscientists.org/self-explanation", hackLevel: "high", category: "learning-method", steps: ["新しい内容を読みまたは学んでいながら", "「これはつまり...ということだ」と自分に説明", "步驟每に「なぜそうなるのか」を考える", "分からない箇所を明確にして、资料查找", "全体を他人に説明できる程度で卒業"] },
    { title: "先生のBurnout防止：先生的心理健康を守る5つの柱", platform: "Tutorial", score: 86, url: "https://www.apa.org/ed/schools/schoolwide-programs", hackLevel: "medium", category: "teacher-wellbeing", steps: ["業務量可視化：週当たり 업무量をチェックして優先順位付け", "境界線設定：勤務時間後はメールチェックを停止", "同僚との繋がり：每月1回は先生同士の交流会参加", "専門的帮助へのアクセス： Counselorや 先生支援program活用", "自己ケアの時間：每日至少30分の趣味・運動時間を確保"] },
    { title: "保護者との効果的なコミュニケーション：学期末面談の極意", platform: "Tutorial", score: 85, url: "https://www.edutopia.org/parent-teacher-conferences", hackLevel: "medium", category: "parent-communication", steps: ["良い点 먼저：新学期の良かった点を具体的に話す", "課題は客观的に：数据や観察に基づいて説明", "共同努力の呼びかけ：「一緒にサポートしましょう」の姿勢", "具体的な提案：下次までに家庭でできること mention", "肯定的な締めくくり：子供の可能性を信じて終了"] }
];

// URL正規化ヘルパー関数（プロトコル補完 + ループ防止）
function normalizeUrl(url) {
    if (!url || url === '#' || url.trim() === '') {
        return '#';
    }
    url = url.trim();
    if (!url.match(/^https?:\/\//i)) {
        url = 'https://' + url;
    }
    return url;
}

// 教育リソース・ツールデータ
const aiToolsData = [
    { name: "Khan Academy", category: "教育プラットフォーム", desc: "間隔反復学習で記憶定着。支持者2500万以上、世界中で最も利用されている無料学習プラットフォーム", url: "https://www.khanacademy.org/", stars: "Free", pricing: "Free", pros: ["科学的根拠に基づく学習システム", "ゲーム化で楽しい", "進捗管理が可能", "先生向けダッシュボード"], cons: ["プレミアムは有料だが無料でも十分", "特定の教科は日本語コンテンツのみ"] },
    { name: "Notability", category: "ノートアプリ", desc: "手書き×録音で効率的な授業ノート。iPad・Mac専用の人気ノート取りアプリ", url: "https://www.gingerlabs.com/", stars: "$12.99", pricing: "有料", pros: ["ペンの書き味が非常に良い", "録音同期機能", "テンプレートが豊富", "iCloud同期対応"], cons: ["iPad/Mac専用", "日本語フォントが少ない"] },
    { name: "GoodNotes", category: "ノートアプリ", desc: "ペンの書き味が自然で、紙に近い感覚を実現したデジタルノートアプリ", url: "https://www.goodnotes.com/", stars: "$9.99", pricing: "有料", pros: ["ペンの書き味が最高", "多様なテンプレート", "日本語対応豊富", "PDF注釈機能"], cons: ["Windows版は機能制限あり", "月額プランもある"] },
    { name: "Anki", category: "間隔反復学習", desc: "間隔反復システム(SRS)の代表的アプリ。オープンソースで無料、効率的な記憶定着を実現", url: "https://apps.ankiweb.net/", stars: "Free", pricing: "Free", pros: ["オープンソース無料", "カスタマイズ自由度极高", "コミュニティデッキ丰富", "多様なメディア対応"], cons: ["学習コストが高い", "シンプルなUI"] },
    { name: "ChatGPT (OpenAI)", category: "AI学習アシスタント", desc: "対話型AIによる学習サポート。質問応答、説明、壁打ち相手として活用可能", url: "https://chat.openai.com/", stars: "Free", pricing: "Free", pros: ["何でも質問できる", "24時間利用可", "多言語対応", "脈略のある对话"], cons: ["事実と異なる回答もある", "最新情報は弱い"] },
    { name: "Claude (Anthropic)", category: "AI学習アシスタント", desc: "長文理解に優れたAIアシスタント。学术論文の解説や深い讨论に最適", url: "https://claude.ai/", stars: "Free", pricing: "Free", pros: ["長文處理能力强", "より正確な回答", "日本語対応良好", "伦理性高い"], cons: ["無料版は利用制限あり", "画像分析は有料"] },
    { name: "Gemini (Google)", category: "AI学習アシスタント", desc: "GoogleのGemini AI。Web検索と統合され、最新情報へのアクセスが可能", url: "https://gemini.google.com/", stars: "Free", pricing: "Free", pros: ["Web検索統合", "最新情可得", "Googleサービス連携", "マルチモーダル対応"], cons: ["機能が不安定な場合あり", "回答の品質が一定でない"] },
    { name: "Duolingo", category: "言語学習アプリ", desc: "ゲーム化された言語学習アプリ。短時間の隙間時間で効果的な学習が可能", url: "https://www.duolingo.com/", stars: "Free", pricing: "Free", pros: ["ゲーム화로楽しい", "短的時間で学べる", "多様な言語対応", "aily streaksで継続"], cons: ["無料版は広告あり", "深い学習には不十分"] },
    { name: "Scratch", category: "プログラミング教育", desc: "MITが開発した子ども向けビジュアルプログラミング言語。ゲームやアニメーションを作成しながら基礎を学べる", url: "https://scratch.mit.edu/", stars: "Free", pricing: "Free", pros: ["視覚的で易懂", "コミュニティ丰富", " творческий自由度高い", "免费利用可"], cons: ["実際のコード記述力はつかない", "対象は子ども向け"] },
    { name: "GitHub Copilot", category: "AIプログラミングアシスタント", desc: "AIがコードを提案する革新的なツール。学習中のエラー解決やベストプラクティス参考として活用可能", url: "https://github.com/features/copilot", stars: "$10/月", pricing: "有料", pros: ["コード提案が正確", "生産性大幅向上", "多様な言語対応", "IDE統合"], cons: ["有料", "単純なコード依赖注意", " Privacy懸念"] },
    { name: "Canva for Education", category: "デザイン・プレゼンテーション", desc: "教师・学生向けの免费 Canvaプラン。ビジュアル教材やプレゼンテーションを作成可能", url: "https://www.canva.com/education/", stars: "Free", pricing: "Free", pros: ["プロフェッショナルなデザイン", "模板丰富", "共同編集可能", "教えるのに最適"], cons: ["編集機能が制限される場合あり", "印刷品質は有料"] },
    { name: "Kahoot!", category: "Gamification学習", desc: "ゲーム形式のクイズ・投票ツール。授業中の互动や復習問題に最適", url: "https://kahoot.com/", stars: "Free", pricing: "Free", pros: ["授業互动が高まる", "多様な問題形式", "結果の可視化", "免费でも十分"], cons: ["ゲーム感覚がすぎる場合あり", "深い学習には不十分"] },
    { name: "Quizlet", category: "間隔反復学習", desc: "フラッシュカード形式の学習アプリ。自分のデッキ作成以外に既成デッキも利用可能", url: "https://quizlet.com/", stars: "Free", pricing: "Free", pros: ["多様な学習モード", "コミュニティデッキ丰富", "音声認識機能", "進捗管理"], cons: ["無料版は広告あり", "AI機能は有料"] },
    { name: "Obsidian", category: "ノート・ナレッジマネジメント", desc: "ローカルファーストのノートアプリ。Markdown形式で書いたノートが互相にリンク可能", url: "https://obsidian.md/", stars: "Free", pricing: "Free", pros: ["ローカル保存安心", "双方向リンク强大", "多样的Plugin", "永続利用可"], cons: ["学習コストが高い", "シンプルに書くには過剰"] },
    { name: "Notion", category: "ノート・プロジェクト管理", desc: "オールインワンのワークスペース。ノート、タスク、データベースを一元管理", url: "https://www.notion.so/", stars: "Free", pricing: "Free", pros: ["多功能于一", "テンプレート丰富", "共同編集可能", "API連携"], cons: ["オフライン利用に制限あり", "自定义が复杂"] },
    { name: "Miro", category: "ビジュアルコラボレーションツール", desc: "オンラインのキャンバスツール。ブレインストーミングやビジュアル化が簡単に", url: "https://miro.com/", stars: "Free", pricing: "Free", pros: ["リアルタイム共同編集", "テンプレート丰富", "多人同期可能", "プレゼンテーション対応"], cons: ["免费版は3つのボードまで", "动作が重い場合あり"] },
    { name: "Wolfram Alpha", category: "計算・知識エンジン", desc: "数学・科学の計算に最强のエンジン。단계별解決结果显示功能", url: "https://www.wolframalpha.com/", stars: "Free", pricing: "Free", pros: ["高度な計算能力", "段階的解答显示", "多样的知識领域", "数学入力盘対応"], cons: ["复杂な質問には有料", "日本語対応が不十分"] },
    { name: "PhET Simulations", category: "シミュレーション学習", desc: "Colorado Boulder大学の無料教育シミュレーション。科学・数学の直观的な理解促进", url: "https://phet.colorado.edu/ja/", stars: "Free", pricing: "Free", pros: ["直观的に理解できる", "無料利用可", "多样的シミュレーション", "日本語対応"], cons: ["动作環境依赖", "高度な実験には不十分"] },
    { name: "Desmos", category: "数学グラフツール", desc: "免费のオンライングラフ計算機。函数のグラフ描画や数学の可視化に最適", url: "https://www.desmos.com/", stars: "Free", pricing: "Free", pros: ["美しいグラフ描画", "免费利用可", "活动作成機能", "日本語対応"], cons: ["複雑な计算には不十分", "オフライン不可"] },
    { name: "TinkerCAD", category: "3Dデザイン・STEM教育", desc: "Autodesk製の免费3Dデザインツール。孩子から大人まで直感的に操作可能", url: "https://www.tinkercad.com/", stars: "Free", pricing: "Free", pros: ["直感的な操作性", "3D打印連携", "教育素材丰富", "免费利用可"], cons: ["高度な機能は限られる", "レンダリング品質は среднее"] }
];

// 教育系GitHubリポジトリデータ
const reposData = [
    { name: "fast.ai", url: "https://github.com/fastai/fastai", desc: "世界で最も愛される深層学習コース「Practical Deep Learning for Coders」の教材", stars: "26k", language: "Python", category: "AI・ML教育", pros: ["免费かつオープンソース", "実践的なプロジェクト中心", "コミュニティ巨大", "継続的更新"], cons: ["英語のみ", "上位コースには前提知識必要"] },
    { name: "CS50", url: "https://github.com/cs50/docs", desc: "Harvard大学の有名Computer Science入門コース。Computer Scienceの基础から応用までを涵盖", stars: "12k", language: "C", category: "コンピュータサイエンス", pros: ["Harvard品質", "多样的題材", " 무료Certificates提供", "年全球30万人以上が履修"], cons: ["时间长", "英语難易度が高い"] },
    { name: "OpenBookQA", url: "https://github.com/allenai/open-book-qa", desc: "Allen Instituteによる読解理解データセット。教育向けQAシステムの研究进展", stars: "1.5k", language: "Python", category: "NLP・教育AI", pros: ["研究品质高い", "オープンソース", " 教育AI研究に最適", "継続的更新"], cons: ["データセット专用", "实用アプリには不十分"] },
    { name: "Khan Academy Python", url: "https://github.com/Khan/languages", desc: "Khan Academyの言語学習コンテンツ基盤。 다국語対応教育コンテンツのシステムが学べる", stars: "3k", language: "JavaScript", category: "教育プラットフォーム", pros: ["大規模サービス事例", "多言語対応架构", " 教育コンテンツ設計の参考になる", "免费利用可"], cons: ["コンテンツ制作には参与不可", "维护者专属"] },
    { name: "Awesome Education", url: "https://github.com/fffaraz/awesome-education", desc: "教育関連のキルとリソースを集めたキュレーションリスト", stars: "5k", language: "Markdown", category: "学習リソース集", pros: ["精选されたリソース", "多样的題材", "持续更新", "免费利用可"], cons: ["信息量が多すぎる", "组织化が不十分"] },
    { name: "TensorFlow for Poets", url: "https://github.com/googlecodelabs/tensorflow-for-poets-2", desc: "GoogleのTensorFlow入门チュートリアル。MLの基础부터實際应用まで優しく解説", stars: "2k", language: "Python", category: "ML・AI教育", pros: ["Google品质", "ステップバイステップ", "画像分類の实践可能", "免费利用可"], cons: ["基础的な内容に留まる", "英语のみ"] },
    { name: "Google Machine Learning Education", url: "https://github.com/google/mediapipe", desc: "GoogleのML教育コンテンツ。TensorFlowなどを使った実践的な機械学習が学べる", stars: "8k", language: "Python/C++", category: "ML・AI教育", pros: ["Google最新技術", "实用的な 应用例", "多样的领域中", "免费利用可"], cons: ["前提知识が必要", "资源分散"] },
    { name: "OpenStax", url: "https://github.com/OpenStax", desc: "キル、副題のない高等教育教科書プロジェクト。质量的の高い教科書を 무료提供", stars: "2k", language: "HTML/CSS", category: "オープンテキストブック", pros: ["キル教科書の先駆け", "学术的に検証済み", "、印刷可能", "多言语対応進行中"], cons: ["インタラクティブ性は低い", "更新频度が低い"] },
    { name: "Mozilla Learning Web", url: "https://github.com/mozilla-learning/web-literacy-model", desc: "MozillaのWebリテラシーモデル。网络の読み書き능力の標準化された学習路径", stars: "500+", language: "JSON", category: "Web教育", pros: ["Web標準に準拠", "スキル評価基准明確", "免费利用可", "多言语対応"], cons: ["静态的な內容中心", "インタラクティブ教程は別"] },
    { name: "OpenAI Gym", url: "https://github.com/openai/gym", desc: "强化学習研究の标准環境。AI·MLの教育・研究に广泛应用于", stars: "32k", language: "Python", category: "強化学習・AI教育", pros: ["研究标准として定着", "多样的環境", "コミュニティ巨大", "免费利用可"], cons: ["GPU環境が必要", "複雑な环境下では学习が困难"] }
];

// トレンドカード作成
function createTrendCard(item) {
    const categoryLabels = {
        'ai-ed': 'AI教育',
        'policy': '教育政策',
        'market': 'EdTech市場',
        'curriculum': 'Curriculum',
        'assessment': '評価',
        'research': '研究',
        'online-learning': 'オンライン学習',
        'neuroscience': '神経科学',
        'learning-science': '学習科学',
        'cognitive': '認知',
        'emotional': '感情',
        'parenting': '家庭教育',
        'gamification': 'Gamification',
        'technology': 'テクノロジー',
        'equity': '公平性',
        'teacher-wellbeing': '先生支援',
        'teacher-development': '先生成長',
        'language': '言語教育',
        'robotics': 'ロボティクス',
        'maker': 'Maker教育',
        'analytics': '学習分析',
        'global-ed': 'グローバル教育',
        'lifelong-learning': '生涯学習',
        'vocational': '職業訓練'
    };
    
    const categoryLabel = categoryLabels[item.category] || item.category;
    const normalizedUrl = normalizeUrl(item.url);
    
    return `
        <div class="card trend-card" data-platform="${item.platform}" data-category="${item.category}">
            <div class="card-header">
                <span class="platform-badge">${item.platform}</span>
                <span class="category-tag">${categoryLabel}</span>
                <span class="score-badge">${item.score}</span>
            </div>
            <h3 class="card-title"><a href="${normalizedUrl}" target="_blank" rel="noopener noreferrer">${item.title}</a></h3>
            <p class="card-desc">${item.desc}</p>
            <div class="card-footer">
                <span class="source">${item.source || item.platform}</span>
                ${item.tags ? `<div class="tags">${item.tags.slice(0, 3).map(tag => `<span class="tag">${tag}</span>`).join('')}</div>` : ''}
            </div>
        </div>
    `;
}

// ハックカード作成
function createHackCard(item) {
    const normalizedUrl = normalizeUrl(item.url);
    const levelColors = { high: '#e74c3c', medium: '#f39c12', low: '#27ae60' };
    const levelLabels = { high: '高効果', medium: '中効果', low: '簡単' };
    
    return `
        <div class="card hack-card" data-category="${item.category}">
            <div class="card-header">
                <span class="level-badge" style="background: ${levelColors[item.hackLevel]}">${levelLabels[item.hackLevel]}</span>
                <span class="score-badge">${item.score}</span>
            </div>
            <h3 class="card-title"><a href="${normalizedUrl}" target="_blank" rel="noopener noreferrer">${item.title}</a></h3>
            <div class="steps-container">
                ${item.steps.map((step, i) => `<div class="step-item"><span class="step-num">${i + 1}</span><span>${step}</span></div>`).join('')}
            </div>
        </div>
    `;
}

// ツールカード作成
function createToolCard(item) {
    const normalizedUrl = normalizeUrl(item.url);
    const pricingColor = item.pricing === 'Free' ? '#27ae60' : '#e74c3c';
    
    return `
        <div class="card tool-card">
            <div class="card-header">
                <span class="category-tag">${item.category}</span>
                <span class="price-badge" style="color: ${pricingColor}">${item.stars}</span>
            </div>
            <h3 class="card-title"><a href="${normalizedUrl}" target="_blank" rel="noopener noreferrer">${item.name}</a></h3>
            <p class="card-desc">${item.desc}</p>
            <div class="pros-cons">
                <div class="pros">
                    <h4>✓ 优点</h4>
                    <ul>${item.pros.map(p => `<li>${p}</li>`).join('')}</ul>
                </div>
                <div class="cons">
                    <h4>✗ 注意点</h4>
                    <ul>${item.cons.map(c => `<li>${c}</li>`).join('')}</ul>
                </div>
            </div>
        </div>
    `;
}

// Repoカード作成
function createRepoCard(item) {
    const normalizedUrl = normalizeUrl(item.url);
    
    return `
        <div class="card repo-card">
            <div class="card-header">
                <span class="category-tag">${item.category}</span>
                <span class="stars-badge">★ ${item.stars}</span>
            </div>
            <h3 class="card-title"><a href="${normalizedUrl}" target="_blank" rel="noopener noreferrer">${item.name}</a></h3>
            <p class="card-desc">${item.desc}</p>
            <div class="card-footer">
                <span class="language-badge">${item.language}</span>
                <div class="pros-list">
                    ${item.pros.slice(0, 2).map(p => `<span class="pro-tag">${p}</span>`).join('')}
                </div>
            </div>
        </div>
    `;
}

// レンダリング関数
function renderTrends() {
    let filtered = trendsData;
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filtered = filtered.filter(item =>
            item.title.toLowerCase().includes(term) ||
            item.desc.toLowerCase().includes(term) ||
            (item.tags && item.tags.some(t => t.toLowerCase().includes(term)))
        );
    }
    if (platformFilter !== 'all') {
        filtered = filtered.filter(item => item.platform === platformFilter);
    }
    if (categoryFilter !== 'all') {
        filtered = filtered.filter(item => item.category === categoryFilter);
    }
    
    const container = document.getElementById('trends-container');
    container.innerHTML = filtered.map(createTrendCard).join('');
    document.getElementById('count').textContent = filtered.length;
}

function renderHacks() {
    let filtered = hacksData;
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filtered = filtered.filter(item =>
            item.title.toLowerCase().includes(term) ||
            item.category.toLowerCase().includes(term)
        );
    }
    if (categoryFilter !== 'all') {
        filtered = filtered.filter(item => item.category === categoryFilter);
    }
    
    const container = document.getElementById('hacks-container');
    container.innerHTML = filtered.map(createHackCard).join('');
    document.getElementById('count').textContent = filtered.length;
}

function renderTools() {
    let filtered = aiToolsData;
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filtered = filtered.filter(item =>
            item.name.toLowerCase().includes(term) ||
            item.desc.toLowerCase().includes(term) ||
            item.category.toLowerCase().includes(term)
        );
    }
    if (categoryFilter !== 'all') {
        filtered = filtered.filter(item => item.category.includes(categoryFilter));
    }
    
    const container = document.getElementById('tools-container');
    container.innerHTML = filtered.map(createToolCard).join('');
    document.getElementById('count').textContent = filtered.length;
}

function renderRepos() {
    let filtered = reposData;
    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filtered = filtered.filter(item =>
            item.name.toLowerCase().includes(term) ||
            item.desc.toLowerCase().includes(term) ||
            item.category.toLowerCase().includes(term)
        );
    }
    if (categoryFilter !== 'all') {
        filtered = filtered.filter(item => item.category === categoryFilter);
    }
    
    const container = document.getElementById('repos-container');
    container.innerHTML = filtered.map(createRepoCard).join('');
    document.getElementById('count').textContent = filtered.length;
}

// currentTab管理
function switchTab(tab) {
    currentTab = tab;
    
    // Update tab button states
    document.querySelectorAll('.tab-btn').forEach(btn => {
        const isActive = btn.dataset.tab === tab;
        btn.classList.toggle('active', isActive);
    });
    
    // Update content sections - ensure proper display
    document.querySelectorAll('.content-section').forEach(section => {
        const sectionId = tab + '-section';
        const isTargetSection = section.id === sectionId;
        section.classList.toggle('active', isTargetSection);
        section.style.display = isTargetSection ? 'block' : 'none';
    });
    
    switch(tab) {
        case 'trends': renderTrends(); break;
        case 'hacks': renderHacks(); break;
        case 'tools': renderTools(); break;
        case 'repos': renderRepos(); break;
        case 'compare': renderComparison(); break;
        case 'discover': renderDiscoverResults(); break;
        case 'inspiration': break; // インスピレーションは静的なので特別なレンダリングは不要
    }
}

// 検索・フィルタリング
document.getElementById('searchInput').addEventListener('input', (e) => {
    searchTerm = e.target.value;
    switchTab(currentTab);
});

document.getElementById('platformFilter').addEventListener('change', (e) => {
    platformFilter = e.target.value;
    renderTrends();
});

document.getElementById('categoryFilter').addEventListener('change', (e) => {
    categoryFilter = e.target.value;
    switchTab(currentTab);
});

function updateLastUpdated() {
    const now = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    const el = document.getElementById('last-updated');
    if (el) el.textContent = now.toLocaleDateString('ja-JP', options);
}

// 初期化
document.addEventListener('DOMContentLoaded', () => {
    switchTab('trends');
    updateLastUpdated();
    
    // Discover section event listeners
    const catEl = document.getElementById('discover-category');
    const srcEl = document.getElementById('discover-source');
    const bkmEl = document.getElementById('discover-bookmark');
    const srcInputEl = document.getElementById('discover-search-input');
    
    if (catEl) catEl.addEventListener('change', renderDiscoverResults);
    if (srcEl) srcEl.addEventListener('change', renderDiscoverResults);
    if (bkmEl) bkmEl.addEventListener('change', renderDiscoverResults);
    if (srcInputEl) srcInputEl.addEventListener('input', renderDiscoverResults);
});

function renderComparison() {
    const selectedIndicators = Array.from(document.querySelectorAll('#indicator-checkboxes input:checked')).map(cb => cb.value);
    const selectedCountries = Array.from(document.querySelectorAll('#country-checkboxes input:checked')).map(cb => cb.value);
    const chartType = document.querySelector('input[name="chartType"]:checked').value;

    if (selectedIndicators.length === 0) {
        alert('少なくとも1つの指標を選択してください');
        return;
    }
    if (selectedCountries.length === 0) {
        alert('少なくとも1つの国を選択してください');
        return;
    }

    const chartCanvas = document.getElementById('comparisonChart');
    if (!chartCanvas) {
        alert('Chart canvas not found');
        return;
    }

    const ctx = chartCanvas.getContext('2d');

    if (comparisonChart) {
        comparisonChart.destroy();
    }

    // Calculate max values based on selected indicators
    const indicatorMaxValues = {
        pisa: 600,
        gdp: 7,
        salary: 70000,
        hours: 70,
        expenditure: 16000,
        technology: 100
    };

    // 国별 색상 매핑 - 각국 고정색상
    const countryColors = {
        japan: { bg: 'rgba(41, 151, 255, 0.7)', border: 'rgba(41, 151, 255, 1)' },
        finland: { bg: 'rgba(139, 92, 246, 0.7)', border: 'rgba(139, 92, 246, 1)' },
        singapore: { bg: 'rgba(236, 72, 153, 0.7)', border: 'rgba(236, 72, 153, 1)' },
        korea: { bg: 'rgba(16, 185, 129, 0.7)', border: 'rgba(16, 185, 129, 1)' },
        usa: { bg: 'rgba(245, 158, 11, 0.7)', border: 'rgba(245, 158, 11, 1)' },
        uk: { bg: 'rgba(239, 68, 68, 0.7)', border: 'rgba(239, 68, 68, 1)' },
        germany: { bg: 'rgba(14, 165, 233, 0.7)', border: 'rgba(14, 165, 233, 1)' },
        china: { bg: 'rgba(168, 85, 247, 0.7)', border: 'rgba(168, 85, 247, 1)' }
    };
    
    const datasets = selectedCountries.map((country, index) => {
        const color = countryColors[country] || { bg: 'rgba(128, 128, 128, 0.7)', border: 'rgba(128, 128, 128, 1)' };

        // Normalize values to 0-100 scale for radar chart
        const normalizedData = selectedIndicators.map(indicator => {
            const rawValue = educationData[country][indicator];
            const maxValue = indicatorMaxValues[indicator] || 100;
            return Math.round((rawValue / maxValue) * 100);
        });

        return {
            label: countryNames[country],
            data: normalizedData,
            backgroundColor: color.bg,
            borderColor: color.border,
            borderWidth: 2,
            fill: true,
            tension: 0.4
        };
    });

    const chartConfig = {
        type: chartType,
        data: {
            labels: selectedIndicators.map(ind => indicatorNames[ind]),
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false  // デフォルト凡例を無効化、カスタムHTML凡例のみ使用
                }
            },
            layout: {
                padding: {
                    bottom: 150
                }
            },
            scales: chartType === 'radar' ? {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20,
                        color: '#86868b',
                        backdropColor: 'transparent'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    pointLabels: {
                        color: '#f5f5f7',
                        font: { size: 12 }
                    }
                }
            } : {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        color: '#86868b'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                },
                x: {
                    ticks: {
                        color: '#86868b'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                }
            }
        }
    };

    try {
        comparisonChart = new Chart(ctx, chartConfig);
        
        // HTML凡例を表示
        const legendContainer = document.getElementById('chart-legend-html');
        if (legendContainer) {
            let html = '<div class="custom-legend">';
            selectedCountries.forEach((country, index) => {
                const color = countryColors[country];
                const bgColor = color ? color.bg : 'rgba(128,128,128,0.7)';
                html += `<div class="legend-item"><span class="legend-color" style="background:${bgColor}"></span><span class="legend-label">${countryNames[country]}</span></div>`;
            });
            html += '</div>';
            legendContainer.innerHTML = html;
        }
    } catch (e) {
        console.error('Chart creation failed:', e);
        alert('グラフの作成に失敗しました: ' + e.message);
        return;
    }

    renderComparisonTable(selectedIndicators, selectedCountries);
}

function renderComparisonTable(indicators, countries) {
    const tableContainer = document.getElementById('comparisonDataTable');
    let html = '<table class="comparison-table"><thead><tr><th>指標</th>';
    
    countries.forEach(country => {
        html += `<th>${countryNames[country]}</th>`;
    });
    html += '</tr></thead><tbody>';

    indicators.forEach(indicator => {
        html += `<tr><td>${indicatorNames[indicator]}</td>`;
        countries.forEach(country => {
            let value = educationData[country][indicator];
            if (indicator === 'gdp') value += '%';
            if (indicator === 'salary') value = '$' + value.toLocaleString();
            if (indicator === 'expenditure') value = '$' + value.toLocaleString();
            if (indicator === 'hours') value += 'h/週';
            if (indicator === 'technology') value += '%';
            html += `<td>${value}</td>`;
        });
        html += '</tr>';
    });

    html += '</tbody></table>';
    tableContainer.innerHTML = html;
}

// コンテンツ素材発見機能
function renderDiscoverResults() {
    const category = document.getElementById('discover-category').value;
    const source = document.getElementById('discover-source').value;
    const bookmark = document.getElementById('discover-bookmark').value;
    const searchTerm = document.getElementById('discover-search-input').value.toLowerCase();

    let filtered = trendsData;

    if (category !== 'all') {
        filtered = filtered.filter(item => item.category === category);
    }
    if (source !== 'all') {
        filtered = filtered.filter(item => item.platform === source);
    }
    if (bookmark === 'saved') {
        filtered = filtered.filter(item => savedMaterials.includes(item.title));
    }
    if (searchTerm) {
        filtered = filtered.filter(item =>
            item.title.toLowerCase().includes(searchTerm) ||
            item.desc.toLowerCase().includes(searchTerm) ||
            (item.tags && item.tags.some(t => t.toLowerCase().includes(searchTerm)))
        );
    }

    const container = document.getElementById('discover-results');
    container.innerHTML = filtered.map(item => `
        <div class="discover-card ${savedMaterials.includes(item.title) ? 'saved' : ''}">
            <div class="card-header">
                <span class="platform-badge">${item.platform}</span>
                <button class="bookmark-btn ${savedMaterials.includes(item.title) ? 'active' : ''}"
                        onclick="toggleBookmark('${item.title}')">
                    ${savedMaterials.includes(item.title) ? '📌' : '📍'}
                </button>
            </div>
            <h3 class="card-title"><a href="${normalizeUrl(item.url)}" target="_blank">${item.title}</a></h3>
            <p class="card-desc">${item.desc}</p>
            ${item.tags ? `<div class="tags">${item.tags.slice(0, 3).map(tag => `<span class="tag">${tag}</span>`).join('')}</div>` : ''}
        </div>
    `).join('');

    renderSavedList();
}

function toggleBookmark(title) {
    const index = savedMaterials.indexOf(title);
    if (index > -1) {
        savedMaterials.splice(index, 1);
    } else {
        savedMaterials.push(title);
    }
    localStorage.setItem('savedMaterials', JSON.stringify(savedMaterials));
    renderDiscoverResults();
}

function renderSavedList() {
    const container = document.getElementById('saved-list');
    if (savedMaterials.length === 0) {
        container.innerHTML = '<p class="no-saved">保存した素材はありません</p>';
        return;
    }

    container.innerHTML = savedMaterials.map(title => `
        <div class="saved-item">
            <span>📌 ${title}</span>
            <button onclick="toggleBookmark('${title}')">🗑️ 削除</button>
        </div>
    `).join('');
}

function clearDiscoverFilters() {
    document.getElementById('discover-category').value = 'all';
    document.getElementById('discover-source').value = 'all';
    document.getElementById('discover-bookmark').value = 'all';
    document.getElementById('discover-search-input').value = '';
    renderDiscoverResults();
}

// 教材開発の手がかり機能
function toggleInspirationCategory(category) {
    const content = document.getElementById(category + '-content');
    const header = content.previousElementSibling;
    const icon = header.querySelector('.toggle-icon');
    
    if (content.style.display === 'none') {
        content.style.display = 'block';
        icon.textContent = '▼';
    } else {
        content.style.display = 'none';
        icon.textContent = '▶';
    }
}

function bookmarkInspiration(title) {
    if (!savedMaterials.includes(title)) {
        savedMaterials.push(title);
        localStorage.setItem('savedMaterials', JSON.stringify(savedMaterials));
        alert('📌 教材開發の手がかり「' + title + '」を保存しました');
        renderSavedList();
    } else {
        alert('この教材開発の手がかりは既に保存されています');
    }
}

function loadActivityTemplate(templateType) {
    const templates = {
        'inquiry': {
            title: '探究学習アクティビティ テンプレート',
            content: `
探究学習（Problem-Based Learning）実践手順:
                
1. 問題の提示
   - 実社会の課題を設定
   - 学習者が興味を持つトピックを選択

2. 探究プロセスの設計
   - 問いの設定（-how, -why）
   - 情報收集・調查計画
   - 分析・綜合

3. 発表・共有
   - チーム或いは個人での発表
   - 相互評価

4. 省察・振り返り
   - 学習プロセスの振り返り
   - 次への課題設定
            `
        },
        'team': {
            title: 'チーム学習アクティビティ テンプレート',
            content: `
Collaborative Learning設計ガイドライン:
                
1. グループ構成
   - 異質なメンバーをグループ化
   - 役割の明確化

2. 共通目標の設定
   - チーム全体の成功条件
   - 個人の成長目標

3. 対話・讨论の仕掛け
   - 構造化された发言ルール
   - ピア評価の導入

4. 成果共有
   - チームプレゼンテーション
   - 相互フィードバック
            `
        },
        'assessment': {
            title: 'Assessment設計テンプレート',
            content: `
ルーブリックと代替評価設計:
                
1. 評価基準の設定
   - 明碓なパフォーマンス指標
   - 複数维度の評価項目

2. レベル別基準描述
   - 优秀/良好/基準/要改善
   - 具体例を含める

3. 代替評価の選択肢
   - ポートフォリオ
   - プロジェクト成果物
   - 発表・実技

4. 公平性の確保
   - 多様な表现形式の許可
   - 合理的 accommodation
            `
        },
        'ai-lesson': {
            title: 'AI活用教案テンプレート',
            content: `
生成AI統合授路段組み:
                
1. 導入（5-10分）
   - 学習目標の明示
   - AI利用のルール設定

2. AI活用場面
   - ChatGPT/Claude for brainstorming
   - AIによる雛形・案の生成
   - 人間の編集・改善过程

3. 実践活動
   - AI生成物の批判的吟味
   - 自分の言葉で再構成
   - グループ讨论

4. まとめ（5-10分）
   - AI活用の振り返り
   - 伦理的考察
   - 次回への課題
            `
        }
    };

    const template = templates[templateType];
    const blob = new Blob([template.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = template.title + '.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// 空の重複DOMContentLoaded削除済み（line 376で統合済み）