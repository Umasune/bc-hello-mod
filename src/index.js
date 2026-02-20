// Импортируем необходимые модули
import { bcModSDK } from 'bondage-club-mod-sdk';
import { Messager, once } from '@sugarch/bc-mod-utility';

// Регистрируем наш мод в системе SDK
// Это нужно, чтобы мод не конфликтовал с другими
const mod = bcModSDK.registerMod({
    name: 'HelloCommand',        // Внутреннее имя мода
    fullName: 'Hello Command Mod', // Полное имя для отображения
    version: '1.0.0',            // Версия
});

// Используем функцию once, чтобы наш код инициализации выполнился только один раз
// Даже если мод будет загружен повторно, этот код не запустится лишний раз [citation:1]
once('HelloCommandInit', () => {
    console.log('HelloCommand mod initialized!'); // Отладочное сообщение в консоль браузера
    
    // Создаем экземпляр Messager для отправки сообщений в чат [citation:1]
    const messager = new Messager();
    
    // Регистрируем новую команду чата
    // Используем хук (hook) от SDK, чтобы добавить свою обработку команд
    mod.hookFunction('ParseChatCommand', 0, (args, next) => {
        // args[0] — это текст команды, которую ввел игрок
        const commandText = args[0];
        
        // Проверяем, является ли команда нашим "/hello"
        if (commandText.toLowerCase().startsWith('/hello')) {
            // Получаем имя игрока, который ввел команду
            // Player.MemberNumber — это ID игрока, Player.Name — его имя
            const playerName = Player.Name || 'Unknown';
            
            // Отправляем приветственное сообщение в чат [citation:1]
            messager.chat(`👋 ${playerName} says hello to everyone!`);
            
            // Также отправляем локальное действие (видит только игрок) [citation:1]
            messager.localAction(`You greeted everyone with /hello`);
            
            // Возвращаем true, чтобы игра не обрабатывала эту команду дальше
            return true;
        }
        
        // Если команда не наша — передаем обработку дальше
        return next(args);
    });
});