import { createSlice } from "@reduxjs/toolkit";

const dummyExams = [
  {
    id: 1,
    title: "বাংলা সাহিত্য",
    titleEn: "Bangla Literature",
    description: "বাংলা সাহিত্যের মূল ধারা ও বিখ্যাত সাহিত্যিকদের উপর পরীক্ষা",
    duration: 15,
    totalQuestions: 5,
    category: "সাহিত্য",
    difficulty: "মধ্যম",
    questions: [
      {
        id: 1,
        question: "রবীন্দ্রনাথ ঠাকুর কত সালে নোবেল পুরস্কার পান?",
        options: ["১৯১১", "১৯১৩", "১৯১৫", "১৯১৭"],
        correct: 1,
      },
      {
        id: 2,
        question: "'আমার সোনার বাংলা' গানটি কে রচনা করেছেন?",
        options: ["কাজী নজরুল ইসলাম", "জীবনানন্দ দাশ", "রবীন্দ্রনাথ ঠাকুর", "মাইকেল মধুসূদন দত্ত"],
        correct: 2,
      },
      {
        id: 3,
        question: "কাজী নজরুল ইসলামকে কী বলা হয়?",
        options: ["বিশ্বকবি", "বিদ্রোহী কবি", "পল্লীকবি", "ছন্দের জাদুকর"],
        correct: 1,
      },
      {
        id: 4,
        question: "'পদ্মানদীর মাঝি' উপন্যাসটির রচয়িতা কে?",
        options: ["শরৎচন্দ্র চট্টোপাধ্যায়", "বঙ্কিমচন্দ্র চট্টোপাধ্যায়", "মানিক বন্দ্যোপাধ্যায়", "তারাশঙ্কর বন্দ্যোপাধ্যায়"],
        correct: 2,
      },
      {
        id: 5,
        question: "মাইকেল মধুসূদন দত্তের বিখ্যাত মহাকাব্যের নাম কী?",
        options: ["মেঘনাদবধ কাব্য", "বীরাঙ্গনা", "তিলোত্তমাসম্ভব", "ব্রজাঙ্গনা"],
        correct: 0,
      },
    ],
  },
  {
    id: 2,
    title: "সাধারণ বিজ্ঞান",
    titleEn: "General Science",
    description: "পদার্থ, রসায়ন ও জীববিজ্ঞানের মৌলিক বিষয়াবলীর উপর পরীক্ষা",
    duration: 20,
    totalQuestions: 5,
    category: "বিজ্ঞান",
    difficulty: "সহজ",
    questions: [
      {
        id: 1,
        question: "পানির রাসায়নিক সূত্র কী?",
        options: ["H₂O₂", "HO", "H₂O", "H₃O"],
        correct: 2,
      },
      {
        id: 2,
        question: "আলোর গতি প্রতি সেকেন্ডে কত কিলোমিটার?",
        options: ["২ লক্ষ কিমি", "৩ লক্ষ কিমি", "৪ লক্ষ কিমি", "১ লক্ষ কিমি"],
        correct: 1,
      },
      {
        id: 3,
        question: "মানবদেহে কতটি হাড় আছে?",
        options: ["২০৪", "২০৬", "২০৮", "২১০"],
        correct: 1,
      },
      {
        id: 4,
        question: "সালোকসংশ্লেষণে উদ্ভিদ কোন গ্যাস গ্রহণ করে?",
        options: ["অক্সিজেন", "নাইট্রোজেন", "কার্বন ডাই-অক্সাইড", "হাইড্রোজেন"],
        correct: 2,
      },
      {
        id: 5,
        question: "কোন ভিটামিনের অভাবে রিকেট রোগ হয়?",
        options: ["ভিটামিন A", "ভিটামিন B", "ভিটামিন C", "ভিটামিন D"],
        correct: 3,
      },
    ],
  },
  {
    id: 3,
    title: "বাংলাদেশের ইতিহাস",
    titleEn: "History of Bangladesh",
    description: "মুক্তিযুদ্ধ ও বাংলাদেশের ইতিহাস সম্পর্কিত গুরুত্বপূর্ণ প্রশ্নাবলী",
    duration: 25,
    totalQuestions: 5,
    category: "ইতিহাস",
    difficulty: "কঠিন",
    questions: [
      {
        id: 1,
        question: "বাংলাদেশ কত তারিখে স্বাধীনতা লাভ করে?",
        options: ["২৬ মার্চ ১৯৭১", "১৬ ডিসেম্বর ১৯৭১", "৭ মার্চ ১৯৭১", "১৭ এপ্রিল ১৯৭১"],
        correct: 1,
      },
      {
        id: 2,
        question: "বঙ্গবন্ধু শেখ মুজিবুর রহমান কত তারিখে ঐতিহাসিক ৭ই মার্চের ভাষণ দেন?",
        options: ["১৯৭০ সালে", "১৯৭১ সালের ৭ই মার্চ", "১৯৭২ সালে", "১৯৬৯ সালে"],
        correct: 1,
      },
      {
        id: 3,
        question: "মুক্তিযুদ্ধে কতটি সেক্টরে বাংলাদেশকে ভাগ করা হয়েছিল?",
        options: ["৯টি", "১০টি", "১১টি", "১২টি"],
        correct: 2,
      },
      {
        id: 4,
        question: "বাংলাদেশের প্রথম রাষ্ট্রপতি কে ছিলেন?",
        options: ["শেখ মুজিবুর রহমান", "তাজউদ্দীন আহমদ", "সৈয়দ নজরুল ইসলাম", "এম. মনসুর আলী"],
        correct: 0,
      },
      {
        id: 5,
        question: "ভাষা আন্দোলন কত সালে হয়েছিল?",
        options: ["১৯৪৮", "১৯৫০", "১৯৫২", "১৯৫৪"],
        correct: 2,
      },
    ],
  },
];

const examSlice = createSlice({
  name: "exam",
  initialState: {
    exams: dummyExams,
    results: [],
    currentExam: null,
  },
  reducers: {
    setCurrentExam: (state, action) => {
      state.currentExam = action.payload;
    },
    submitExamResult: (state, action) => {
      state.results.push(action.payload);
    },
    clearCurrentExam: (state) => {
      state.currentExam = null;
    },
  },
});

export const { setCurrentExam, submitExamResult, clearCurrentExam } = examSlice.actions;
export default examSlice.reducer;
