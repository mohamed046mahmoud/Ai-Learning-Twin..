// ضع رابط الـ Production Webhook الخاص بـ n8n هنا فقط:
const N8N_WEBHOOK_URL = "https://youssefworkfloww.app.n8n.cloud/webhook/edu-ai-agent";

const UI_TEXT = {
    en: {
        brandTitle: "AI Learning Twin",
        brandSubtitle: "Personalized learning profile",
        version: "AI Learning Twin",
        twinNav: "Learning Twin",
        twinEyebrow: "CHILD LEARNING PROFILE",
        twinTitle: "AI Learning Twin",
        twinIntro: "Learning insights based on quiz results saved on this device.",
        backToLearning: "Back to learning",
        skillLevels: "Skill levels",
        progressOverTime: "Progress over time",
        recurringErrors: "Recurring mistakes",
        teachingEffectiveness: "Most effective teaching style",
        retention: "Information retention",
        clearLearningData: "Delete learning data from this device",
        styleFeedbackPrompt: "Which learning method helped you most in this lesson?",
        styleSummary: "Lesson summary",
        styleVideo: "Video",
        styleAssistant: "AI assistant",
        stylePractice: "Practice and questions",
        heroEyebrow: "A complete learning platform",
        heroTitle: "Start your learning journey",
        heroDescription: "Choose a subject, explore chapters and lessons, then check your understanding with short quizzes.",
        subjectCount: "Subjects",
        library: "STUDY LIBRARY",
        subjectsHeading: "Subjects",
        subjectsHint: "Choose a subject to explore its chapters and lessons.",
        backToSubjects: "Back to subjects →",
        backToChapters: "Back to chapters →",
        backToLessons: "Back to lessons →",
        lessonSummary: "Lesson summary",
        quizHeading: "Check your understanding",
        startQuiz: "Start quiz (10 questions)",
        submitQuiz: "Show score and feedback",
        retakeQuiz: "Retake quiz",
        answerAllQuestions: "Please answer every question before checking your results.",
        chatToggle: "AI assistant",
        chatToggleTitle: "Ask the AI assistant",
        chatTitle: "Curriculum AI assistant",
        chatPlaceholder: "Type your question...",
        send: "Send",
        homeLabel: "Return to home",
        fullscreen: "Fullscreen",
        exitFullscreen: "Exit fullscreen",
        closeChat: "Close assistant",
        chatWelcome: "Welcome! Ask me anything about the lessons, and I’ll answer using the course material.",
        videoUnsupported: "Your browser does not support video playback.",
        allSubjects: "Home / All subjects",
        subjects: "subjects",
        chapter: "Chapter",
        lessons: "lessons",
        startLesson: "Start lesson",
        correct: "Correct",
        incorrect: "Incorrect",
        yourAnswer: "Your answer",
        unanswered: "You did not answer this question.",
        correctAnswer: "Correct answer",
        score: "Your score",
        excellent: "Excellent! You understand this lesson very well.",
        veryGood: "Very good! Review the few mistakes.",
        good: "Good effort, but the lesson needs more review.",
        review: "Review the lesson and try again.",
        unansweredCount: " unanswered questions.",
        question: "Which statement about this lesson is correct?",
        chatLoading: "Searching the course material...",
        chatNoReply: "The assistant did not return a clear response.",
        chatConfigError: "Please configure the webhook URL in app.js first.",
        chatConnectionError: "Could not connect to the AI assistant. Check that the n8n workflow is active and CORS is configured.",
        contextAll: "General · Entire curriculum",
        contextUnknown: "Not specified",
        genericDescription: "Lessons and activities for",
        genericChapterDescription: "Course materials for",
        genericLessonDescription: "Lesson",
        chapterOf: "of",
        noLearningData: "Take a quiz to start building this learning profile.",
        averageSkill: "Average skill level",
        attemptsRecorded: "quizzes recorded",
        learningPace: "Average quiz completion time",
        paceDisclaimer: "A rough estimate from recent quiz time and scores.",
        frequentErrors: "Most repeated missed questions",
        noRepeatedErrors: "No repeated mistakes yet.",
        styleNotEnough: "Need at least two quizzes per format to estimate which works best.",
        styleRecommendation: "Preliminary best format",
        styleSample: "quiz attempts",
        retentionNotEnough: "Repeat a lesson quiz at least 24 hours later to estimate recall.",
        retentionChange: "Score change after a 24-hour gap",
        progressEmpty: "Complete quizzes to see progress over time.",
        skillNeedPractice: "Needs practice",
        skillDeveloping: "Developing",
        skillStrong: "Strong",
        questionNumber: "Question",
        missedCount: "misses",
        deleteConfirm: "Delete all learning profile data saved on this device?",
        dataLocalOnly: "Learning data is stored only in this browser on this device.",
        dataSaveFailed: "Could not save learning data in this browser. Check storage availability.",
        metricUnknown: "Not enough data yet",
        retentionImproved: "improved",
        retentionDeclined: "decreased",
        retentionUnchanged: "unchanged",
    },
};

let currentLanguage =
    localStorage.getItem("edu-platform-language") === "en" ? "en" : "ar";

function isEnglish() {
    return currentLanguage === "en";
}

function uiText(key, arabicText) {
    return isEnglish() ? UI_TEXT.en[key] : arabicText;
}

function courseText(record, field) {
    return isEnglish() ? record[`${field}En`] || record[field] : record[field];
}

function applyLanguage() {
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = isEnglish() ? "ltr" : "rtl";
    document.title = "AI Learning Twin";
    document.getElementById("pageDescription").content = isEnglish()
        ? "AI Learning Twin — personalized learning insights and progress."
        : "AI Learning Twin — ملف تعلم يساعد على متابعة مهارات الطفل وتقدمه.";

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        element.dataset.defaultText ??= element.textContent;
        if (UI_TEXT.en[key]) {
            element.textContent = isEnglish() ? UI_TEXT.en[key] : element.dataset.defaultText;
        }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        const key = element.dataset.i18nPlaceholder;
        element.dataset.defaultPlaceholder ??= element.placeholder;
        if (UI_TEXT.en[key]) {
            element.placeholder = isEnglish() ? UI_TEXT.en[key] : element.dataset.defaultPlaceholder;
        }
    });
    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
        const key = element.dataset.i18nTitle;
        element.dataset.defaultTitle ??= element.title;
        if (UI_TEXT.en[key]) {
            element.title = isEnglish() ? UI_TEXT.en[key] : element.dataset.defaultTitle;
        }
    });
    document.querySelectorAll("[data-i18n-label]").forEach((element) => {
        const key = element.dataset.i18nLabel;
        element.dataset.defaultLabel ??= element.getAttribute("aria-label");
        if (UI_TEXT.en[key]) {
            element.setAttribute(
                "aria-label",
                isEnglish() ? UI_TEXT.en[key] : element.dataset.defaultLabel
            );
        }
    });

    const languageButton = document.getElementById("languageToggleBtn");
    languageButton.textContent = isEnglish() ? "العربية" : "English";
    languageButton.lang = isEnglish() ? "ar" : "en";
    languageButton.setAttribute("aria-label", isEnglish() ? "Switch to Arabic" : "Switch to English");
    const feedbackStyleLabels = {
        summary: uiText("styleSummary", "الملخص"),
        video: uiText("styleVideo", "الفيديو"),
        assistant: uiText("styleAssistant", "المساعد الذكي"),
        practice: uiText("stylePractice", "التدريب والأسئلة"),
    };
    document.querySelectorAll("[data-learning-style]").forEach((button) => {
        button.textContent = feedbackStyleLabels[button.dataset.learningStyle];
    });
    updateBreadcrumbAndContext();
}

