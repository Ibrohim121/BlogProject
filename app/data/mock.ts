export type Category = {
  id: string;
  name: string;
  description: string;
  color: string;
};

export type Author = {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
};

export type Post = {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  cover: string;
  authorId: string;
  categoryId: string;
  publishedAt: string;
  readTime: string;
  tags: string[];
};

export type Comment = {
  id: string;
  postId: string;
  name: string;
  role: string;
  message: string;
  createdAt: string;
};

export const categories: Category[] = [
  {
    id: "tech",
    name: "Texnologiya",
    description: "AI, dasturlash va mahsulot dizayni",
    color: "#F26B38",
  },
  {
    id: "travel",
    name: "Sayohat",
    description: "Yo'l, hikoya va tajribalar",
    color: "#1E5D5A",
  },
  {
    id: "culture",
    name: "Madaniyat",
    description: "Shahar hayoti, san'at va kitoblar",
    color: "#6C4B3A",
  },
  {
    id: "business",
    name: "Biznes",
    description: "Startaplar, strategiya va jamoalar",
    color: "#234C7C",
  },
];

export const authors: Author[] = [
  {
    id: "a1",
    name: "Dilnoza Karimova",
    role: "Bosh muharrir",
    bio: "Texnologiya va dizayn haqida yozadi, o'quvchilar uchun murakkab mavzularni sodda qilib tushuntiradi.",
    initials: "DK",
  },
  {
    id: "a2",
    name: "Jasur Tursunov",
    role: "Sayohat jurnalisti",
    bio: "Markaziy Osiyo bo'ylab sayohat qiladi va kichik shaharlardagi katta hikoyalarni topadi.",
    initials: "JT",
  },
  {
    id: "a3",
    name: "Malika Islomova",
    role: "Madaniyat sharhlovchisi",
    bio: "San'at, kitoblar va shahar madaniyatining yangi qatlamlarini kuzatadi.",
    initials: "MI",
  },
  {
    id: "a4",
    name: "Sardor Raximov",
    role: "Biznes analitik",
    bio: "Masofaviy jamoalar va mahsulot strategiyasi bo'yicha tadqiqotlar qiladi.",
    initials: "SR",
  },
];

