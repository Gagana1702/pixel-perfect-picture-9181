export type Language = "kn" | "hi" | "en" | "ta" | "te";

export interface AppCopy {
  tagline: string;
  welcomeTitle: string;
  welcomeBody: string;
  chooseLanguage: string;
  startSpeaking: string;
  manualEntry: string;
  dashboard: string;
  history: string;
  newRecord: string;
  overview: string;
  totalDays: string;
  totalHours: string;
  earned: string;
  received: string;
  pending: string;
  thisMonth: string;
  monthlySummary: string;
  saved: string;
  sampleData: string;
  clearSamples: string;
  clearSamplesPrompt: string;
  confirmClear: string;
  noRecords: string;
  recentWork: string;
  viewAll: string;
  recordWork: string;
  workHint: string;
  voiceTitle: string;
  voiceHint: string;
  speak: string;
  statusListening: string;
  statusSpeaking: string;
  statusProcessing: string;
  yourTranscript: string;
  editDetails: string;
  saveRecord: string;
  cancel: string;
  date: string;
  hoursWorked: string;
  wagesEarned: string;
  paymentReceived: string;
  submit: string;
  validation: string;
  delete: string;
  confirmDelete: string;
  keepRecord: string;
  deletePrompt: string;
  noHistory: string;
  offline: string;
  storageUnavailable: string;
  micDenied: string;
  unsupported: string;
  repeat: string;
  hoursPrompt: string;
  earnedPrompt: string;
  receivedPrompt: string;
  reviewPrompt: string;
  languageNames: string;
}

export const LANGUAGE_OPTIONS: { value: Language; label: string }[] = [
  { value: "kn", label: "ಕನ್ನಡ" },
  { value: "hi", label: "हिन्दी" },
  { value: "en", label: "English" },
  { value: "ta", label: "தமிழ்" },
  { value: "te", label: "తెలుగు" },
];

export const SPEECH_LOCALES: Record<Language, string> = {
  kn: "kn-IN",
  hi: "hi-IN",
  en: "en-IN",
  ta: "ta-IN",
  te: "te-IN",
};

export function isLanguage(value: unknown): value is Language {
  return value === "kn" || value === "hi" || value === "en" || value === "ta" || value === "te";
}

