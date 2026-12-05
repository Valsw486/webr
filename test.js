const fs = require('fs');

try {
    // Читаем файл index.html
    const html = fs.readFileSync('index.html', 'utf8');
    
    // Проверяем наличие кнопки AI и скрипта с предсказаниями
    const hasButton = html.includes('id="ai-btn"');
    const hasScript = html.includes('predictions');
    
    if (hasButton && hasScript) {
        console.log('✅ Тест пройден: Функция AI-Шляпы найдена в коде!');
        process.exit(0); // Успех
    } else {
        console.error('❌ Тест провален: Кнопка AI или скрипт не найдены.');
        process.exit(1); // Ошибка
    }
} catch (error) {
    console.error('❌ Ошибка: Не удалось прочитать index.html', error);
    process.exit(1);
}