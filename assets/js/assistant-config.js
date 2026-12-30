/* إعدادات المساعد — الملف الوحيد اللي محتاج تعدّله */
window.QTIT_AI = {
  apiKey: '',                       // حط مفتاح Groq هنا (للتجربة المحلية فقط)
  model: 'openai/gpt-oss-20b',
  endpoint: 'https://api.groq.com/openai/v1/chat/completions'  // لو هتنشر الموقع: حط رابط الـ proxy وسيب apiKey فاضي
};
