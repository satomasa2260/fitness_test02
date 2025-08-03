// DOM読み込み完了後の処理
document.addEventListener('DOMContentLoaded', function() {
    // FAQアコーディオン機能
    initFAQ();
    
    // スムーズスクロール機能
    initSmoothScroll();
    
    // フォーム処理
    initForm();
    
    // アニメーション効果
    initAnimations();
    
    // フローティング要素のアニメーション
    initFloatingElements();
    
    // スマートフォン最適化
    optimizeForMobile();
    optimizeFormForMobile();
    optimizeImagesForMobile();
    optimizePerformanceForMobile();
});

// FAQアコーディオン機能
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // 他のFAQアイテムを閉じる
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // 現在のアイテムを開閉
            item.classList.toggle('active');
        });
    });
}

// スムーズスクロール機能
function initSmoothScroll() {
    const buttons = document.querySelectorAll('.cta-button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const target = this.textContent.trim();
            
            if (target.includes('詳しく見る')) {
                // 特徴セクションへスクロール
                const featuresSection = document.querySelector('.features');
                if (featuresSection) {
                    featuresSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            } else if (target.includes('体験レッスン')) {
                // 申込フォームへスクロール
                const contactSection = document.querySelector('.contact');
                if (contactSection) {
                    contactSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// フォーム処理
function initForm() {
    const form = document.querySelector('.signup-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // フォームデータの取得
            const formData = new FormData(form);
            const name = formData.get('name');
            const email = formData.get('email');
            const date = formData.get('date');
            
            // バリデーション
            if (!name || !email || !date) {
                showMessage('すべての項目を入力してください。', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showMessage('正しいメールアドレスを入力してください。', 'error');
                return;
            }
            
            // 送信処理（実際の実装ではサーバーに送信）
            showMessage('体験レッスンのお申し込みを受け付けました！\n後日、ご連絡いたします。', 'success');
            form.reset();
        });
    }
}

// メールアドレスバリデーション
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// メッセージ表示
function showMessage(message, type) {
    // 既存のメッセージを削除
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // 新しいメッセージを作成
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // スタイルを適用
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    if (type === 'success') {
        messageDiv.style.background = 'linear-gradient(135deg, #4CAF50, #388E3C)';
    } else {
        messageDiv.style.background = 'linear-gradient(135deg, #F44336, #D32F2F)';
    }
    
    document.body.appendChild(messageDiv);
    
    // 3秒後に自動削除
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 300);
    }, 3000);
}

// アニメーション効果
function initAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // アニメーション対象の要素
    const animatedElements = document.querySelectorAll('.feature-card, .gallery-item, .contact-method');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// フローティング要素のアニメーション
function initFloatingElements() {
    const floatingElements = document.querySelectorAll('.floating-element');
    
    floatingElements.forEach((element, index) => {
        // ランダムな動きを追加
        setInterval(() => {
            const randomX = Math.random() * 20 - 10;
            const randomY = Math.random() * 20 - 10;
            const randomRotate = Math.random() * 10 - 5;
            
            element.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${randomRotate}deg)`;
        }, 3000 + index * 1000);
    });
}

// ボタンホバーエフェクトの強化
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.cta-button, .contact-button, .submit-button');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// 画像プレースホルダーのアニメーション
document.addEventListener('DOMContentLoaded', function() {
    const imagePlaceholder = document.querySelector('.image-placeholder');
    
    if (imagePlaceholder) {
        // 軽いパルスアニメーション
        setInterval(() => {
            imagePlaceholder.style.transform = 'scale(1.02)';
            setTimeout(() => {
                imagePlaceholder.style.transform = 'scale(1)';
            }, 200);
        }, 4000);
    }
});

// スクロール時のヘッダー背景変更（削除 - 背景色変更を無効化）
// window.addEventListener('scroll', function() {
//     const scrollPosition = window.scrollY;
//     const hero = document.querySelector('.hero');
//     
//     if (hero) {
//         if (scrollPosition > 100) {
//             hero.style.background = 'linear-gradient(135deg, var(--color-pink-light) 0%, var(--color-white) 100%)';
//         } else {
//         hero.style.background = 'linear-gradient(135deg, var(--color-pink-light) 0%, var(--color-beige-light) 100%)';
//         }
//     }
// });

// CSSアニメーション用のスタイルを動的に追加
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
    }
    
    .hero-image {
        animation: fadeInUp 1s ease-out;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .feature-card:hover .feature-icon {
        animation: pulse 1s ease-in-out;
    }
`;
document.head.appendChild(style);

// タッチデバイス対応
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}

// スマートフォン最適化
function optimizeForMobile() {
    // ビューポートの設定
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
        viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
    }
    
    // タッチイベントの最適化
    const touchElements = document.querySelectorAll('.cta-button, .contact-button, .submit-button, .faq-question');
    
    touchElements.forEach(element => {
        element.addEventListener('touchstart', function(e) {
            this.style.transform = 'scale(0.98)';
        });
        
        element.addEventListener('touchend', function(e) {
            this.style.transform = 'scale(1)';
        });
    });
    
    // スクロールパフォーマンス最適化
    let ticking = false;
    
    function updateScroll() {
        ticking = false;
        // スクロール時の処理をここに追加
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateScroll);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
}

// スマートフォンでのフォーム最適化
function optimizeFormForMobile() {
    const formInputs = document.querySelectorAll('input, select, textarea');
    
    formInputs.forEach(input => {
        // iOSでのズーム防止
        input.addEventListener('focus', function() {
            if (window.innerWidth <= 768) {
                setTimeout(() => {
                    this.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 300);
            }
        });
        
        // 入力時の最適化
        input.addEventListener('input', function() {
            if (this.type === 'email') {
                // メールアドレス入力時の自動補完対応
                this.setAttribute('autocomplete', 'email');
            }
        });
    });
}

// スマートフォンでの画像最適化
function optimizeImagesForMobile() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // 遅延読み込み
        img.setAttribute('loading', 'lazy');
        
        // レスポンシブ画像対応
        if (window.innerWidth <= 768) {
            img.style.maxWidth = '100%';
            img.style.height = 'auto';
        }
    });
}

// スマートフォンでのパフォーマンス最適化
function optimizePerformanceForMobile() {
    // 不要なアニメーションを無効化（低スペックデバイス向け）
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        document.body.classList.add('low-performance');
    }
    
    // メモリ使用量の最適化
    window.addEventListener('beforeunload', function() {
        // イベントリスナーのクリーンアップ
        const elements = document.querySelectorAll('*');
        elements.forEach(element => {
            element.replaceWith(element.cloneNode(true));
        });
    });
}

// パフォーマンス最適化
window.addEventListener('load', function() {
    // 画像の遅延読み込み（実際の画像がある場合）
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}); 