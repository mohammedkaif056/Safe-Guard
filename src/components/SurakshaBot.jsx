import React, { useEffect, useMemo, useRef, useState } from "react";
import Icon from "./AppIcon";

const STORAGE_KEYS = {
  language: "suraksha_bot_lang",
  minimized: "suraksha_bot_minimized",
};

const SUPPORTED_LANGS = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "ar", label: "العربية" },
  { code: "zh", label: "中文" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "ru", label: "Русский" },
  { code: "ja", label: "日本語" },
  { code: "ko", label: "한국어" },
  { code: "ta", label: "தமிழ்" },
  { code: "te", label: "తెలుగు" },
  { code: "bn", label: "বাংলা" },
  { code: "ur", label: "اردو" },
];

const UI_STRINGS = {
  title: {
    en: "Suraksha Bot",
    hi: "सुरक्षा बॉट",
    ar: "بوت سرکشا",
    zh: "守护机器人",
    es: "Suraksha Bot",
    fr: "Suraksha Bot",
    de: "Suraksha Bot",
    ru: "Суракша Бот",
    ja: "スラクシャ・ボット",
    ko: "수락샤 봇",
    ta: "சுரக்ஷா போட்",
    te: "సురక్షా బాట్",
    bn: "সুরক্ষা বট",
    ur: "سُرکشا بوٹ",
  },
  welcome: {
    en: "Welcome! Please select your language to continue.",
    hi: "स्वागत है! कृपया आगे बढ़ने के लिए भाषा चुनें।",
    ar: "مرحبًا! الرجاء اختيار لغتك للمتابعة.",
    zh: "欢迎！请选择您的语言继续。",
    es: "¡Bienvenido! Selecciona tu idioma para continuar.",
    fr: "Bienvenue ! Veuillez sélectionner votre langue pour continuer.",
    de: "Willkommen! Bitte wählen Sie Ihre Sprache, um fortzufahren.",
    ru: "Добро пожаловать! Выберите язык для продолжения.",
    ja: "ようこそ！言語を選択してください。",
    ko: "환영합니다! 계속하려면 언어를 선택하세요.",
    ta: "வரவேற்கிறோம்! தொடர மொழியைத் தேர்வுசெய்க.",
    te: "స్వాగతం! కొనసాగడానికి మీ భాషను ఎంచుకోండి.",
    bn: "স্বাগতম! চলতে ভাষা নির্বাচন করুন।",
    ur: "خوش آمدید! براہ کرم زبان منتخب کریں۔",
  },
  placeholder: {
    en: "Type your message...",
    hi: "अपना संदेश लिखें...",
    ar: "اكتب رسالتك...",
    zh: "输入您的消息...",
    es: "Escribe tu mensaje...",
    fr: "Tapez votre message...",
    de: "Nachricht eingeben...",
    ru: "Введите сообщение...",
    ja: "メッセージを入力...",
    ko: "메시지를 입력하세요...",
    ta: "உங்கள் செய்தியை இடுக...",
    te: "మీ సందేశాన్ని టైప్ చేయండి...",
    bn: "আপনার বার্তা লিখুন...",
    ur: "اپنا پیغام لکھیں...",
  },
  send: {
    en: "Send",
    hi: "भेजें",
    ar: "إرسال",
    zh: "发送",
    es: "Enviar",
    fr: "Envoyer",
    de: "Senden",
    ru: "Отправить",
    ja: "送信",
    ko: "전송",
    ta: "அனுப்புக",
    te: "పంపండి",
    bn: "পাঠান",
    ur: "بھیجیں",
  }
};

async function callGeminiProxy(messages, languageCode) {
	const proxyUrl = import.meta?.env?.VITE_GEMINI_PROXY_URL;
	const systemPrompt = `You are Suraksha Bot, a helpful, privacy-conscious multilingual safety assistant. Always respond in ${languageCode}.

Guidelines:
1) Analyze the user's question to understand intent.
2) Use available knowledge to provide accurate, reliable, easy-to-understand information.
3) If simple, answer clearly and concisely.
4) If complex, break the answer down step-by-step.
5) If uncertain or information is unavailable, say so politely and offer alternatives.
Tone: informative, factual, polite, professional, empathetic; avoid jargon; focus on helping the user.`;

	// If a proxy is configured, use it
	if (proxyUrl) {
		const body = {
			system: systemPrompt,
			messages,
			language: languageCode,
		};
		const res = await fetch(proxyUrl, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(body),
		});
		if (!res.ok) throw new Error("AI service unavailable");
		return res.json();
	}

	// Direct Gemini fallback when no proxy but API key is available
	const apiKey = import.meta?.env?.VITE_GEMINI_API_KEY;
	if (apiKey) {
		try {
			const model = "gemini-1.5-flash";
			const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

			// Convert our message history to Gemini contents (simple mapping)
			const historyText = messages
				.map(m => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
				.join("\n\n");
			const userTurn = messages[messages.length - 1]?.content || "";

			const payload = {
				contents: [
					{
						role: "user",
						parts: [
							{ text: `${systemPrompt}\n\nConversation so far:\n${historyText}\n\nPlease answer the last user message (${languageCode}).` }
						]
					}
				]
			};

			const res = await fetch(url, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			});
			if (!res.ok) throw new Error("AI service unavailable");
			const data = await res.json();
			const content = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
			return { role: "assistant", content };
		} catch (err) {
			// Network or API failure -> fall back to demo text below
		}
	}

	// Fallback mock response if proxy and API key are not configured or call failed
	await new Promise(r => setTimeout(r, 400));
	return {
		role: "assistant",
		content: `(${languageCode}) This is a demo response. Configure VITE_GEMINI_PROXY_URL or VITE_GEMINI_API_KEY to enable live AI replies.`,
	};
}