// الهيكل المطلوب: مادة ← 7 شابترات ← 5 دروس في كل شابتر
function createSubject(id, title, description, titleEn, descriptionEn) {
    return {
        id,
        title,
        description,
        titleEn,
        descriptionEn,
        chapters: Array.from({ length: 7 }, (_, chapterIndex) => {
            const chapterNumber = chapterIndex + 1;
            return {
                id: `${id}-Ch${chapterNumber}`,
                title: `الشابتر ${chapterNumber}`,
                titleEn: `Chapter ${chapterNumber}`,
                description: `محتوى وشروحات الشابتر ${chapterNumber} في مادة ${title}.`,
                descriptionEn: `${UI_TEXT.en.genericChapterDescription} Chapter ${chapterNumber} in ${titleEn}.`,
                lessons: Array.from({ length: 5 }, (_, lessonIndex) => {
                    const lessonNumber = lessonIndex + 1;
                    const lessonTitleEn = `Lesson ${lessonNumber}`;
                    const lessonSummaryEn = `${lessonTitleEn} content and activities for Chapter ${chapterNumber} in ${titleEn}.`;
                    return {
                        id: `${id}-Ch${chapterNumber}-L${lessonNumber}`,
                        title: `الدرس ${lessonNumber}`,
                        titleEn: lessonTitleEn,
                        summary: `شرح الدرس ${lessonNumber} من الشابتر ${chapterNumber} في مادة ${title}.`,
                        summaryEn: lessonSummaryEn,
                        quiz: createScienceQuiz(
                            lessonNumber,
                            `الدرس ${lessonNumber}`,
                            `شرح الدرس ${lessonNumber} من الشابتر ${chapterNumber} في مادة ${title}.`,
                            lessonTitleEn,
                            lessonSummaryEn
                        ),
                    };
                }),
            };
        }),
    };
}

const SCIENCE_LESSONS = [
    ["البحث عن الكائنات الحية", "الطبيعة من حولنا - البحث عن الكائنات الحية ومواطنها"],
    ["كيف نلاحظ الكائنات الحية؟", "استخدام العدسة المكبرة وتسجيل الملاحظات والحجم واللون والشكل"],
    ["ألوان وأشكال الكائنات الحية", "تصنيف الكائنات الحية حسب اللون والشكل والحجم"],
    ["أماكن مختلفة وكائنات حية مختلفة", "العلاقة بين الموطن والكائنات الحية والتكيف"],
    ["الكائنات الحية الصحراوية", "كيف تتكيف الكائنات الحية مع بيئة الصحاري الحارة والجافة"],
    ["الجعران وحارس البيئة", "دور خنافس الروث في جمع الروث وتحسين التربة"],
    ["كيف تبدأ الحشرات حياتها؟", "مراحل بدء حياة الحشرات وتحول اليرقة والحشرة"],
    ["النمو والتحول عند الحشرات", "البيض واليرقة والشرنقة والحشرة البالغة"],
    ["تركيب جسم الحشرات البالغة", "أجزاء جسم الحشرة وأجنحتها وأرجلها"],
    ["حياة الحشرات واختلاف أشكالها", "مقارنة الحشرات وأجزائها وطرق حياتها"],
    ["زراعة البذور", "البحث عن البذور وفحص شكلها وحجمها ولونها"],
    ["النباتات بعد الإنبات", "مقارنة الأوراق البذرية والأوراق الحقيقية"],
    ["الأزهار والثمار", "مراحل نمو النبات وتكون البراعم والأزهار والثمار والبذور"],
    ["أجزاء النبات", "أجزاء النبات فوق الأرض وتحتها ووظائفها"],
    ["حماية وتكاثر النباتات", "طرق تكاثر النبات ونقل البذور وحماية النبتات"],
    ["انعكاس الضوء وانتقاله", "توجيه ضوء الشمس بالمرآة ورؤية مساره"],
    ["جمع وتجميع الضوء", "استخدام العدسة المكبرة لجمع الضوء والحرارة"],
    ["اتجاه الظل والوقت", "تغير اتجاه الظل حسب موقع الشمس"],
    ["حركة الظلال والشمس", "علاقة حركة الظل بحركة الشمس أثناء النهار"],
    ["الاختلاف بين الشمس والظل", "اختلاف الإضاءة والحرارة ورطوبة الأرض"],
    ["سلوك الضوء والظلال", "تأثير الضوء والشكل والحاجب على تكون الظل"],
    ["ضوء الشمس في خط مستقيم", "انتقال الضوء في خطوط مستقيمة وتطبيقات تاريخية"],
    ["اهتزاز الأجسام وإنتاج الصوت", "ربط اهتزاز الآلات الموسيقية بظهور الصوت"],
    ["شدة الصوت والاهتزاز", "تغير شدة الصوت بتغير مقدار الاهتزاز"],
    ["انتقال الصوت عبر الوسط", "انتقال الاهتزاز عبر الخيط والكوب والمواد"],
    ["سرعة وانتشار الصوت", "مقارنة انتقال الصوت في بيئات وطرق مختلفة"],
    ["قوة الرياح وحركة السيارة", "تأثير شدة الرياح على المسافة وسرعة الحركة"],
    ["حجم الشراع وقوة الرياح", "تأثير مساحة الشراع واتجاه الرياح على الحركة"],
    ["قوة المطاط وتحريك السيارة", "تأثير شد الشريط المطاطي على مسافة التحرك"],
    ["عدد الأشرطة المطاطية", "زيادة عدد الأشرطة وتأثيرها في قوة الدفع"],
    ["الرياح والطاقة المخزنة", "الفلوقة واستخدام الرياح والطاقة المخزنة للحركة"],
];