export const APP_COPY: Record<Language, AppCopy> = {
  en: {
    tagline: "Your voice. Your hours. Your wages.",
    welcomeTitle: "Your hard work, clearly counted.",
    welcomeBody: "Keep a simple record of the hours you work, what you earn, and what you have been paid.",
    chooseLanguage: "Choose your language",
    startSpeaking: "Start speaking",
    manualEntry: "Enter details manually",
    dashboard: "Overview",
    history: "Work history",
    newRecord: "New record",
    overview: "Your earnings at a glance",
    totalDays: "Working days",
    totalHours: "Hours worked",
    earned: "Total earned",
    received: "Payments received",
    pending: "Wages pending",
    thisMonth: "This month",
    monthlySummary: "Monthly summary",
    saved: "Work record saved.",
    sampleData: "Sample records",
    clearSamples: "Clear sample data",
    clearSamplesPrompt: "Remove the sample records from this device?",
    confirmClear: "Remove samples",
    noRecords: "No work records yet.",
    recentWork: "Recent work",
    viewAll: "View all",
    recordWork: "Record a workday",
    workHint: "Add today's hours and wages by voice or with a quick form.",
    voiceTitle: "Let’s record your work",
    voiceHint: "Answer each question, then check the details before saving.",
    speak: "Tap to speak",
    statusListening: "Listening…",
    statusSpeaking: "Speaking…",
    statusProcessing: "Checking your answer…",
    yourTranscript: "I heard",
    editDetails: "Correct details",
    saveRecord: "Save this record",
    cancel: "Cancel",
    date: "Work date",
    hoursWorked: "Hours worked",
    wagesEarned: "Wages earned (₹)",
    paymentReceived: "Payment received (₹)",
    submit: "Save workday",
    validation: "Enter a date, 1–24 hours, and valid wage amounts. Payment cannot exceed wages earned.",
    delete: "Delete record",
    confirmDelete: "Delete this record",
    keepRecord: "Keep record",
    deletePrompt: "This workday will be removed from your history.",
    noHistory: "Try changing the month or add your first workday.",
    offline: "Offline — records stay on this device",
    storageUnavailable: "This browser could not save to device storage. Keep this page open while recording work.",
    micDenied: "Microphone access is blocked. Allow it in your browser’s site settings, or enter details manually.",
    unsupported: "Voice recognition is not available in this browser. You can enter the details manually.",
    repeat: "I could not catch that number. Please try again.",
    hoursPrompt: "How many hours did you work today?",
    earnedPrompt: "How much did you earn today?",
    receivedPrompt: "How much of that have you received so far?",
    reviewPrompt: "Please check the workday details before saving.",
    languageNames: "Kannada, Hindi, English, Tamil, and Telugu",
  },
  hi: {
    tagline: "आपकी आवाज़, आपके घंटे, आपकी कमाई।",
    welcomeTitle: "आपकी मेहनत का पूरा हिसाब।",
    welcomeBody: "काम के घंटे, कमाई और मिले हुए पैसे आसानी से दर्ज करें।",
    chooseLanguage: "अपनी भाषा चुनें",
    startSpeaking: "बोलकर शुरू करें",
    manualEntry: "जानकारी खुद भरें",
    dashboard: "सारांश",
    history: "काम का इतिहास",
    newRecord: "नया रिकॉर्ड",
    overview: "आपकी कमाई एक नज़र में",
    totalDays: "काम के दिन",
    totalHours: "काम के घंटे",
    earned: "कुल कमाई",
    received: "मिले हुए पैसे",
    pending: "बाकी मज़दूरी",
    thisMonth: "इस महीने",
    monthlySummary: "महीने का हिसाब",
    saved: "काम का रिकॉर्ड सहेजा गया।",
    sampleData: "नमूना रिकॉर्ड",
    clearSamples: "नमूना हटाएं",
    clearSamplesPrompt: "इस डिवाइस से नमूना रिकॉर्ड हटाएं?",
    confirmClear: "नमूने हटाएं",
    noRecords: "अभी कोई काम का रिकॉर्ड नहीं है।",
    recentWork: "हाल का काम",
    viewAll: "सभी देखें",
    recordWork: "काम का दिन दर्ज करें",
    workHint: "आज के घंटे और मज़दूरी बोलकर या फॉर्म में दर्ज करें।",
    voiceTitle: "चलिए, काम दर्ज करें",
    voiceHint: "हर सवाल का जवाब दें, फिर सहेजने से पहले जानकारी जांचें।",
    speak: "बोलने के लिए दबाएं",
    statusListening: "सुन रहे हैं…",
    statusSpeaking: "बोल रहे हैं…",
    statusProcessing: "जवाब जांच रहे हैं…",
    yourTranscript: "मैंने सुना",
    editDetails: "जानकारी सुधारें",
    saveRecord: "रिकॉर्ड सहेजें",
    cancel: "रद्द करें",
    date: "काम की तारीख",
    hoursWorked: "काम के घंटे",
    wagesEarned: "मज़दूरी (₹)",
    paymentReceived: "मिले हुए पैसे (₹)",
    submit: "काम का दिन सहेजें",
    validation: "तारीख, 1–24 घंटे और सही रकम भरें। मिली हुई रकम कमाई से ज़्यादा नहीं हो सकती।",
    delete: "रिकॉर्ड हटाएं",
    confirmDelete: "यह रिकॉर्ड हटाएं",
    keepRecord: "रिकॉर्ड रहने दें",
    deletePrompt: "यह काम का दिन आपके इतिहास से हट जाएगा।",
    noHistory: "दूसरा महीना चुनें या अपना पहला काम का दिन जोड़ें।",
    offline: "ऑफ़लाइन — रिकॉर्ड इसी डिवाइस पर रहेंगे",
    storageUnavailable: "यह ब्राउज़र डिवाइस पर जानकारी सहेज नहीं पाया। रिकॉर्ड करते समय यह पेज खुला रखें।",
    micDenied: "माइक्रोफ़ोन की अनुमति बंद है। ब्राउज़र की साइट सेटिंग में अनुमति दें या जानकारी खुद भरें।",
    unsupported: "इस ब्राउज़र में आवाज़ पहचान उपलब्ध नहीं है। जानकारी खुद भर सकते हैं।",
    repeat: "यह संख्या साफ़ सुनाई नहीं दी। कृपया फिर से बोलें।",
    hoursPrompt: "आज आपने कितने घंटे काम किया?",
    earnedPrompt: "आज आपने कितनी कमाई की?",
    receivedPrompt: "उसमें से अब तक कितने पैसे मिले?",
    reviewPrompt: "सहेजने से पहले काम की जानकारी जांचें।",
    languageNames: "कन्नड़, हिन्दी, अंग्रेज़ी, तमिल और तेलुगु",
  },
  kn: {
    tagline: "ನಿಮ್ಮ ಧ್ವನಿ. ನಿಮ್ಮ ಗಂಟೆಗಳು. ನಿಮ್ಮ ಕೂಲಿ.",
    welcomeTitle: "ನಿಮ್ಮ ದುಡಿಮೆಯ ಸ್ಪಷ್ಟ ಲೆಕ್ಕ.",
    welcomeBody: "ಕೆಲಸದ ಗಂಟೆಗಳು, ಗಳಿಸಿದ ಕೂಲಿ ಮತ್ತು ಪಡೆದ ಹಣವನ್ನು ಸುಲಭವಾಗಿ ದಾಖಲಿಸಿ.",
    chooseLanguage: "ನಿಮ್ಮ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
    startSpeaking: "ಮಾತನಾಡಿ ಪ್ರಾರಂಭಿಸಿ",
    manualEntry: "ವಿವರಗಳನ್ನು ಕೈಯಾರೆ ನಮೂದಿಸಿ",
    dashboard: "ಸಾರಾಂಶ",
    history: "ಕೆಲಸದ ಇತಿಹಾಸ",
    newRecord: "ಹೊಸ ದಾಖಲೆ",
    overview: "ನಿಮ್ಮ ಗಳಿಕೆಯ ಒಂದು ನೋಟ",
    totalDays: "ಕೆಲಸದ ದಿನಗಳು",
    totalHours: "ಕೆಲಸದ ಗಂಟೆಗಳು",
    earned: "ಒಟ್ಟು ಗಳಿಕೆ",
    received: "ಪಡೆದ ಹಣ",
    pending: "ಬಾಕಿ ಕೂಲಿ",
    thisMonth: "ಈ ತಿಂಗಳು",
    monthlySummary: "ತಿಂಗಳ ಸಾರಾಂಶ",
    saved: "ಕೆಲಸದ ದಾಖಲೆ ಉಳಿಸಲಾಗಿದೆ.",
    sampleData: "ಮಾದರಿ ದಾಖಲೆಗಳು",
    clearSamples: "ಮಾದರಿ ಅಳಿಸಿ",
    clearSamplesPrompt: "ಈ ಸಾಧನದಿಂದ ಮಾದರಿ ದಾಖಲೆಗಳನ್ನು ಅಳಿಸಬೇಕೇ?",
    confirmClear: "ಮಾದರಿ ಅಳಿಸಿ",
    noRecords: "ಇನ್ನೂ ಕೆಲಸದ ದಾಖಲೆಗಳಿಲ್ಲ.",
    recentWork: "ಇತ್ತೀಚಿನ ಕೆಲಸ",
    viewAll: "ಎಲ್ಲವನ್ನೂ ನೋಡಿ",
    recordWork: "ಕೆಲಸದ ದಿನ ದಾಖಲಿಸಿ",
    workHint: "ಇಂದಿನ ಗಂಟೆಗಳು ಮತ್ತು ಕೂಲಿಯನ್ನು ಧ್ವನಿಯಿಂದ ಅಥವಾ ಫಾರ್ಮ್‌ನಲ್ಲಿ ಸೇರಿಸಿ.",
    voiceTitle: "ನಿಮ್ಮ ಕೆಲಸವನ್ನು ದಾಖಲಿಸೋಣ",
    voiceHint: "ಪ್ರತಿ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರಿಸಿ, ಉಳಿಸುವ ಮೊದಲು ವಿವರ ಪರಿಶೀಲಿಸಿ.",
    speak: "ಮಾತನಾಡಲು ಒತ್ತಿರಿ",
    statusListening: "ಆಲಿಸಲಾಗುತ್ತಿದೆ…",
    statusSpeaking: "ಮಾತನಾಡುತ್ತಿದೆ…",
    statusProcessing: "ಉತ್ತರ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…",
    yourTranscript: "ನಾನು ಕೇಳಿದ್ದು",
    editDetails: "ವಿವರ ಸರಿಪಡಿಸಿ",
    saveRecord: "ಈ ದಾಖಲೆ ಉಳಿಸಿ",
    cancel: "ರದ್ದುಮಾಡಿ",
    date: "ಕೆಲಸದ ದಿನಾಂಕ",
    hoursWorked: "ಕೆಲಸದ ಗಂಟೆಗಳು",
    wagesEarned: "ಗಳಿಸಿದ ಕೂಲಿ (₹)",
    paymentReceived: "ಪಡೆದ ಹಣ (₹)",
    submit: "ಕೆಲಸದ ದಿನ ಉಳಿಸಿ",
    validation: "ದಿನಾಂಕ, 1–24 ಗಂಟೆಗಳು ಮತ್ತು ಸರಿಯಾದ ಮೊತ್ತ ನಮೂದಿಸಿ. ಪಡೆದ ಹಣ ಗಳಿಕೆಗಿಂತ ಹೆಚ್ಚಿರಬಾರದು.",
    delete: "ದಾಖಲೆ ಅಳಿಸಿ",
    confirmDelete: "ಈ ದಾಖಲೆ ಅಳಿಸಬೇಕೇ",
    keepRecord: "ದಾಖಲೆ ಉಳಿಸಿ",
    deletePrompt: "ಈ ಕೆಲಸದ ದಿನ ನಿಮ್ಮ ಇತಿಹಾಸದಿಂದ ತೆಗೆದುಹಾಕಲಾಗುತ್ತದೆ.",
    noHistory: "ಬೇರೆ ತಿಂಗಳು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ನಿಮ್ಮ ಮೊದಲ ಕೆಲಸದ ದಿನ ಸೇರಿಸಿ.",
    offline: "ಆಫ್‌ಲೈನ್ — ದಾಖಲೆಗಳು ಈ ಸಾಧನದಲ್ಲೇ ಉಳಿಯುತ್ತವೆ",
    storageUnavailable: "ಈ ಬ್ರೌಸರ್ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಕೆಲಸ ದಾಖಲಿಸುವಾಗ ಈ ಪುಟ ತೆರೆದಿರಲಿ.",
    micDenied: "ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಬ್ರೌಸರ್ ಸೈಟ್ ಸೆಟ್ಟಿಂಗ್‌ನಲ್ಲಿ ಅನುಮತಿಸಿ ಅಥವಾ ವಿವರಗಳನ್ನು ಕೈಯಾರೆ ನಮೂದಿಸಿ.",
    unsupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ವಿವರಗಳನ್ನು ಕೈಯಾರೆ ನಮೂದಿಸಬಹುದು.",
    repeat: "ಆ ಸಂಖ್ಯೆಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೊಮ್ಮೆ ಹೇಳಿ.",
    hoursPrompt: "ಇಂದು ನೀವು ಎಷ್ಟು ಗಂಟೆ ಕೆಲಸ ಮಾಡಿದ್ದೀರಿ?",
    earnedPrompt: "ಇಂದು ನೀವು ಎಷ್ಟು ಕೂಲಿ ಗಳಿಸಿದ್ದೀರಿ?",
    receivedPrompt: "ಅದರಲ್ಲಿ ಎಷ್ಟು ಹಣ ನಿಮಗೆ ಸಿಕ್ಕಿದೆ?",
    reviewPrompt: "ಉಳಿಸುವ ಮೊದಲು ಕೆಲಸದ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",
    languageNames: "ಕನ್ನಡ, ಹಿಂದಿ, ಇಂಗ್ಲಿಷ್, ತಮಿಳು ಮತ್ತು ತೆಲುಗು",
  },
  ta: {
    tagline: "உங்கள் குரல். உங்கள் நேரம். உங்கள் கூலி.",
    welcomeTitle: "உங்கள் உழைப்பின் தெளிவான கணக்கு.",
    welcomeBody: "வேலை நேரம், சம்பாதித்த கூலி, பெற்ற பணம் ஆகியவற்றை எளிதாகப் பதிவு செய்யுங்கள்.",
    chooseLanguage: "உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்",
    startSpeaking: "பேசத் தொடங்குங்கள்",
    manualEntry: "விவரங்களை நீங்களே உள்ளிடுங்கள்",
    dashboard: "சுருக்கம்",
    history: "வேலை வரலாறு",
    newRecord: "புதிய பதிவு",
    overview: "உங்கள் வருமானம் ஒரே பார்வையில்",
    totalDays: "வேலை நாட்கள்",
    totalHours: "வேலை நேரம்",
    earned: "மொத்த வருமானம்",
    received: "பெற்ற பணம்",
    pending: "நிலுவைக் கூலி",
    thisMonth: "இந்த மாதம்",
    monthlySummary: "மாதச் சுருக்கம்",
    saved: "வேலைப் பதிவு சேமிக்கப்பட்டது.",
    sampleData: "மாதிரிப் பதிவுகள்",
    clearSamples: "மாதிரிகளை நீக்கு",
    clearSamplesPrompt: "இந்தச் சாதனத்திலிருந்து மாதிரிப் பதிவுகளை நீக்கவா?",
    confirmClear: "மாதிரிகளை நீக்கு",
    noRecords: "வேலைப் பதிவுகள் இன்னும் இல்லை.",
    recentWork: "சமீபத்திய வேலை",
    viewAll: "அனைத்தையும் காண்க",
    recordWork: "ஒரு வேலை நாளைப் பதிவு செய்யுங்கள்",
    workHint: "இன்றைய நேரம் மற்றும் கூலியைப் பேசியோ படிவத்திலோ சேர்க்கவும்.",
    voiceTitle: "உங்கள் வேலையைப் பதிவு செய்வோம்",
    voiceHint: "ஒவ்வொரு கேள்விக்கும் பதிலளித்து, சேமிக்கும் முன் விவரங்களைச் சரிபார்க்கவும்.",
    speak: "பேசத் தட்டவும்",
    statusListening: "கேட்கிறது…",
    statusSpeaking: "பேசுகிறது…",
    statusProcessing: "உங்கள் பதிலைச் சரிபார்க்கிறது…",
    yourTranscript: "நான் கேட்டது",
    editDetails: "விவரங்களைத் திருத்து",
    saveRecord: "இந்தப் பதிவைச் சேமி",
    cancel: "ரத்து செய்",
    date: "வேலை தேதி",
    hoursWorked: "வேலை நேரம்",
    wagesEarned: "சம்பாதித்த கூலி (₹)",
    paymentReceived: "பெற்ற பணம் (₹)",
    submit: "வேலை நாளைச் சேமி",
    validation: "தேதி, 1–24 மணி நேரம், சரியான தொகைகளை உள்ளிடவும். பெற்ற தொகை வருமானத்தை விட அதிகமாக இருக்க முடியாது.",
    delete: "பதிவை நீக்கு",
    confirmDelete: "இந்தப் பதிவை நீக்கவா",
    keepRecord: "பதிவை வைத்திரு",
    deletePrompt: "இந்த வேலை நாள் உங்கள் வரலாற்றிலிருந்து நீக்கப்படும்.",
    noHistory: "வேறு மாதத்தைத் தேர்ந்தெடுக்கவும் அல்லது முதல் வேலை நாளைச் சேர்க்கவும்.",
    offline: "இணையமில்லை — பதிவுகள் இந்தச் சாதனத்தில் இருக்கும்",
    storageUnavailable: "இந்த உலாவியில் சாதனச் சேமிப்பிடம் கிடைக்கவில்லை. பதிவு செய்யும்போது இந்தப் பக்கத்தைத் திறந்து வைக்கவும்.",
    micDenied: "மைக்ரோஃபோன் அனுமதி இல்லை. உலாவி தள அமைப்புகளில் அனுமதிக்கவும் அல்லது விவரங்களை நீங்களே உள்ளிடவும்.",
    unsupported: "இந்த உலாவியில் குரல் அடையாளம் கிடைக்கவில்லை. விவரங்களை நீங்களே உள்ளிடலாம்.",
    repeat: "அந்த எண்ணைத் தெளிவாகக் கேட்கவில்லை. மீண்டும் சொல்லுங்கள்.",
    hoursPrompt: "இன்று எத்தனை மணி நேரம் வேலை செய்தீர்கள்?",
    earnedPrompt: "இன்று எவ்வளவு சம்பாதித்தீர்கள்?",
    receivedPrompt: "அதில் இதுவரை எவ்வளவு பணம் பெற்றீர்கள்?",
    reviewPrompt: "சேமிக்கும் முன் வேலை விவரங்களைச் சரிபார்க்கவும்.",
    languageNames: "கன்னடம், இந்தி, ஆங்கிலம், தமிழ் மற்றும் தெலுங்கு",
  },
  te: {
    tagline: "మీ మాట. మీ పని గంటలు. మీ కూలి.",
    welcomeTitle: "మీ కష్టానికి స్పష్టమైన లెక్క.",
    welcomeBody: "పని గంటలు, సంపాదించిన కూలి, అందిన డబ్బును సులభంగా నమోదు చేయండి.",
    chooseLanguage: "మీ భాషను ఎంచుకోండి",
    startSpeaking: "మాట్లాడటం ప్రారంభించండి",
    manualEntry: "వివరాలను చేతితో నమోదు చేయండి",
    dashboard: "సారాంశం",
    history: "పని చరిత్ర",
    newRecord: "కొత్త రికార్డు",
    overview: "మీ సంపాదన ఒక చూపులో",
    totalDays: "పని చేసిన రోజులు",
    totalHours: "పని గంటలు",
    earned: "మొత్తం సంపాదన",
    received: "అందిన చెల్లింపులు",
    pending: "బాకీ కూలి",
    thisMonth: "ఈ నెల",
    monthlySummary: "నెలవారీ సారాంశం",
    saved: "పని రికార్డు భద్రపరచబడింది.",
    sampleData: "నమూనా రికార్డులు",
    clearSamples: "నమూనాలను తొలగించండి",
    clearSamplesPrompt: "ఈ పరికరం నుంచి నమూనా రికార్డులను తొలగించాలా?",
    confirmClear: "నమూనాలు తొలగించండి",
    noRecords: "ఇంకా పని రికార్డులు లేవు.",
    recentWork: "ఇటీవలి పని",
    viewAll: "అన్నీ చూడండి",
    recordWork: "పని రోజును నమోదు చేయండి",
    workHint: "ఈ రోజు గంటలు, కూలిని మాట ద్వారా లేదా ఫారమ్‌లో నమోదు చేయండి.",
    voiceTitle: "మీ పనిని నమోదు చేద్దాం",
    voiceHint: "ప్రతి ప్రశ్నకు సమాధానం చెప్పి, భద్రపరచే ముందు వివరాలు చూడండి.",
    speak: "మాట్లాడటానికి నొక్కండి",
    statusListening: "వింటోంది…",
    statusSpeaking: "మాట్లాడుతోంది…",
    statusProcessing: "మీ సమాధానాన్ని పరిశీలిస్తోంది…",
    yourTranscript: "నేను విన్నది",
    editDetails: "వివరాలను సరిచేయండి",
    saveRecord: "ఈ రికార్డును భద్రపరచండి",
    cancel: "రద్దు చేయండి",
    date: "పని తేదీ",
    hoursWorked: "పని గంటలు",
    wagesEarned: "సంపాదించిన కూలి (₹)",
    paymentReceived: "అందిన డబ్బు (₹)",
    submit: "పని రోజును భద్రపరచండి",
    validation: "తేదీ, 1–24 గంటలు, సరైన మొత్తాలు నమోదు చేయండి. అందిన డబ్బు సంపాదన కంటే ఎక్కువ ఉండకూడదు.",
    delete: "రికార్డును తొలగించండి",
    confirmDelete: "ఈ రికార్డును తొలగించాలా",
    keepRecord: "రికార్డును ఉంచండి",
    deletePrompt: "ఈ పని రోజు మీ చరిత్ర నుంచి తొలగించబడుతుంది.",
    noHistory: "మరో నెలను ఎంచుకోండి లేదా మీ మొదటి పని రోజును జోడించండి.",
    offline: "ఆఫ్‌లైన్ — రికార్డులు ఈ పరికరంలోనే ఉంటాయి",
    storageUnavailable: "ఈ బ్రౌజర్ పరికరంలో భద్రపరచలేకపోయింది. పని నమోదు చేసేటప్పుడు ఈ పేజీని తెరిచి ఉంచండి.",
    micDenied: "మైక్రోఫోన్ అనుమతి నిలిపివేయబడింది. బ్రౌజర్ సైట్ సెట్టింగ్‌లలో అనుమతించండి లేదా వివరాలను చేతితో నమోదు చేయండి.",
    unsupported: "ఈ బ్రౌజర్‌లో వాయిస్ గుర్తింపు అందుబాటులో లేదు. వివరాలను చేతితో నమోదు చేయవచ్చు.",
    repeat: "ఆ సంఖ్య స్పష్టంగా వినిపించలేదు. దయచేసి మళ్లీ చెప్పండి.",
    hoursPrompt: "ఈ రోజు ఎన్ని గంటలు పని చేశారు?",
    earnedPrompt: "ఈ రోజు ఎంత సంపాదించారు?",
    receivedPrompt: "అందులో ఇప్పటివరకు ఎంత డబ్బు అందింది?",
    reviewPrompt: "భద్రపరచే ముందు పని వివరాలను పరిశీలించండి.",
    languageNames: "కన్నడ, హిందీ, ఇంగ్లీష్, తమిళం మరియు తెలుగు",
  },
};