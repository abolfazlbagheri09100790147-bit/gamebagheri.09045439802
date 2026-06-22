let currentLevel = 0;
let stars = 0;

// ۱. تعریف صداها (فقط یکبار در بالا)
const correctSound = new Audio("sounds/correct.mp3");
const wrongSound = new Audio("sounds/wrong.mp3");
const victorySound = new Audio("sounds/victory.mp3");
const bgMusic = document.getElementById("bgMusic");

// ۲. عناصر صفحه
const questionEl = document.getElementById("question");
const imageEl = document.getElementById("levelImage");
const optionsEl = document.getElementById("options");
const starsEl = document.getElementById("starsCount");
const levelEl = document.getElementById("levelNumber");
const resultBox = document.getElementById("resultBox");
const resultText = document.getElementById("resultText");
const nextBtn = document.getElementById("nextBtn");
const retryBtn = document.getElementById("retryBtn");

// تابع کمکی برای پخش ایمن صدا (برای جلوگیری از ارور موبایل)
function playSound(audioElement) {
    audioElement.currentTime = 0;
    audioElement.play().catch(e => console.log("صدا توسط مرورگر بلاک شد: ", e));
}

function loadLevel() {
    if (typeof levels === "undefined") {
        alert("خطا: فایل levels.js بارگذاری نشده است");
        return;
    }

    const level = levels[currentLevel];

    // پر کردن سوال و تصویر
    if (questionEl) questionEl.textContent = level.question;
    if (imageEl) imageEl.src = level.image || "";

    // پاک کردن گزینه‌های قبلی
    optionsEl.innerHTML = "";

    // ساخت دکمه‌های جدید
    level.options.forEach(option => {
        const btn = document.createElement("button");
        btn.className = "answer-btn";
        btn.textContent = option;
        btn.onclick = () => checkAnswer(option);
        optionsEl.appendChild(btn);
    });

    // بروزرسانی شماره مرحله
    if (levelEl) {
        levelEl.textContent = (currentLevel + 1) + " / " + levels.length;
    }

    // مخفی کردن باکس نتیجه
    resultBox.style.display = "none";
    nextBtn.style.display = "none";
    retryBtn.style.display = "none";
}

function checkAnswer(answer) {
    const level = levels[currentLevel];
    resultBox.style.display = "block";

    // مقایسه پاسخ (با حذف فاصله‌های اضافی)
    if (answer.trim() === level.answer.trim()) {
        
        playSound(correctSound); // پخش صدای درست
        stars++;
        if (starsEl) starsEl.textContent = stars;

        resultText.innerHTML = "✅ آفرین! پاسخ درست است.";
        nextBtn.style.display = "inline-block";
        retryBtn.style.display = "none"; // مخفی کردن دکمه تلاش دوباره

    } else {
        
        playSound(wrongSound); // پخش صدای غلط
        resultText.innerHTML = "❌ دوباره تلاش کن.";
        retryBtn.style.display = "inline-block";
        nextBtn.style.display = "none";
    }
}

function retryLevel() {
    loadLevel();
}

function nextLevel() {
    currentLevel++;

    // بررسی پایان بازی
    if (currentLevel >= levels.length) {
        playSound(victorySound);
        
        // نمایش صفحه نهایی با طراحی تمیز
        document.querySelector(".game-panel").innerHTML = `
            <div style="text-align:center; padding: 20px;">
                <h1 style="color:#2ecc71; font-size: 3rem;">🏆 تبریک!</h1>
                <h2 style="margin: 20px 0;">شما همه مراحل را با موفقیت تمام کردید</h2>
                <div style="font-size: 2rem; background: #f1c40f; display: inline-block; padding: 10px 20px; border-radius: 15px;">
                    ⭐ ${stars} ستاره
                </div>
                <br><br>
                <button onclick="location.reload()" style="padding: 10px 20px; font-size: 1.2rem; cursor: pointer; border-radius: 10px; border: none; background: #3498db; color: white;">
                    بازی از ابتدا
                </button>
            </div>
        `;
        return;
    }

    loadLevel();
}

// مدیریت موسیقی پس‌زمینه (بهینه برای موبایل)
document.addEventListener('click', function() {
    if (bgMusic && bgMusic.paused) {
        bgMusic.play().catch(e => console.log("موسیقی پخش نشد"));
    }
}, { once: true });

// شروع بازی
window.onload = function () {
    loadLevel();
};