const SCIENCE_LESSONS_EN = [
    ["Finding Living Things", "Explore where living things are found in nature and their habitats."],
    ["How Do We Observe Living Things?", "Use a magnifying glass and record observations about size, color, and shape."],
    ["Colors and Shapes of Living Things", "Classify living things by their colors, shapes, and sizes."],
    ["Different Places, Different Living Things", "Explore how habitats and adaptations relate to the living things found there."],
    ["Desert Living Things", "Learn how living things adapt to hot, dry desert environments."],
    ["The Dung Beetle: A Guardian of the Environment", "Discover how dung beetles collect dung and help enrich the soil."],
    ["How Do Insects Begin Their Lives?", "Learn about the early stages of an insect's life and its transformation."],
    ["Growth and Transformation in Insects", "Explore the egg, larva, pupa, and adult insect stages."],
    ["The Body of an Adult Insect", "Identify the parts of an insect's body, wings, and legs."],
    ["Insect Life and Diversity", "Compare insects, their body parts, and their ways of life."],
    ["Planting Seeds", "Observe and compare seeds by shape, size, and color."],
    ["Plants After Germination", "Compare seed leaves with the true leaves that grow later."],
    ["Flowers and Fruits", "Explore plant growth, from buds and flowers to fruits and new seeds."],
    ["Parts of a Plant", "Identify plant parts above and below the soil and learn their functions."],
    ["Plant Reproduction and Protection", "Learn how plants reproduce, spread seeds, and protect young plants."],
    ["Reflection and the Movement of Light", "Use a mirror to direct sunlight and observe its path."],
    ["Gathering Light", "Use a magnifying lens to gather light and heat."],
    ["Shadows and Time of Day", "Observe how a shadow's direction changes with the Sun's position."],
    ["The Movement of Shadows and the Sun", "Explore the relationship between shadows and the Sun during the day."],
    ["Sunlight and Shade", "Compare light, temperature, and soil moisture in sunny and shady places."],
    ["Light and Shadows", "Learn how light, objects, and blockers affect shadows."],
    ["Light Travels in a Straight Line", "Explore straight-line light travel and its applications."],
    ["Vibrating Objects Make Sound", "Discover how vibrations in musical instruments produce sound."],
    ["Sound Volume and Vibration", "Explore how changing vibration changes sound volume."],
    ["How Sound Travels", "Explore how vibrations travel through a string, a cup, and other materials."],
    ["Sound Travel and Distance", "Compare how sound travels through different environments and materials."],
    ["Wind Power and Moving a Car", "Explore how wind strength changes the distance a car travels."],
    ["Sail Size and Wind Power", "Learn how sail area and wind direction affect movement."],
    ["Rubber Band Power", "Explore how stretching a rubber band changes the distance a car travels."],
    ["Using More Rubber Bands", "Discover how adding rubber bands changes the pushing force."],
    ["Wind and Stored Energy", "Learn how a felucca uses wind and stored energy to move."],
];

function createScienceQuiz(lessonNumber, title, summary, titleEn, summaryEn) {
    const facts = [
        `موضوع الدرس هو: ${title}.`,
        `المحتوى الأساسي للدروس مستخرج من ملف المنهج المرفق.`,
        summary,
        "يجب أن نلاحظ ونقيس ونقارن قبل الوصول إلى النتيجة.",
        "التكيف يساعد الكائن الحي على العيش في بيئته.",
        "الكائنات الحية تنمو وتحتاج إلى الماء والغذاء والهواء.",
        "النبات والحيوان من الكائنات الحية.",
        "يجب إجراء التجارب بملاحظة دقيقة وسلامة تامة.",
        "تصنيف الأشياء حسب صفاتها يساعدنا على المقارنة.",
        "النتيجة تكون أوضح عندما نكرر التجربة ونسجل البيانات.",
    ];
    const factsEn = [
        `The lesson topic is: ${titleEn}.`,
        "The lesson content is based on the provided curriculum material.",
        summaryEn,
        "Observe, measure, and compare before drawing a conclusion.",
        "Adaptations help living things survive in their environment.",
        "Living things grow and need water, food, and air.",
        "Plants and animals are living things.",
        "Experiments should be carried out carefully and safely.",
        "Classifying things by their features helps us compare them.",
        "Repeating experiments and recording data makes results clearer.",
    ];
    return facts.map((fact, index) => {
        const wrongOptions =
            index === 0
                ? ["موضوع آخر غير مربوط بالدرس", "تخطي الدرس بالكامل", "محتوى خارج المنهج"]
                : index === 1
                    ? ["هذا الدرس لا يحتوي على معلومات", "المحتوى من مصدر غير معروف", "لا توجد طريقة للمراجعة"]
                    : index === 2
                        ? ["الموضوع المعاكس تماماً", "معلومة غير واردة في الدرس", "تخمين لا يعتمد على الدليل"]
                        : ["الحدس فقط بدون تجربة", "التصرف عشوائياً", "عدم تسجيل الملاحظات"];
        const wrongOptionsEn =
            index === 0
                ? ["A different, unrelated topic", "Skip the entire lesson", "Content outside the curriculum"]
                : index === 1
                    ? ["This lesson contains no information", "The content is from an unknown source", "There is no way to review"]
                    : index === 2
                        ? ["The complete opposite", "Information not included in the lesson", "A guess without evidence"]
                        : ["Guessing without an experiment", "Acting randomly", "Not recording observations"];
        return {
            q: "ما العبارة الصحيحة المتعلقة بالدرس؟",
            options: [fact, ...wrongOptions],
            qEn: UI_TEXT.en.question,
            optionsEn: [factsEn[index], ...wrongOptionsEn],
            answer: 0,
            explanation: fact,
            explanationEn: factsEn[index],
        };
    });
}

const SCIENCE_CHAPTER_COUNTS = [6, 4, 5, 7, 4, 2, 3];
const SCIENCE_CHAPTERS = SCIENCE_CHAPTER_COUNTS.map((count, chapterIndex) => {
    const start = SCIENCE_CHAPTER_COUNTS.slice(0, chapterIndex).reduce((sum, value) => sum + value, 0);
    const lessons = SCIENCE_LESSONS.slice(start, start + count).map((lesson, lessonIndex) => {
        const lessonNumber = start + lessonIndex + 1;
        const [titleEn, summaryEn] = SCIENCE_LESSONS_EN[lessonNumber - 1];
        return {
            id: `lesson-${lessonNumber}`,
            title: `الدرس ${lessonNumber} - ${lesson[0]}`,
            titleEn: `Lesson ${lessonNumber} - ${titleEn}`,
            video: lessonNumber === 3 ? "assets/videos/lesson-video-1.mp4" : null,
            summary: lesson[1],
            summaryEn,
            quiz: createScienceQuiz(lessonNumber, lesson[0], lesson[1], titleEn, summaryEn),
        };
    });
    return {
        id: `Ch${chapterIndex + 1}`,
        title: `الشابتر ${chapterIndex + 1}`,
        titleEn: `Chapter ${chapterIndex + 1}`,
        description: `محتوى الدروس المستخرج من الشابتر ${chapterIndex + 1}.`,
        descriptionEn: `Lessons and activities from Chapter ${chapterIndex + 1}.`,
        lessons,
    };
});