export const posts: Post[] = [
  {
    id: "aurora-ux",
    title: "AI yordamida UX tadqiqotlarini tezlashtirish",
    excerpt:
      "Haqiqiy foydalanuvchi ehtiyojlarini yo'qotmasdan AI vositalari bilan tezkor tahlil qilish usullari.",
    content: [
      "Bugungi tezkor mahsulot sikllarida UX tadqiqotlari jamoaga energiya beradi. Biroq resurslar cheklanganda, AI yordamida so'rov natijalarini tahlil qilish, tematik xaritalar yaratish va asosiy signalni ajratish mumkin.",
      "Muhimi, avtomatlashtirilgan xulosalarni jamoaviy muhokama bilan tekshirish. Biz har bir sprintda ikki bosqichli tahlil jarayonini kiritdik: dastlab AI summary, so'ng esa intervyu yozuvlari bilan qo'lda verifikatsiya.",
      "Natijada, vaqt qisqaradi, ammo empatiya yo'qolmaydi. Bu usul ayniqsa kichik jamoalar uchun foydali: ular tadqiqotdan qochmasdan, tezkor qaror qabul qilishadi.",
      "Kelgusi bosqichda biz AI yordamida personani dinamik yangilashni rejalashtiryapmiz. Bu jamoaga doimiy ravishda foydalanuvchi haqida yangilangan tasavvur beradi.",
    ],
    cover: "/covers/aurora.svg",
    authorId: "a1",
    categoryId: "tech",
    publishedAt: "2026-03-12",
    readTime: "6 daqiqa",
    tags: ["AI", "UX", "Tadqiqot"],
  },
  {
    id: "samarkand-notes",
    title: "Samarqand tonglari: qadimiy ko'cha ritmlari",
    excerpt:
      "Registon atrofidagi tonggi sayrlar, bekat choyi va shahar uyg'onishining yumshoq ovozlari.",
    content: [
      "Samarqandda tong juda erta boshlanadi. Hali ko'chalar bo'sh bo'lgan paytda Registon maydoni atrofida yurish - shahar bilan sukunatdagi suhbatga o'xshaydi.",
      "Mahalliy choyxonada bekat choyi ichib o'tirganda, shahar asta-sekin jonlanadi. Choy isi, issiq non va eski devorlar orasidan kelayotgan shovqin uyg'unlashadi.",
      "Sayohatning eng yoqimli tomoni - shahar ritmini his qilish. Har bir burilishda yangi rang, yangi hikoya uchraydi.",
      "Agar siz tongda sayr qilishni yoqtirsangiz, Samarqand sizni xafa qilmaydi. Bu yerda vaqt sekinroq oqadigandek tuyuladi.",
    ],
    cover: "/covers/steppe.svg",
    authorId: "a2",
    categoryId: "travel",
    publishedAt: "2026-03-10",
    readTime: "5 daqiqa",
    tags: ["Samarqand", "Sayohat", "Hikoya"],
  },
  {
    id: "city-coffee",
    title: "Shahar qahvaxonalarida yangi avlod madaniyati",
    excerpt:
      "Kichik qahvaxonalarning katta roli: ijodiy uchrashuvlar va yangi odatlar haqida.",
    content: [
      "So'nggi yillarda shahar qahvaxonalari oddiy ichimlik joyidan ko'ra ko'proq narsani anglatmoqda. Bu yerda kichik jamoalar yig'iladi, ko'rgazma va kitob taqdimotlari o'tkaziladi.",
      "Yangi avlod uchun qahvaxona - bu ham ish, ham dam olish, ham uchrashuv maydoni. Shu bois, kichik dizayn detallaridan tortib, musiqagacha hammasi muhim rol o'ynaydi.",
      "Madaniyatning bu ko'rinishi shahar hayotiga yumshoqlik kiritadi. Shoshilinch ritm ichida qisqa pauza yaratadi.",
      "Agar siz ham shahar ichida bir oz ilhom izlayotgan bo'lsangiz, kichik qahvaxonalar siz uchun yangi boshlanish bo'lishi mumkin.",
    ],
    cover: "/covers/city.svg",
    authorId: "a3",
    categoryId: "culture",
    publishedAt: "2026-03-08",
    readTime: "4 daqiqa",
    tags: ["Qahvaxona", "Madaniyat", "Shahar"],
  },
  {
    id: "remote-teams",
    title: "Masofaviy jamoalar uchun ritm va ishonch",
    excerpt:
      "Jamoaviy ishda ishonchni saqlash va uzoq masofada ham bir xil ritm yaratish usullari.",
    content: [
      "Masofaviy jamoalarda eng katta chaqiriq - ritmni bir xil ushlab turish. Biz haftalik fokus seanslari va qisqa check-inlar orqali bu masalani yengillashtiramiz.",
      "Ishonch - jarayonning yuragi. Har bir a'zo o'zining natijasi emas, balki jarayondagi hissasi bilan ko'rinishi kerak. Shu sababli, yakuniy natijalar bilan birga oraliq yutuqlar ham nishonlanadi.",
      "Qisqa yozma yangilanishlar va umumiy kanalda ochiq muloqot masofani qisqartiradi. Jamoa o'zini bir xonada his qilishi uchun madaniyatga e'tibor beramiz.",
      "Natijada, jamoa har xil vaqt zonalarida bo'lsa ham, umumiy maqsadga bir tempda harakat qiladi.",
    ],
    cover: "/covers/atlas.svg",
    authorId: "a4",
    categoryId: "business",
    publishedAt: "2026-03-06",
    readTime: "7 daqiqa",
    tags: ["Jamoa", "Biznes", "Remote"],
  },
  {
    id: "mountain-trails",
    title: "Farg'ona vodiysida piyoda yo'llar",
    excerpt:
      "Oqtepa yo'llari, tog' havosi va yo'l-yo'lakay uchragan kichik qishloqlar haqida kundalik.",
    content: [
      "Farg'ona vodiysidagi yo'llar kutilmagan manzaralar bilan to'la. Har bir burilishda boshqacha ko'rinish, boshqacha havo.",
      "Tog' havosining yengilligi sayohatni osonlashtiradi. Eng qiziq joy - kichik qishloqlardagi mehmondo'stlik.",
      "Mahalliy odamlar bilan suhbat sayohatni chuqurlashtiradi. Ularning hikoyalari yo'lning o'zidek qadrli.",
      "Bu yo'llar nafaqat manzara, balki ichki tinchlik ham beradi. Shuning uchun har bir qadam o'zgacha tuyuladi.",
    ],
    cover: "/covers/mountain.svg",
    authorId: "a2",
    categoryId: "travel",
    publishedAt: "2026-03-03",
    readTime: "5 daqiqa",
    tags: ["Tog'", "Sayohat", "Tabiat"],
  },
  {
    id: "design-rituals",
    title: "Dizaynerlar uchun kunlik ritual: 30 daqiqalik fokus",
    excerpt:
      "Kichik ritual bilan fikrlar tartibi, kundalik fokus va kreativlikni boshqarish haqida.",
    content: [
      "Kreativ ishda tartib yo'qdek tuyuladi, lekin kichik ritual kunni yengil qiladi. 30 daqiqalik fokus seansi ishga kirishish uchun yetarli signal beradi.",
      "Biz har kuni bir xil vaqtda kichik sketching mashqini qilamiz. Bu miya uchun \"ishga kirishish\" tugmasi bo'lib xizmat qiladi.",
      "Ritualning kuchi shundaki, u kayfiyatga bog'liq emas. Siz shunchaki boshlaysiz, qolganini jarayon hal qiladi.",
      "Agar siz ham katta vazifalarni kichik bosqichlarga bo'lishni istasangiz, kunlik fokus rituali yordam beradi.",
    ],
    cover: "/covers/studio.svg",
    authorId: "a1",
    categoryId: "tech",
    publishedAt: "2026-02-28",
    readTime: "4 daqiqa",
    tags: ["Dizayn", "Ritual", "Fokus"],
  },
];

