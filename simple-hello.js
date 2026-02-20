(function() {
    function initMod() {
        console.log('✅ Simple Hello Mod initialized!');
        const originalSend = window.ServerSend;
        window.ServerSend = function(command, data) {
            if (command === 'ChatRoomChat' && data && data.Content) {
                const message = data.Content;
                if (message.startsWith('/hello')) {
                    console.log('👋 Hello command detected from', Player?.Name);
                    const response = {
                        Content: `👋 ${Player?.Name || 'Someone'} says hello to everyone!`,
                        Type: 'Chat'
                    };
                    originalSend.call(this, 'ChatRoomChat', response);
                    return;
                }
            }
            originalSend.call(this, command, data);
        };
    }
    if (window.Player && window.Player.MemberNumber) {
        initMod();
    } else {
        const checkInterval = setInterval(() => {
            if (window.Player && window.Player.MemberNumber) {
                clearInterval(checkInterval);
                initMod();
            }
        }, 200);
    }
})();