const COURSE_DATA = [
    {
        id: "science",
        title: "العلوم",
        titleEn: "Science",
        description: "دروس منهج العلوم المرفق، موزعة على 7 شابترات و31 درساً.",
        descriptionEn: "Curriculum lessons organized into 7 chapters and 31 lessons.",
        chapters: SCIENCE_CHAPTERS,
    },
    createSubject("math", "الرياضيات", "دروس الرياضيات والمسائل والتدريبات.", "Mathematics", "Math lessons, problems, and practice activities."),
    createSubject("arabic", "اللغة العربية", "دروس النحو والقراءة والقواعد والتعبير.", "Arabic", "Lessons in grammar, reading, language rules, and writing."),
    createSubject("english", "اللغة الإنجليزية", "دروس Grammar وReading وVocabulary والتحدث.", "English", "Lessons in grammar, reading, vocabulary, and speaking."),
];

// حالة التنقل الحالية
let currentSubject = null;
let currentChapter = null;
let currentLesson = null;

// عناصر الواجهة
const subjectsView = document.getElementById("subjectsView");
const chaptersView = document.getElementById("chaptersView");
const lessonsView = document.getElementById("lessonsView");
const lessonDetailView = document.getElementById("lessonDetailView");

const subjectsGrid = document.getElementById("subjectsGrid");
const chaptersGrid = document.getElementById("chaptersGrid");
const lessonsList = document.getElementById("lessonsList");
const breadcrumb = document.getElementById("breadcrumb");

const currentSubjectTitle = document.getElementById("currentSubjectTitle");
const currentChapterTitle = document.getElementById("currentChapterTitle");
const currentLessonTitle = document.getElementById("currentLessonTitle");
const lessonVideo = document.getElementById("lessonVideo");
const lessonVideoWrapper = document.getElementById("lessonVideoWrapper");
const lessonDescription = document.getElementById("lessonDescription");
const quizContainer = document.getElementById("quizContainer");
const quizResult = document.getElementById("quizResult");
const chatContextLabel = document.getElementById("chatContextLabel");
const learningTwinView = document.getElementById("learningTwinView");
const twinMetrics = document.getElementById("twinMetrics");
const twinSkills = document.getElementById("twinSkills");
const twinProgress = document.getElementById("twinProgress");
const twinErrors = document.getElementById("twinErrors");
const twinTeachingStyle = document.getElementById("twinTeachingStyle");
const twinRetention = document.getElementById("twinRetention");
const profileStorageNotice = document.getElementById("profileStorageNotice");
const LEARNING_HISTORY_KEY = "ai-learning-twin-history-v1";
let learningHistory = loadLearningHistory();
let quizStartedAt = 0;
let currentQuizAttemptId = null;

function loadLearningHistory() {
    try {
        const saved = localStorage.getItem(LEARNING_HISTORY_KEY);
        if (!saved) return [];
        const parsed = JSON.parse(saved);
        if (!Array.isArray(parsed)) throw new TypeError("Learning history must be an array.");
        return parsed.filter(
            (attempt) =>
                attempt &&
                typeof attempt.id === "string" &&
                typeof attempt.submittedAt === "number" &&
                typeof attempt.score === "number" &&
                typeof attempt.total === "number" &&
                Array.isArray(attempt.mistakes)
        );
    } catch (error) {
        console.error("Could not load the local learning profile.", error);
        return [];
    }
}

function saveLearningHistory() {
    try {
        localStorage.setItem(LEARNING_HISTORY_KEY, JSON.stringify(learningHistory));
        profileStorageNotice.textContent = uiText(
            "dataLocalOnly",
            "  "
        );
        return true;
    } catch (error) {
        console.error("Could not save the local learning profile.", error);
        profileStorageNotice.textContent = uiText(
            "dataSaveFailed",
            "تعذر حفظ بيانات التعلم في هذا المتصفح. تحقق من إعدادات التخزين."
        );
        return false;
    }
}

