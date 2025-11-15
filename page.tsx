"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import "./jobs.css";
import { title } from "process";

// أسئلة الشرطة كما في الكود الأصلي
const policeQuestions = [
  "اسم شخصيتك :",
  "تاريخ ميلادك :",
  "الرقم الوطني :",
  "كوبي ايدي الديسكورد الخاص بك :",
  "في حال رؤيتك لشخص يسرع بمركبته في جنوب لوس سانتوس وكان عددهم داخل المركبة 3 أشخاص ماذا ستفعل ؟ (بالتفصيل الممل)",
  "في حال رؤيتك لمشاجرة بين مواطنين أمام الحجز ماهو الاجراء المتخذ ؟ (بالتفصيل الممل)",
  "متى يحق لك استخدام السلاح الثقيل والسلاح الخفيف ومتى يحق لك استخدام التيزر ؟",
  "اذكر لنا الخطوات المتخذة قبل مباشرتك للميدان وقبل تسجيل دخولك ؟",
  "في حال رؤيتك لمواطن داخل قسم الشرطة ماهو تصرفك ؟ (ماعدا الاستقبال)",
  "في حال رؤيتك لمواطن يترصد لرجال الأمن ماذا ستفعل ؟ (بالتفصيل الممل)",
  "انت ووحدة عسكرية أخرى معك قمتم بمطاردة على الأقدام لمواطن قام بعمل جنائي وكان وقتها أعزل وكان يتواصل بالراديو مع أشخاص لمساعدته دخل الشخص إلى منطقة سكنية وصادفتم 4 أشخاص مسلحين ماذا ستفعل حينها (بالتفصيل الممل) ؟",
  "تم توجيهك من مركز العمليات لموقع إطلاق نار فوراً وصولك للموقع تبين لك وجود عدد أشخاص كبير ماهو تصرفك ؟ (بالتفصيل الممل)",
  "عند قبضك على أحد المتهمين وقام بالتلفظ عليك .. ماذا ستفعل ؟",
  "اذكر الخطوات المتخذة لمتهم تم القبض عليه قبل إرساله للسجن",
  "في حال توجه إليك مواطن وكان هدفه (الاستهبال - تقديم بلاغ) ماذا ستفعل ؟",
  "ماهي الرتبة التي يجب عليك صرف التحية العسكرية لها ومتى يمنع صرف التحية العسكرية؟",
  "لو كنت برتبة وكيل رقيب وحصلت مشكلة بينك وبين عسكري آخر برتبة رقيب ما هو تصرفك ؟ (بالتفصيل الممل)",
  "في حال إعطاءك أمر عسكري من رتبة أعلى منك وكان قرار خاطئ في وجهة نظرك .. ماذا ستفعل ؟",
  "اذكر تسلسل أهمية الحالات التالية بالترتيب (سرقة بقالة - إسقاط عسكري - سرقة بنك) ؟",
];
const ambulancestions = [
  "اسم شخصيتك :",
"العمر (الحقيقي) :",
"الرقم الوطني :" ,
"كوبي (ID) الديسكورد :" ,
"ما معنى مصطلح (EMS)؟",
"ما الهدف الأساسي من خدمات الطوارئ الطبية؟",
"ما المهام الرئيسة التي يقوم بها المسعف في الميدان؟",
"ما الخطوات التي يجب اتباعها عند الوصول إلى موقع الحادث؟",
"ما هي أولويات الحالات؟",
"ما الحالات التي يمكن إنعاش المواطن فيها خارج المستشفى؟",
"ما الحالات التي يجب أن تُعالج داخل المستشفى؟",
"ماذا ستفعل إذا أمرك ضابط بعدم إنعاش مجرم؟",
"ماذا ستفعل إذا وصلت إلى مكان يوجد فيه عدد كبير من الأشخاص المغمى عليهم وهناك أشخاص يحملون أسلحة؟",
"ماذا ستفعل إذا اتصل بك شخص أثناء قيامك بإنعاش مريض وطلب منك الذهاب إليه، ثم بعد قليل اتصل بك مجددًا مستعجلاً ومسيئًا لك ولمهنتك؟",
"ماذا ستفعل إذا تحدث إليك شخص مغمى عليه؟",
"ماذا ستفعل إذا عاملك أحد العسكريين بطريقة سيئة؟",
"ماذا ستفعل إذا ذهبت إلى حالة ووجدت فيها عسكريين مغمى عليهم، وأثناء تعاملك معهم بدأ إطلاق نار؟ "
];
const justiceQuestions = [
    "1- الإسم الخاص بك ",
    "2- عمرك الحقيقي يشترط ان يكون العمر (+17)",
    "3- خبرتك في العدل (اذكرها بالتفصيل )",
    "4- ساعات تفاعلك داخل السيرفر ",
    "5- كيف تستلم القضية من المواطن وترفعها للمحكمة ",
    "6- ما هي المتطلبات التي تطلبها من المواطن اثناء استلامك القضية "
 ];

