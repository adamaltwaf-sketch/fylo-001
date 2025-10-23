document.addEventListener('DOMContentLoaded', () => {
    console.log('موقع حسن الطواف للكهرباء جاهز للعمل!');

    // وظيفة بسيطة لتحريك الأزرار عند النقر (يمكن حذفها)
    const primaryCta = document.querySelector('.cta-primary');
    if (primaryCta) {
        primaryCta.addEventListener('click', (e) => {
            console.log('تم النقر على زر الاتصال الأساسي. الرقم هو: ' + primaryCta.href.replace('tel:', ''));
            // يمكنك هنا إضافة كود تتبع (Analytics) إذا كان الموقع يحتوي عليها
        });
    }
    
    // يمكن هنا إضافة كود لإظهار وإخفاء قائمة الخدمات (Navigation Menu) عند استخدام شاشات الموبايل
});