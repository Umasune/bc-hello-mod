const esbuild = require('esbuild');
const path = require('path');

esbuild.build({
    entryPoints: ['src/index.js'],      // Входной файл
    bundle: true,                        // Собираем все зависимости в один файл
    outfile: 'dist/bundle.js',           // Выходной файл
    platform: 'browser',                  // Сборка для браузера
    target: 'es2020',                     // Поддержка современных браузеров
    format: 'iife',                        // Формат "Immediately Invoked Function Expression" — то, что нужно для юзерскриптов
    globalName: 'HelloCommandMod',        // Имя глобальной переменной (необязательно)
    define: {
        'process.env.NODE_ENV': '"production"' // Для оптимизации
    },
    minify: true,                          // Минифицируем код (убираем лишние пробелы)
}).catch(() => process.exit(1));