const jobs = [
  {
    key: "police",
    title: "الشرطة",
    logo: "/police-logo.png",
    requirements: [
      "1- العمر 18 سنه فما فوق",
      "2- المايك جودته ممتازه وغير مزعج",
      "3- ان تكون شخصية الوظائف الحكومية وان لا يكون بها اي سجل اجرامي",
      "4- احضار > راديو + جوال + اكلك + شربك > خلال الدورة والحصص",
      "5- ملامح وجة الشخصية كاملاً يجب تغييره لوجه مميز * مهم جداً - سيتم رفض الكثير لهذا السبب",
      "6- اولاً التقديم الالكتروني عن طريق موقع بيرفكت ! وبعد ذلك القبول المبدئي وجوب تواجدك بالبس الرسمي ( جاكيت & كرفته الخ ... ) في قسم الشرطة",
      "7- تقمص شخصيتك كرجل امن ممتاز والحوارات مع المواطنين بشكل ممتاز",
      "8- الجديه وعدم الضحك و الاستهبال في التقديم قد يعرضك بلاك ليست من الشرطة",
      "9- يحق ادارة الشرطة بالرفض بسبب اكتفاء الذاتي بالتقديمات",
      "10- يمنع الاسماء الغير واقعيه و اسماء الشخصيات المعروفه او المكرره يجب ان تكون اسماء محترمه و تكون لائق للشرطة",
      "11- اي خطأ منك اثناء التقديم سيتم رفضك بشكل مباشرة ولا يحق لك تعديل اي سؤال في التقديم الذي تم تقديمه من قبلك وانت مسؤول عن بياناتك بشكل كامل",
      "تــنــبــيــه مــهــم - يرجى فتح تذكرة شرطة لاستكمال القبول الشروط قابله للتعديل في اي وقت يمنع الاسماء الغير واقعيه و اسماء الشخصيات المعروفه او المكرره يجب ان تكون اسماء محترمه ويمنع تشابه الاسماء تحمل عائله وحده او اسم الاب مشابه"
    ]
  },
  {
    key: "ambulance",
    title: "الإسعاف",
    logo: "/ambulance-logo.png",
    requirements: [
      "1- العمر 17 سنه فما فوق",
      "2- المايك جودته ممتازه وغير مزعج",
      "3- الشخص يكون عاقل و محترم ",
      "4- عدم وجود في سجلك اي شي اجرامي ا وسمعه وحشه ",
      "5- الاسم لازم يكون محترم ميكونش في اي لفظ خارج ",
      "6- اي خطأ منك اثناء التقديم سيتم رفضك بشكل مباشرة ولا يحق لك تعديل اي سؤال في التقديم الذي تم تقديمه من قبلك وانت مسؤول عن بياناتك بشكل كامل",
      "تــنــبــيــه مــهــم - يرجى فتح تذكرة تقديم صحة لاستكمال التقديم"
    ]
  },
  {
    key: "justice",
    title: "العدل",
    logo: "/justice-logo.png",
    requirements: [
      " أن يكون المتقدم  لا يقل عمره عن 18 سنة ",
      "ان يكون المتقجم على درياة بقوانين العدل بالكامل ",
      "ان يكون المتقدم يمتلك خبرة في العدل  سواء ك محامي او قاضي ",
      " ان يكون المتقدم لا يقدم من اجل التخريب  او الخيانة ",
      " ان يكون المتقدم لا يمتلك سجل اجرامي ولا ليس عليه اي قضية "
      ]
 }
];

 function sanitize(value: string) {
  const forbidden = /(\||;|`|\$|&|>|<|\\|\/|--|sudo|rm|ssh|cmd|<script>|\b(alert|onerror|onload)\b)/gi;
  return value.replace(forbidden, "");
 }

export default function JobsPage() {
  const [isApplyOpen, setIsApplyOpen] = useState(true);
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [showReqCard, setShowReqCard] = useState(false);
  const [showPoliceQuestions, setShowPoliceQuestions] = useState(false);
  const [answers, setAnswers] = useState<string[]>(Array(policeQuestions.length).fill(""));

  // **التعديل الوحيد هنا:**
  useEffect(() => {
    fetch("https://perfect-back-end2.onrender.com/api/police-open") // https://perfect-back-end2.onrender.com/api/police-open //
      .then(res => res.json())
      .then(data => setIsApplyOpen(data.open))
      .catch(() => setIsApplyOpen(true));
  }, []);

  // **والتعديل الوحيد هنا:**
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await fetch("https://perfect-back-end2.onrender.com/api/submit-police", {  // https://perfect-back-end2.onrender.com/api/submit-police //
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers }),
    });
    alert("تم إرسال الإجابات بنجاح!");
    setShowPoliceQuestions(false);
    setSelectedJob(null);
    setAnswers(Array(policeQuestions.length).fill(""));
  };

  const handleAnswerChange = (idx: number, value: string) => {
    setAnswers(prev => {
      const copy = [...prev];
      copy[idx] = sanitize(value);
      return copy;
    });
  };

  return (
    <div className="jobsPageContainer">
      <div className="jobsHeader">
        <Link href="/" className="jobsLogoLink">
          <img src="/logo.jpg" alt="اللوجو" className="jobsLogoCenter" />
        </Link>
        <h1 className="jobsHeaderTitle">التقديم على الوظائف الحكومية</h1>
      </div>
      <div className="jobsCardsBox">
        {jobs.map(job => (
          <div key={job.key} className="jobsCard">
            <img src={job.logo} alt={job.title + " logo"} className="jobsCardLogo" />
            <div className="jobsCardTitle">{job.title}</div>
            <button
              className="jobsCardBtn"
              disabled={job.key === "police" && !isApplyOpen}
              style={
                job.key === "police" && !isApplyOpen
                  ? { background: "#bbaec8", color: "#fff", cursor: "not-allowed" }
                  : {}
              }
              onClick={() => {
                if (job.key !== "police" || isApplyOpen) {
                  setSelectedJob(job.key);
                  setShowReqCard(true);
                }
              }}
            >
              {job.key === "police"
                ? isApplyOpen
                  ? `التقديم على ${job.title}`
                  : "التقديم مغلق حالياً"
                : `التقديم على ${job.title}`}
              <span className="jobsCardArrow">→</span>
            </button>
          </div>
        ))}
      </div>
      {showReqCard && selectedJob && (
        <div className="jobsModalOverlay">
          <div className="jobsModalBox" style={{ maxHeight: "97vh" }}>
            <button
              className="jobsCloseModal"
              onClick={() => {
                setSelectedJob(null);
                setShowReqCard(false);
              }}
              title="إغلاق"
            >×</button>
            <h3 className="jobsModalTitle">
              شروط التقديم على {jobs.find(j => j.key === selectedJob)?.title}
            </h3>
            <ul className="jobsModalReqList">
              {jobs.find(j => j.key === selectedJob)?.requirements.map((req, idx) => (
                <li key={idx}>{req}</li>
              ))}
            </ul>
            {selectedJob === "police" && (
              <button
                className="jobsModalOkBtn"
                onClick={() => {
                  setShowPoliceQuestions(true);
                  setShowReqCard(false);
                }}
              >موافق</button>
            )}
            {selectedJob !== "police" && (
              <button
                className="jobsModalOkBtn"
                onClick={() => {
                  setSelectedJob(null);
                  setShowReqCard(false);
                }}
              >موافق</button>
            )}
          </div>
        </div>
      )}
      {showPoliceQuestions && (
        <div className="jobsModalOverlay">
          <div className="jobsModalBox" style={{
            background: "linear-gradient(135deg, #2c007cff 15%, #42007c 100%)",
            color: "#fff",
            minWidth: 330, maxWidth: 690, width: "94vw", maxHeight: "95vh", overflowY: "auto"
          }}>
            <button className="jobsCloseModal"
              style={{ background: "#fff", color: "#2c0674ff" }}
              onClick={() => {
                setShowPoliceQuestions(false);
                setSelectedJob(null);
                setShowReqCard(false);
                setAnswers(Array(policeQuestions.length).fill(""));
              }}
              title="إغلاق"
            >×</button>
            <h3 className="jobsModalTitle" style={{ color: "#fff" }}>
              استبيان القبول لوظيفة الشرطة
            </h3>
            <form style={{
              display: "flex",
              flexDirection: "column",
              gap: 16
            }} onSubmit={handleSubmit}>
              {policeQuestions.map((q, idx) => (
                <div key={idx} style={{ marginBottom: 9 }}>
                  <div style={{ fontWeight: "bold", color: "#fff", marginBottom: 4 }}>{q}</div>
                  <textarea
                    style={{
                      width: "100%",
                      minHeight: 42,
                      maxHeight: 180,
                      fontSize: 16,
                      borderRadius: 8,
                      padding: "10px 13px",
                      background: "#fff",
                      color: "#42007c",
                      border: "none",
                      boxShadow: "0 2px 16px #2d1a6333",
                      resize: "vertical",
                      outline: "none",
                      direction: "rtl",
                      textAlign: "right"
                    }}
                    dir="rtl"
                    required
                    value={answers[idx]}
                    onChange={e => handleAnswerChange(idx, e.target.value)}
                    placeholder="اجابتك هنا... "
                  />
                </div>
              ))}
              <button className="jobsModalOkBtn" type="submit">
                إرسال الإجابات
              </button>
              <div style={{ fontSize: 15, color: "#fff", marginTop: 3, textAlign: "center", opacity: 0.77 }}>
                فالك التوفيق والقبول يا غالي 🎉
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
