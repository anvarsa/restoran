# OSHXONA — restoran boshqaruv demosi

Vanilla HTML, CSS va JavaScript. Server, npm yoki o‘rnatish shart emas: uchta faylni bir papkada saqlang va `index.html`ni brauzerda oching. Muqobil: `python3 -m http.server 8000` va `http://localhost:8000`.

## Sinov ssenariysi

1. **Ofitsant:** bo‘sh stolni tanlang, savatga ovqat qo‘shing va oshxonaga yuboring.
2. **Oshpaz:** buyurtmani boshlang, keyin «Tayyor» deb belgilang.
3. **Kassir:** naqd, karta yoki o‘tkazma usulini tanlab to‘lovni yoping. Naqd berilgan bo‘lsa, chekda qaytim ko‘rinadi. Chekni ko‘ring yoki chop eting.
4. **Buxgalter:** kunlik/oylik savdo, tannarx, operatsion xarajat va sof foyda yoki zararni ko‘ring. CSV eksport ham mavjud.
5. **Ombor:** retsept chiqimi, kam qoldiq va xarid kirimini tekshiring.
6. **Mijoz:** menyudan buyurtma berib, OS-raqami orqali uning holati va namuna chekini ko‘rishi mumkin.

Savdo kassada to‘langandan keyin hisobotga tushadi. Retseptdagi zaxira buyurtma yuborilganda olinadi; yangi ofitsant buyurtmasi bekor qilinsa, qaytariladi. Pul harakati va foyda alohida ko‘rsatiladi: zaxira xaridi pul chiqimi, sotilgan taom tannarxi esa natijadagi chegirma.

## Demo chegaralari

Ma’lumotlar `localStorage` orqali bitta brauzerda saqlanadi. Kabinetlar demo ko‘rinishlari, haqiqiy rol yoki autentifikatsiya emas. Bir necha qurilma sinxronlashmaydi. Haqiqiy buyurtma yuborilmaydi, pul olinmaydi va fiskal chek chiqmaydi. Namuna ma’lumot ishlating; maxfiy yoki real mijoz ma’lumotini kiritmang.
