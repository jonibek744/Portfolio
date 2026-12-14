import { ProjectItem } from '../types/portfolio';

export const HERO_IMAGE = '/src/assets/images/hero_software_desk_1797268626320.jpg';

export const projectsData: ProjectItem[] = [
  {
    id: 'weather-url-app',
    category: 'web',
    featured: true,
    year: '2026',
    title: {
      uz: 'Ob-havo Ma’lumotlari Veb Ilovasi (Weather App)',
      en: 'Live Weather Forecast Web Application',
    },
    subtitle: {
      uz: 'HTML5 · CSS3 · JavaScript · Weather API',
      en: 'HTML5 · CSS3 · JavaScript · Weather API',
    },
    summary: {
      uz: "Istalgan shahar bo'yicha real vaqtdagi ob-havo harorati, shamol tezligi, namlik va kunlik prognozni tezkor ko'rsatuvchi zamonaviy veb ilova.",
      en: 'Responsive weather web application displaying real-time temperature, wind speed, humidity, and daily forecasts for any searched city worldwide.',
    },
    architecture: {
      uz: "Semantik HTML5, zamonaviy CSS3 dizayni va asinxron JavaScript (Fetch API) yordamida qurilgan. Foydalanuvchi shahar nomini kiritishi bilan ob-havo ma'lumotlari dinamik ravishda yangilanadi va barcha ekran o'lchamlariga moslashadi.",
      en: 'Built with semantic HTML5, responsive CSS3 styling, and asynchronous JavaScript Fetch API calls to retrieve and render live meteorological data smoothly across desktop and mobile screens.',
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    image: '/src/assets/images/project_weather_app_1797269231877.jpg',
    imageAlt: {
      uz: 'Noutbuk ekranidagi ob-havo prognozi veb ilovasi',
      en: 'Laptop displaying live weather forecast web application',
    },
    metrics: [
      { label: { uz: 'Yuklanish tezligi', en: 'Response Time' }, value: '0.4 s' },
      { label: { uz: 'Qamrov', en: 'Global Cities' }, value: '200,000+' },
      { label: { uz: 'Ekran moslashuvi', en: 'Responsive' }, value: '100%' },
    ],
    codeLanguage: 'javascript',
    codeSnippet: `async function fetchCityWeather(city) {
  const endpoint = \`https://api.weather-service.app/v1/current?q=\${encodeURIComponent(city)}\`;
  const response = await fetch(endpoint);
  if (!response.ok) throw new Error('City not found');
  const data = await response.json();
  renderWeatherCard({
    city: data.name,
    tempC: Math.round(data.main.temp),
    humidity: data.main.humidity,
    windMs: data.wind.speed,
  });
}`,
    repoUrl: 'https://github.com/jonibek744',
    liveUrl: 'https://weather-url.netlify.app/',
  },
  {
    id: 'english-learning-telegram-bot',
    category: 'bot',
    featured: true,
    year: '2026',
    title: {
      uz: "Ingliz tili o'rgatuvchi Telegram Bot",
      en: 'English Learning Interactive Telegram Bot',
    },
    subtitle: {
      uz: 'Telegram Bot API · Lug‘at · Grammatika Testlari',
      en: 'Telegram Bot API · Vocabulary · Grammar Quizzes',
    },
    summary: {
      uz: "Foydalanuvchilarga har kuni yangi inglizcha so'zlar (flashcards), talaffuz namunalari, grammatika darslari va interaktiv testlar orqali til o'rganishga yordam beruvchi Telegram bot.",
      en: 'Interactive Telegram bot helping learners master English through daily vocabulary flashcards, pronunciation guides, structured grammar lessons, and automated quiz scoring.',
    },
    architecture: {
      uz: "Inline klaviaturalar (CallbackQuery), foydalanuvchi darajasini (A1–C1) saqlovchi ma'lumotlar tuzilmasi va avtomatik kunlik eslatma tizimi asosida ishlab chiqilgan. Har bir javob tekshirilib, natijalar statistikasi yuritiladi.",
      en: 'Designed around Telegram inline keyboard callbacks, persistent user proficiency tracking (A1–C1), spaced repetition vocabulary scheduling, and instant quiz feedback.',
    },
    stack: ['C#', 'JavaScript', 'Telegram Bot API', 'JSON'],
    image: '/src/assets/images/project_english_bot_1797269232262.jpg',
    imageAlt: {
      uz: "Smartfon ekranidagi ingliz tili o'rgatuvchi Telegram bot interfeysi",
      en: 'Smartphone displaying English learning Telegram bot flashcards and quizzes',
    },
    metrics: [
      { label: { uz: 'Til darajalari', en: 'CEFR Levels' }, value: 'A1 – C1' },
      { label: { uz: 'Lug‘at bazasi', en: 'Word Cards' }, value: '2,500+' },
      { label: { uz: 'Interaktiv rejim', en: 'Quiz Feedback' }, value: 'Real-time' },
    ],
    codeLanguage: 'csharp',
    codeSnippet: `public async Task HandleQuizAnswerAsync(long chatId, string selectedOption, string correctOption)
{
    bool isCorrect = string.Equals(selectedOption, correctOption, StringComparison.OrdinalIgnoreCase);
    string reply = isCorrect
        ? "To'g'ri javob! Keyingi so'zga o'tamiz."
        : $"Xato. To'g'ri variant: {correctOption}";

    await _botClient.SendMessage(chatId, reply, replyMarkup: BuildNextQuestionKeyboard());
}`,
    repoUrl: 'https://github.com/jonibek744',
    liveUrl: '#contact',
  },
];
