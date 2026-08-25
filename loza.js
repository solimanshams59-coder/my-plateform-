// كود الجافاسكربت للتفاعل والتنقل
document.addEventListener('DOMContentLoaded', () => {
    
    // التمرير السلس لشريط التنقل وأزرار الهيرو
    const navLinks = document.querySelectorAll('nav a, .hero-card a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if(targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // تفاعل أزرار انضم للدرس
    const enrollButtons = document.querySelectorAll('.enroll-btn');
    enrollButtons.forEach(button => {
        button.addEventListener('click', () => {
            const contactSection = document.querySelector('#contact');
            contactSection.scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => {
                alert('أهلاً بك! تواصل معنا فوراً عبر الهاتف أو الواتساب الموجود في الأسفل لتأكيد حجز المادة.');
            }, 400);
        });
    });

});