export const comments: Comment[] = [
  {
    id: "c1",
    postId: "aurora-ux",
    name: "Aziza Umarova",
    role: "Product manager",
    message: "AI summary + qo'lda verifikatsiya yondashuvi juda to'g'ri. Jamoamizda ham sinab ko'ramiz.",
    createdAt: "2026-03-13",
  },
  {
    id: "c2",
    postId: "aurora-ux",
    name: "Bekzod Aliyev",
    role: "UX researcher",
    message: "Personani dinamik yangilash g'oyasi zo'r. Qanday metrikalarni ishlatyapsiz?",
    createdAt: "2026-03-14",
  },
  {
    id: "c3",
    postId: "samarkand-notes",
    name: "Gulruh Safarova",
    role: "Sayohatchi",
    message: "Tonggi sayr bo'limi juda tasviriy yozilgan. Registon tonglari alohida sehrga ega.",
    createdAt: "2026-03-11",
  },
  {
    id: "c4",
    postId: "city-coffee",
    name: "Kamoliddin Qodirov",
    role: "Fotograf",
    message: "Qahvaxonalar haqidagi kuzatishlar real. Shahar ritmini yumshatadi, rosti.",
    createdAt: "2026-03-09",
  },
  {
    id: "c5",
    postId: "remote-teams",
    name: "Nigora Usmanova",
    role: "HR Lead",
    message: "Ritmni saqlash bo'yicha weekly focus seanslari yaxshi ishlaydi. Biz ham shunday qilamiz.",
    createdAt: "2026-03-07",
  },
  {
    id: "c6",
    postId: "mountain-trails",
    name: "Rustam Mirzayev",
    role: "Gid",
    message: "Farg'ona yo'llari haqidagi tasvirlar juda iliq. Mehmondo'stlik haqidagi qism aynan shunday.",
    createdAt: "2026-03-04",
  },
];