function formatDuration(milliseconds) {
    const totalSeconds = Math.max(0, Math.round(milliseconds / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return isEnglish()
        ? `${minutes ? `${minutes}m ` : ""}${seconds}s`
        : `${minutes ? `${minutes} د ` : ""}${seconds} ث`;
}

function emptyProfileMessage() {
    return `<p class="twin-empty">${uiText("noLearningData", "ابدأ باختبار أحد الدروس لبناء ملف التعلم.")}</p>`;
}

function renderLearningTwin() {
    const attempts = [...learningHistory].sort((a, b) => a.submittedAt - b.submittedAt);
    const scorePercent = (attempt) => (attempt.score / Math.max(1, attempt.total)) * 100;
    const averageScore = attempts.length
        ? Math.round(attempts.reduce((sum, attempt) => sum + scorePercent(attempt), 0) / attempts.length)
        : null;
    const averageDuration = attempts.length
        ? attempts.slice(-5).reduce((sum, attempt) => sum + attempt.durationMs, 0) /
        attempts.slice(-5).length
        : null;

    const skills = new Map();
    attempts.forEach((attempt) => {
        const key = `${attempt.subjectId}:${attempt.chapterId}`;
        const skill = skills.get(key) || {
            title: isEnglish()
                ? `${attempt.subjectTitleEn} / ${attempt.chapterTitleEn}`
                : `${attempt.subjectTitle} / ${attempt.chapterTitle}`,
            scores: [],
        };
        skill.scores.push(scorePercent(attempt));
        skills.set(key, skill);
    });
    const skillRows = [...skills.values()]
        .map((skill) => ({
            ...skill,
            score: Math.round(skill.scores.reduce((sum, value) => sum + value, 0) / skill.scores.length),
        }))
        .sort((a, b) => a.score - b.score);

    const mistakes = new Map();
    attempts.forEach((attempt) => {
        attempt.mistakes.forEach((questionIndex) => {
            const key = `${attempt.lessonId}:${questionIndex}`;
            const mistake = mistakes.get(key) || {
                lessonTitle: isEnglish() ? attempt.lessonTitleEn : attempt.lessonTitle,
                questionIndex,
                count: 0,
            };
            mistake.count++;
            mistakes.set(key, mistake);
        });
    });
    const repeatedMistakes = [...mistakes.values()]
        .filter((mistake) => mistake.count > 1)
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

    const styleScores = new Map();
    attempts.forEach((attempt) => {
        if (!attempt.learningStyle) return;
        const style = styleScores.get(attempt.learningStyle) || { scores: [], count: 0 };
        style.scores.push(scorePercent(attempt));
        style.count++;
        styleScores.set(attempt.learningStyle, style);
    });
    const reliableStyles = [...styleScores.entries()]
        .filter(([, result]) => result.count >= 2)
        .sort((a, b) =>
            b[1].scores.reduce((sum, score) => sum + score, 0) / b[1].count -
            a[1].scores.reduce((sum, score) => sum + score, 0) / a[1].count
        );
    const bestStyle = reliableStyles[0] || null;
    const styleNames = {
        summary: uiText("styleSummary", "الملخص"),
        video: uiText("styleVideo", "الفيديو"),
        assistant: uiText("styleAssistant", "المساعد الذكي"),
        practice: uiText("stylePractice", "التدريب والأسئلة"),
    };

    const attemptsByLesson = new Map();
    attempts.forEach((attempt) => {
        const lessonAttempts = attemptsByLesson.get(attempt.lessonId) || [];
        lessonAttempts.push(attempt);
        attemptsByLesson.set(attempt.lessonId, lessonAttempts);
    });
    const delayedRecallChanges = [];
    attemptsByLesson.forEach((lessonAttempts) => {
        if (lessonAttempts.length < 2) return;
        const first = lessonAttempts[0];
        const latest = lessonAttempts[lessonAttempts.length - 1];
        if (latest.submittedAt - first.submittedAt >= 24 * 60 * 60 * 1000) {
            delayedRecallChanges.push(scorePercent(latest) - scorePercent(first));
        }
    });
    const averageRecallChange = delayedRecallChanges.length
        ? Math.round(delayedRecallChanges.reduce((sum, value) => sum + value, 0) / delayedRecallChanges.length)
        : null;

    const metric = (label, value, detail) =>
        `<article class="card twin-metric"><span>${label}</span><strong>${value}</strong><small>${detail}</small></article>`;
    twinMetrics.innerHTML = [
        metric(
            uiText("averageSkill", "متوسط مستوى المهارات"),
            averageScore === null ? "—" : `${averageScore}%`,
            `${attempts.length} ${uiText("attemptsRecorded", "اختبار مسجل")}`
        ),
        metric(
            uiText("learningPace", "متوسط زمن الاختبار"),
            averageDuration === null ? "—" : formatDuration(averageDuration),
            uiText("paceDisclaimer", "تقدير تقريبي من زمن الاختبارات ونتائجها الأخيرة.")
        ),
        metric(
            uiText("recurringErrors", "الأخطاء المتكررة"),
            repeatedMistakes.length,
            uiText("frequentErrors", "الأسئلة التي تكرر الخطأ فيها")
        ),
        metric(
            uiText("teachingEffectiveness", "أسلوب الشرح الأكثر فاعلية"),
            bestStyle ? styleNames[bestStyle[0]] : "—",
            bestStyle
                ? `${Math.round(bestStyle[1].scores.reduce((sum, score) => sum + score, 0) / bestStyle[1].count)}% · ${bestStyle[1].count} ${uiText("styleSample", "محاولات")}`
                : uiText("styleNotEnough", "نحتاج اختبارين على الأقل لكل أسلوب للمقارنة.")
        ),
        metric(
            uiText("retention", "الاحتفاظ بالمعلومات"),
            averageRecallChange === null ? "—" : `${averageRecallChange > 0 ? "+" : ""}${averageRecallChange}%`,
            averageRecallChange === null
                ? uiText("retentionNotEnough", "أعد اختبار درس بعد 24 ساعة على الأقل لتقدير التذكر.")
                : uiText("retentionChange", "تغير النتيجة عند إعادة الاختبار بعد 24 ساعة.")
        ),
        metric(
            uiText("progressOverTime", "تطور الأداء عبر الزمن"),
            attempts.length,
            uiText("attemptsRecorded", "اختبار مسجل")
        ),
    ].join("");

    twinSkills.innerHTML = skillRows.length
        ? `<div class="twin-skill-list">${skillRows.map((skill) => {
            const level = skill.score >= 80
                ? uiText("skillStrong", "متمكن")
                : skill.score >= 60
                    ? uiText("skillDeveloping", "قيد التطور")
                    : uiText("skillNeedPractice", "يحتاج تدريب");
            return `<div class="twin-skill-row"><div class="twin-row-heading"><strong>${skill.title}</strong><span>${skill.score}% · ${level}</span></div><div class="twin-meter"><span style="width:${skill.score}%"></span></div></div>`;
        }).join("")}</div>`
        : emptyProfileMessage();

    const recentAttempts = attempts.slice(-7);
    twinProgress.innerHTML = recentAttempts.length
        ? `<div class="twin-chart" role="list">${recentAttempts.map((attempt) => {
            const percent = Math.round(scorePercent(attempt));
            const date = new Intl.DateTimeFormat(isEnglish() ? "en-US" : "ar", {
                month: "short",
                day: "numeric",
            }).format(attempt.submittedAt);
            return `<div class="twin-chart-item" role="listitem" aria-label="${date}: ${percent}%"><span class="twin-chart-value">${percent}%</span><span class="twin-chart-track"><i style="height:${Math.max(percent, 4)}%"></i></span><small>${date}</small></div>`;
        }).join("")}</div>`
        : `<p class="twin-empty">${uiText("progressEmpty", "أكمل الاختبارات لعرض تطور الأداء.")}</p>`;

    twinErrors.innerHTML = repeatedMistakes.length
        ? `<ul class="twin-error-list">${repeatedMistakes.map((mistake) => `<li><strong>${mistake.lessonTitle}</strong><span>${uiText("questionNumber", "السؤال")} ${mistake.questionIndex + 1} · ${mistake.count} ${uiText("missedCount", "أخطاء")}</span></li>`).join("")}</ul>`
        : `<p class="twin-empty">${uiText("noRepeatedErrors", "لا توجد أخطاء متكررة حتى الآن.")}</p>`;

    twinTeachingStyle.innerHTML = bestStyle
        ? `<div class="twin-recommendation"><strong>${styleNames[bestStyle[0]]}</strong><p>${uiText("styleRecommendation", "أفضل أسلوب مبدئي حسب نتائج الاختبارات")}: ${Math.round(bestStyle[1].scores.reduce((sum, score) => sum + score, 0) / bestStyle[1].count)}% (${bestStyle[1].count} ${uiText("styleSample", "محاولات")}).</p></div><ul class="twin-style-list">${[...styleScores.entries()].map(([key, result]) => `<li>${styleNames[key]}<span>${Math.round(result.scores.reduce((sum, score) => sum + score, 0) / result.count)}% · ${result.count}</span></li>`).join("")}</ul>`
        : `<p class="twin-empty">${uiText("styleNotEnough", "نحتاج اختبارين على الأقل لكل أسلوب للمقارنة.")}</p>`;

    twinRetention.innerHTML = averageRecallChange === null
        ? `<p class="twin-empty">${uiText("retentionNotEnough", "أعد اختبار درس بعد 24 ساعة على الأقل لتقدير التذكر.")}</p>`
        : `<div class="twin-recommendation"><strong>${averageRecallChange > 0 ? uiText("retentionImproved", "تحسن") : averageRecallChange < 0 ? uiText("retentionDeclined", "انخفض") : uiText("retentionUnchanged", "لم يتغير")} ${Math.abs(averageRecallChange)}%</strong><p>${uiText("retentionChange", "تغير النتيجة عند إعادة الاختبار بعد 24 ساعة.")}</p></div>`;

    if (!profileStorageNotice.textContent) {
        profileStorageNotice.textContent = uiText(
            "dataLocalOnly",
        );
    }
}

// عرض الشاشة المطلوبة
function showView(viewElement) {
    [subjectsView, chaptersView, lessonsView, lessonDetailView, learningTwinView].forEach((v) =>
        v.classList.remove("active")
    );
    viewElement.classList.add("active");
    updateBreadcrumbAndContext();
}

function openLearningTwin() {
    renderLearningTwin();
    showView(learningTwinView);
}

function clearLessonVideo() {
    lessonVideo.pause();
    lessonVideo.removeAttribute("src");
    lessonVideo.load();
    lessonVideoWrapper.classList.add("hidden");
}

function updateBreadcrumbAndContext() {
    if (!currentSubject) {
        breadcrumb.textContent = uiText("allSubjects", "الرئيسية / كل المواد");
        chatContextLabel.textContent = uiText("contextAll", "عام - كل المنهج");
    } else if (currentSubject && !currentChapter) {
        const subjectTitle = courseText(currentSubject, "title");
        breadcrumb.textContent = isEnglish() ? `Home / ${subjectTitle}` : `الرئيسية / ${subjectTitle}`;
        chatContextLabel.textContent = subjectTitle;
    } else if (currentChapter && !currentLesson) {
        const subjectTitle = courseText(currentSubject, "title");
        const chapterTitle = courseText(currentChapter, "title");
        breadcrumb.textContent = isEnglish()
            ? `Home / ${subjectTitle} / ${chapterTitle}`
            : `الرئيسية / ${subjectTitle} / ${chapterTitle}`;
        chatContextLabel.textContent = `${subjectTitle} - ${chapterTitle}`;
    } else {
        const subjectTitle = courseText(currentSubject, "title");
        const chapterTitle = courseText(currentChapter, "title");
        const lessonTitle = courseText(currentLesson, "title");
        breadcrumb.textContent = isEnglish()
            ? `Home / ${subjectTitle} / ${chapterTitle} / ${lessonTitle}`
            : `الرئيسية / ${subjectTitle} / ${chapterTitle} / ${lessonTitle}`;
        chatContextLabel.textContent = `${subjectTitle} - ${chapterTitle} - ${lessonTitle}`;
    }
}

// 1. رسم المواد
function renderSubjects() {
    currentSubject = null;
    currentChapter = null;
    currentLesson = null;
    clearLessonVideo();
    subjectsGrid.innerHTML = "";

    COURSE_DATA.forEach((subject) => {
        const card = document.createElement("div");
        card.className = "card section-card";
        card.innerHTML = `
      <h3>${courseText(subject, "title")}</h3>
      <p>${courseText(subject, "description")}</p>
      <small class="item-count">${subject.chapters.length} ${isEnglish() ? "chapters" : "شابترات"}</small>
    `;
        card.onclick = () => openSubject(subject);
        subjectsGrid.appendChild(card);
    });

    showView(subjectsView);
}

// 2. فتح مادة وعرض شابتراتها
function openSubject(subject) {
    currentSubject = subject;
    currentChapter = null;
    currentLesson = null;
    clearLessonVideo();
    currentSubjectTitle.textContent = courseText(subject, "title");
    chaptersGrid.innerHTML = "";

    subject.chapters.forEach((chapter) => {
        const card = document.createElement("div");
        card.className = "card section-card";
        card.innerHTML = `
      <h3>${courseText(chapter, "title")}</h3>
      <p>${courseText(chapter, "description")}</p>
      <small class="item-count">${chapter.lessons.length} ${isEnglish() ? "lessons" : "دروس"}</small>
    `;
        card.onclick = () => openChapter(chapter);
        chaptersGrid.appendChild(card);
    });

    showView(chaptersView);
}

// 3. فتح شابتر وعرض دروسه
function openChapter(chapter) {
    currentChapter = chapter;
    currentLesson = null;
    clearLessonVideo();
    currentChapterTitle.textContent =
        `${courseText(currentSubject, "title")} / ${courseText(chapter, "title")}`;
    lessonsList.innerHTML = "";

    chapter.lessons.forEach((lesson) => {
        const item = document.createElement("div");
        item.className = "card lesson-item";
        item.innerHTML = `
      <div>
        <strong>${courseText(lesson, "title")}</strong>
        <p class="lesson-summary-text">${courseText(lesson, "summary")}</p>
      </div>
      <span class="btn btn-primary">${isEnglish() ? UI_TEXT.en.startLesson : "ابدأ الدرس"}</span>
    `;
        item.onclick = () => openLesson(lesson);
        lessonsList.appendChild(item);
    });

    showView(lessonsView);
}

// 4. فتح درس (فيديو + اختبار)
function openLesson(lesson, preserveQuizState = false) {
    currentLesson = lesson;
    if (!preserveQuizState) {
        quizStartedAt = 0;
        currentQuizAttemptId = null;
        document.getElementById("learningStyleFeedback").classList.add("hidden");
        document.getElementById("retakeQuizBtn").classList.add("hidden");
    }
    currentLessonTitle.textContent = courseText(lesson, "title");
    clearLessonVideo();
    if (lesson.video) {
        lessonVideo.src = lesson.video;
        lessonVideo.load();
        lessonVideoWrapper.classList.remove("hidden");
    }
    lessonDescription.textContent = courseText(lesson, "summary");
    quizResult.textContent = "";
    document.getElementById("quizPanel").classList.add("hidden");
    document.getElementById("quizContainer").innerHTML = "";
    renderQuiz(lesson.quiz);
    showView(lessonDetailView);
}

function renderQuiz(quizItems) {
    quizContainer.innerHTML = "";
    quizItems.forEach((item, qIndex) => {
        const div = document.createElement("div");
        div.className = "quiz-question";
        const questionText = isEnglish() ? item.qEn || item.q : item.q;
        const options = item.options.map((option, index) =>
            isEnglish() ? item.optionsEn?.[index] || option : option
        );
        const localizedOptionsHtml = options
            .map(
                (option, optionIndex) => `
        <label class="quiz-option">
          <input type="radio" name="q_${qIndex}" value="${optionIndex}" />
          ${option}
        </label>
      `
            )
            .join("");
        div.innerHTML = `<p>${qIndex + 1}. ${questionText}</p>${localizedOptionsHtml}`;
        quizContainer.appendChild(div);
    });
}

document.getElementById("submitQuizBtn").onclick = () => {
    if (!currentLesson) return;
    const questions = Array.from(quizContainer.querySelectorAll(".quiz-question"));
    const unansweredQuestions = questions.filter(
        (_, questionIndex) =>
            !quizContainer.querySelector(`input[name="q_${questionIndex}"]:checked`)
    );
    questions.forEach((question) => question.classList.remove("unanswered"));

    if (unansweredQuestions.length) {
        unansweredQuestions.forEach((question) => {
            question.classList.add("unanswered");
            question.querySelectorAll("input").forEach((input) => {
                input.setAttribute("aria-invalid", "true");
            });
        });
        quizResult.classList.add("validation-error");
        quizResult.style.color = "var(--danger-text)";
        quizResult.textContent = uiText(
            "answerAllQuestions",
            "من فضلك أجب عن جميع الأسئلة قبل عرض النتيجة."
        );
        const firstUnansweredInput = unansweredQuestions[0].querySelector("input");
        unansweredQuestions[0].scrollIntoView({ behavior: "smooth", block: "center" });
        firstUnansweredInput.focus({ preventScroll: true });
        return;
    }

    quizResult.classList.remove("validation-error");
    quizResult.style.color = "";
    let score = 0;
    const mistakes = [];
    currentLesson.quiz.forEach((item, qIndex) => {
        const selected = document.querySelector(`input[name="q_${qIndex}"]:checked`);
        const question = questions[qIndex];
        const oldAnswer = question.querySelector(".quiz-answer");
        if (oldAnswer) oldAnswer.remove();

        if (Number(selected.value) === item.answer) {
            score++;
        } else {
            mistakes.push(qIndex);
        }

        const answerDiv = document.createElement("div");
        answerDiv.className = "quiz-answer";
        const answerIcon = document.createElement("span");
        answerIcon.className = "quiz-answer-icon";
        answerIcon.setAttribute("aria-hidden", "true");
        const answerContent = document.createElement("div");
        answerContent.className = "quiz-answer-content";
        const answerStatus = document.createElement("strong");
        answerContent.appendChild(answerStatus);

        if (selected && Number(selected.value) === item.answer) {
            answerDiv.classList.add("correct");
            answerIcon.textContent = "✓";
            answerStatus.textContent = uiText("correct", "إجابة صحيحة");
            const explanation = isEnglish()
                ? item.explanationEn || item.optionsEn?.[item.answer] || item.options[item.answer]
                : item.explanation || item.options[item.answer];
            const explanationText = document.createElement("p");
            explanationText.textContent = explanation;
            answerContent.appendChild(explanationText);
        } else {
            answerDiv.classList.add("wrong");
            answerIcon.textContent = "×";
            answerStatus.textContent = uiText("incorrect", "إجابة غير صحيحة");
            const selectedText = selected
                ? (isEnglish()
                    ? item.optionsEn?.[Number(selected.value)] || item.options[Number(selected.value)]
                    : item.options[Number(selected.value)]
                )
                : "";
            const correctAnswer = isEnglish()
                ? item.optionsEn?.[item.answer] || item.options[item.answer]
                : item.options[item.answer];
            const explanation = isEnglish()
                ? item.explanationEn || item.explanation
                : item.explanation;
            const yourAnswerLine = document.createElement("p");
            yourAnswerLine.className = "quiz-answer-your-answer";
            yourAnswerLine.textContent = `${uiText("yourAnswer", "إجابتك")}: ${selectedText}`;
            const correctAnswerLine = document.createElement("p");
            correctAnswerLine.className = "quiz-answer-correct-answer";
            correctAnswerLine.textContent = `${uiText("correctAnswer", "الإجابة الصحيحة")}: ${correctAnswer}`;
            answerContent.append(yourAnswerLine, correctAnswerLine);
            if (explanation && explanation !== correctAnswer) {
                const explanationText = document.createElement("p");
                explanationText.className = "quiz-answer-explanation";
                explanationText.textContent = explanation;
                answerContent.appendChild(explanationText);
            }
        }
        answerDiv.append(answerIcon, answerContent);
        question.classList.add("reviewed");
        question.querySelectorAll("input").forEach((input) => {
            input.disabled = true;
        });
        question.appendChild(answerDiv);
    });

    const percentage = Math.round((score / currentLesson.quiz.length) * 100);
    const previousAttempt = learningHistory.find(
        (attempt) => attempt.id === currentQuizAttemptId
    );
    if (!currentQuizAttemptId) {
        currentQuizAttemptId = `${Date.now()}-${currentLesson.id}`;
    }
    const attempt = {
        id: currentQuizAttemptId,
        submittedAt: previousAttempt?.submittedAt || Date.now(),
        durationMs: previousAttempt?.durationMs ||
            Math.max(0, Date.now() - (quizStartedAt || Date.now())),
        subjectId: currentSubject.id,
        subjectTitle: currentSubject.title,
        subjectTitleEn: currentSubject.titleEn,
        chapterId: currentChapter.id,
        chapterTitle: currentChapter.title,
        chapterTitleEn: currentChapter.titleEn,
        lessonId: currentLesson.id,
        lessonTitle: currentLesson.title,
        lessonTitleEn: currentLesson.titleEn,
        score,
        total: currentLesson.quiz.length,
        mistakes,
        learningStyle: previousAttempt?.learningStyle || null,
    };
    const existingAttemptIndex = learningHistory.findIndex(
        (entry) => entry.id === currentQuizAttemptId
    );
    if (existingAttemptIndex >= 0) {
        learningHistory[existingAttemptIndex] = attempt;
    } else {
        learningHistory.push(attempt);
        learningHistory = learningHistory.slice(-300);
    }
    saveLearningHistory();

    let evaluation = uiText("review", "تحتاج إلى مراجعة الدرس مرة أخرى.");
    if (percentage >= 90) evaluation = uiText("excellent", "ممتاز! فهمك للدرس قوي جداً.");
    else if (percentage >= 70) evaluation = uiText("veryGood", "جيد جداً! راجع الأخطاء القليلة.");
    else if (percentage >= 50) evaluation = uiText("good", "جيد، لكن يحتاج المزيد من المراجعة.");

    quizResult.style.color =
        percentage >= 70 ? "var(--success-text)" : "var(--danger-text)";
    quizResult.textContent = isEnglish()
        ? `${UI_TEXT.en.score}: ${score} / ${currentLesson.quiz.length} (${percentage}%) — ${evaluation}`
        : `نتيجتك: ${score} من ${currentLesson.quiz.length} (${percentage}%) — ${evaluation}`;
    document.getElementById("retakeQuizBtn").classList.remove("hidden");
    document.getElementById("learningStyleFeedback").classList.remove("hidden");
};

function resetQuizForAttempt() {
    quizStartedAt = Date.now();
    currentQuizAttemptId = null;
    quizContainer.querySelectorAll(".quiz-question").forEach((question) => {
        question.classList.remove("unanswered", "reviewed");
        question.querySelectorAll("input").forEach((input) => {
            input.checked = false;
            input.disabled = false;
            input.removeAttribute("aria-invalid");
        });
    });
    quizContainer.querySelectorAll(".quiz-answer").forEach((answer) => answer.remove());
    document.querySelectorAll(".learning-style-option").forEach((button) => {
        button.classList.remove("selected");
    });
    document.getElementById("learningStyleFeedback").classList.add("hidden");
    document.getElementById("retakeQuizBtn").classList.add("hidden");
    quizResult.classList.remove("validation-error");
    quizResult.style.color = "";
    quizResult.textContent = "";
}

document.getElementById("startQuizBtn").onclick = () => {
    if (!currentLesson) return;
    resetQuizForAttempt();
    document.getElementById("quizPanel").classList.remove("hidden");
};

document.getElementById("retakeQuizBtn").onclick = () => {
    if (!currentLesson) return;
    resetQuizForAttempt();
    quizContainer.scrollIntoView({ behavior: "smooth", block: "start" });
};

quizContainer.addEventListener("change", (event) => {
    if (!(event.target instanceof HTMLInputElement)) return;
    const question = event.target.closest(".quiz-question");
    question?.classList.remove("unanswered");
    question?.querySelectorAll("input").forEach((input) => {
        input.removeAttribute("aria-invalid");
    });

    if (
        quizResult.classList.contains("validation-error") &&
        !quizContainer.querySelector(".quiz-question.unanswered")
    ) {
        quizResult.classList.remove("validation-error");
        quizResult.style.color = "";
        quizResult.textContent = "";
    }
});

// أزرار الرجوع
document.getElementById("homeBtn").onclick = renderSubjects;
document.getElementById("backToSubjectsBtn").onclick = renderSubjects;
document.getElementById("backToChaptersBtn").onclick = () => {
    if (currentSubject) openSubject(currentSubject);
};
document.getElementById("backToLessonsBtn").onclick = () => {
    if (currentChapter) openChapter(currentChapter);
};
document.getElementById("learningTwinBtn").onclick = openLearningTwin;
document.getElementById("backFromTwinBtn").onclick = renderSubjects;

document.querySelectorAll(".learning-style-option").forEach((button) => {
    button.addEventListener("click", () => {
        if (!currentQuizAttemptId) return;
        const attempt = learningHistory.find((entry) => entry.id === currentQuizAttemptId);
        if (!attempt) return;

        attempt.learningStyle = button.dataset.learningStyle;
        document.querySelectorAll(".learning-style-option").forEach((option) => {
            option.classList.toggle("selected", option === button);
        });
        saveLearningHistory();
    });
});

// document.getElementById("clearLearningDataBtn").onclick = () => {
//     const confirmed = window.confirm(
//         uiText(
//             "deleteConfirm",
//         )
//     );
//     if (!confirmed) return;

//     try {
//         localStorage.removeItem(LEARNING_HISTORY_KEY);
//         learningHistory = [];
//         currentQuizAttemptId = null;
//         profileStorageNotice.textContent = uiText(
//             "dataLocalOnly",
//         );
//         renderLearningTwin();
//     } catch (error) {
//         console.error("Could not clear the local learning profile.", error);
//         profileStorageNotice.textContent = uiText(
//             "dataSaveFailed",
//             "تعذر مسح بيانات التعلم من هذا المتصفح."
//         );
//     }
// };

document.getElementById("languageToggleBtn").onclick = () => {
    const twinIsOpen = learningTwinView.classList.contains("active");
    const selectedAnswers = Array.from(
        document.querySelectorAll(".quiz-question input:checked"),
        (input) => [input.name, input.value]
    );
    const quizIsVisible = !document.getElementById("quizPanel").classList.contains("hidden");
    const quizWasSubmitted = Boolean(quizResult.textContent);

    currentLanguage = isEnglish() ? "ar" : "en";
    localStorage.setItem("edu-platform-language", currentLanguage);
    applyLanguage();

    if (currentLesson) {
        openLesson(currentLesson, true);
        if (quizIsVisible) {
            document.getElementById("quizPanel").classList.remove("hidden");
        }
        selectedAnswers.forEach(([name, value]) => {
            const answer = document.querySelector(
                `input[name="${name}"][value="${value}"]`
            );
            if (answer) answer.checked = true;
        });
        if (quizWasSubmitted) document.getElementById("submitQuizBtn").click();
    } else if (currentChapter) {
        openChapter(currentChapter);
    } else if (currentSubject) {
        openSubject(currentSubject);
    } else if (twinIsOpen) {
        renderLearningTwin();
        showView(learningTwinView);
    } else {
        renderSubjects();
    }
};

// --- منطق الشات وربطه بـ n8n ---
const chatWidget = document.getElementById("chatWidget");
const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const fullscreenChatBtn = document.getElementById("fullscreenChatBtn");

document.getElementById("chatToggleBtn").onclick = () => {
    chatWidget.classList.toggle("hidden");
    if (!chatWidget.classList.contains("hidden")) chatInput.focus();
};

document.getElementById("closeChatBtn").onclick = () => {
    chatWidget.classList.add("hidden");
};

fullscreenChatBtn.onclick = () => {
    const isFullscreen = chatWidget.classList.toggle("fullscreen");
    fullscreenChatBtn.textContent = isFullscreen ? "❐" : "⛶";
    fullscreenChatBtn.title = isFullscreen
        ? uiText("exitFullscreen", "تصغير الشاشة")
        : uiText("fullscreen", "ملء الشاشة");
    fullscreenChatBtn.setAttribute(
        "aria-label",
        fullscreenChatBtn.title
    );
};

function appendMessage(text, sender) {
    const div = document.createElement("div");
    div.className = `msg ${sender}`;
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return div;
}

chatForm.onsubmit = async (e) => {
    e.preventDefault();
    const question = chatInput.value.trim();
    if (!question) return;

    appendMessage(question, "user");
    chatInput.value = "";

    if (!N8N_WEBHOOK_URL || N8N_WEBHOOK_URL === "YOUR_N8N_WEBHOOK_URL_HERE") {
        appendMessage(
            isEnglish()
                ? UI_TEXT.en.chatConfigError
                : "⚠️ من فضلك ضع رابط الـ Webhook أولاً في ملف app.js.",
            "bot"
        );
        return;
    }

    const loadingMsg = appendMessage(
        uiText("chatLoading", "جاري البحث في المنهج..."),
        "bot"
    );

    try {
        const response = await fetch(N8N_WEBHOOK_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                question: question,
                subject: currentSubject ? courseText(currentSubject, "title") : uiText("contextAll", "عام"),
                chapter: currentChapter ? courseText(currentChapter, "title") : uiText("contextUnknown", "غير محدد"),
                lesson: currentLesson ? courseText(currentLesson, "title") : uiText("contextUnknown", "غير محدد"),
            }),
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        loadingMsg.textContent =
            data.reply || data.output || uiText("chatNoReply", "لم يتم استلام نص واضح من المساعد.");
    } catch (err) {
        loadingMsg.textContent =
            uiText(
                "chatConnectionError",
                "تعذر الاتصال بالمساعد الذكي. تأكد من تفعيل الـ Workflow في n8n وإعداد CORS."
            );
        console.error(err);
    }
};

// تشغيل الصفحة الرئيسية
applyLanguage();
renderSubjects();