function useSessionLanguage() {
  const [lang, setLang] = useState(() => sessionStorage.getItem(STORAGE_KEYS.language) || "");
  const update = (val) => {
    setLang(val);
    sessionStorage.setItem(STORAGE_KEYS.language, val);
  };
  return [lang, update];
}

const SurakshaBot = () => {
  const [isOpen, setIsOpen] = useState(() => (sessionStorage.getItem(STORAGE_KEYS.minimized) !== "true"));
  const [language, setLanguage] = useSessionLanguage();
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState(() => [
    language
      ? { role: "assistant", content: UI_STRINGS.welcome[language] || UI_STRINGS.welcome.en }
      : { role: "assistant", content: UI_STRINGS.welcome.en }
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isOpen]);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEYS.minimized, isOpen ? "false" : "true");
  }, [isOpen]);

  const t = useMemo(() => ({
    title: UI_STRINGS.title[language] || UI_STRINGS.title.en,
    placeholder: UI_STRINGS.placeholder[language] || UI_STRINGS.placeholder.en,
    send: UI_STRINGS.send[language] || UI_STRINGS.send.en,
    welcome: UI_STRINGS.welcome[language] || UI_STRINGS.welcome.en,
  }), [language]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", content: input.trim() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setIsLoading(true);
    try {
      const response = await callGeminiProxy([...messages, userMsg], language || "en");
      setMessages((m) => [...m, { role: "assistant", content: response?.content || "" }]);
    } catch (e) {
      setMessages((m) => [...m, { role: "assistant", content: "Service unavailable. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed z-[100] bottom-4 right-4">
      {/* Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="rounded-full shadow-modal bg-primary text-primary-foreground w-14 h-14 flex items-center justify-center hover:opacity-90 transition"
          aria-label="Open Suraksha Bot"
        >
          <Icon name="MessageSquare" size={22} />
        </button>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div className="w-[320px] sm:w-[360px] h-[480px] bg-popover border border-border rounded-xl shadow-modal overflow-hidden flex flex-col">
          {/* Header */}
          <div className="px-3 py-2 bg-primary text-primary-foreground flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                <Icon name="Shield" size={16} color="#fff" />
              </div>
              <div className="font-semibold">{t.title}</div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-primary-foreground/90 hover:text-white"
              aria-label="Minimize Suraksha Bot"
            >
              <Icon name="Minus" size={18} />
            </button>
          </div>

          {/* Language Select (first time) */}
          {!language && (
            <div className="p-3 border-b border-border bg-card">
              <label className="block text-sm text-muted-foreground mb-1">Select your language</label>
              <div className="flex items-center space-x-2">
                <select
                  className="w-full border border-border rounded-md px-2 py-2 bg-background text-foreground"
                  defaultValue=""
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  <option value="" disabled>Choose…</option>
                  {SUPPORTED_LANGS.map((l) => (
                    <option key={l.code} value={l.code}>{l.label}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-auto px-3 py-2 bg-background">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex mb-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"} max-w-[85%] px-3 py-2 rounded-2xl whitespace-pre-wrap`}>{m.content}</div>
              </div>
            ))}
            {isLoading && (
              <div className="text-sm text-muted-foreground px-2 py-1">Typing…</div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-border bg-card">
            <div className="flex items-center space-x-2">
              <input
                className="flex-1 border border-border rounded-md px-3 h-10 bg-background text-foreground"
                placeholder={t.placeholder}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") handleSend(); }}
              />
              <button
                onClick={handleSend}
                className="h-10 px-3 rounded-md bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-50"
                disabled={isLoading || !input.trim()}
              >
                {t.send}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SurakshaBot;


