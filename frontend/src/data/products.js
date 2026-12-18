// المنتجات المعروضة بالموقع. الصور موجودة في public/images/products
const products = [
    {
        id: 1,
        name: "شنطة لؤلؤ دائرية بالاسم",
        category: "name-bags",
        images: [
            { url: "/images/products/name-bags-1-1.webp" },
            { url: "/images/products/name-bags-1-2.webp" },
            { url: "/images/products/name-bags-1-3.webp" },
        ],
    },
    {
        id: 2,
        name: "شنطة فريم خضراء كريستال",
        category: "frame-bags",
        images: [
            { url: "/images/products/frame-bags-1-1.webp" },
            { url: "/images/products/frame-bags-1-2.webp" },
        ],
    },
    {
        id: 3,
        name: "شنطة بنات بأذنين وفيونكة",
        category: "girls-bags",
        images: [
            { url: "/images/products/girls-bags-1-1.webp" },
            { url: "/images/products/girls-bags-1-2.webp" },
            { url: "/images/products/girls-bags-1-3.webp" },
        ],
    },
    {
        id: 4,
        name: "شنطة كروشيه وردة حمراء",
        category: "crochet-bags",
        images: [
            { url: "/images/products/crochet-bags-1-1.webp" },
        ],
    },
    {
        id: 5,
        name: "شنطة خرز حمراء بفيونكة",
        category: "beaded-bags",
        images: [
            { url: "/images/products/beaded-bags-1-1.webp" },
            { url: "/images/products/beaded-bags-1-2.webp" },
        ],
    },
    {
        id: 6,
        name: "فانوس رمضان من اللؤلؤ",
        category: "beaded-gifts",
        images: [
            { url: "/images/products/beaded-gifts-1-1.webp" },
            { url: "/images/products/beaded-gifts-1-2.webp" },
            { url: "/images/products/beaded-gifts-1-3.webp" },
        ],
    },
    {
        id: 7,
        name: "شنطة كريستال شفافة بالاسم",
        category: "name-bags",
        images: [
            { url: "/images/products/name-bags-2-1.webp" },
            { url: "/images/products/name-bags-2-2.webp" },
        ],
    },
    {
        id: 8,
        name: "شنطة فريم لؤلؤ بفيونكة ساتان",
        category: "frame-bags",
        images: [
            { url: "/images/products/frame-bags-2-1.webp" },
            { url: "/images/products/frame-bags-2-2.webp" },
        ],
    },
    {
        id: 9,
        name: "شنطة الأرنوب الوردي",
        category: "girls-bags",
        images: [
            { url: "/images/products/girls-bags-2-1.webp" },
            { url: "/images/products/girls-bags-2-2.webp" },
        ],
    },
    {
        id: 10,
        name: "شنطة كروشيه وردة بيج وأزرق",
        category: "crochet-bags",
        images: [
            { url: "/images/products/crochet-bags-2-1.webp" },
            { url: "/images/products/crochet-bags-2-2.webp" },
        ],
    },
    {
        id: 11,
        name: "شنطة خرز سوداء بورود حمراء",
        category: "beaded-bags",
        images: [
            { url: "/images/products/beaded-bags-2-1.webp" },
            { url: "/images/products/beaded-bags-2-2.webp" },
            { url: "/images/products/beaded-bags-2-3.webp" },
        ],
    },
    {
        id: 12,
        name: "فانوس رمضان مضيء",
        category: "beaded-gifts",
        images: [
            { url: "/images/products/beaded-gifts-2-1.webp" },
            { url: "/images/products/beaded-gifts-2-2.webp" },
        ],
    },
    {
        id: 13,
        name: "شنطة قلب كريستال بالاسم",
        category: "name-bags",
        images: [
            { url: "/images/products/name-bags-3-1.webp" },
            { url: "/images/products/name-bags-3-2.webp" },
        ],
    },
    {
        id: 14,
        name: "شنطة فريم سوداء بفيونكة",
        category: "frame-bags",
        images: [
            { url: "/images/products/frame-bags-3-1.webp" },
            { url: "/images/products/frame-bags-3-2.webp" },
        ],
    },
    {
        id: 15,
        name: "شنطة بنات وردية بالتاج",
        category: "girls-bags",
        images: [
            { url: "/images/products/girls-bags-3-1.webp" },
        ],
    },
    {
        id: 16,
        name: "كلتش كروشيه بفيونكة",
        category: "crochet-bags",
        images: [
            { url: "/images/products/crochet-bags-3-1.webp" },
            { url: "/images/products/crochet-bags-3-2.webp" },
            { url: "/images/products/crochet-bags-3-3.webp" },
            { url: "/images/products/crochet-bags-3-4.webp" },
        ],
    },
    {
        id: 17,
        name: "شنطة خرز لؤلؤ كلاسيك",
        category: "beaded-bags",
        images: [
            { url: "/images/products/beaded-bags-3-1.webp" },
            { url: "/images/products/beaded-bags-3-2.webp" },
            { url: "/images/products/beaded-bags-3-3.webp" },
        ],
    },
    {
        id: 18,
        name: "ميدالية حرف من الخرز",
        category: "beaded-gifts",
        images: [
            { url: "/images/products/beaded-gifts-3-1.webp" },
            { url: "/images/products/beaded-gifts-3-2.webp" },
            { url: "/images/products/beaded-gifts-3-3.webp" },
            { url: "/images/products/beaded-gifts-3-4.webp" },
        ],
    },
    {
        id: 19,
        name: "شنطة لؤلؤ مع كيس ساتان ملون",
        category: "name-bags",
        images: [
            { url: "/images/products/name-bags-4-1.webp" },
            { url: "/images/products/name-bags-4-2.webp" },
            { url: "/images/products/name-bags-4-3.webp" },
        ],
    },
    {
        id: 20,
        name: "شنطة فريم كريستال بيضاء",
        category: "frame-bags",
        images: [
            { url: "/images/products/frame-bags-4-1.webp" },
            { url: "/images/products/frame-bags-4-2.webp" },
            { url: "/images/products/frame-bags-4-3.webp" },
        ],
    },
    {
        id: 21,
        name: "شنطة أميرة البابا",
        category: "girls-bags",
        images: [
            { url: "/images/products/girls-bags-4-1.webp" },
            { url: "/images/products/girls-bags-4-2.webp" },
            { url: "/images/products/girls-bags-4-3.webp" },
        ],
    },
    {
        id: 22,
        name: "شنطة كروشيه وردة خضراء",
        category: "crochet-bags",
        images: [
            { url: "/images/products/crochet-bags-4-1.webp" },
        ],
    },
    {
        id: 23,
        name: "شنطة خرز ملونة",
        category: "beaded-bags",
        images: [
            { url: "/images/products/beaded-bags-4-1.webp" },
        ],
    },
    {
        id: 24,
        name: "علبة هدية لؤلؤ مع عطر بالاسم",
        category: "beaded-gifts",
        images: [
            { url: "/images/products/beaded-gifts-4-1.webp" },
            { url: "/images/products/beaded-gifts-4-2.webp" },
            { url: "/images/products/beaded-gifts-4-3.webp" },
        ],
    },
    {
        id: 25,
        name: "شنطة سوداء بالحرف الأول",
        category: "name-bags",
        images: [
            { url: "/images/products/name-bags-5-1.webp" },
            { url: "/images/products/name-bags-5-2.webp" },
            { url: "/images/products/name-bags-5-3.webp" },
            { url: "/images/products/name-bags-5-4.webp" },
        ],
    },
    {
        id: 26,
        name: "شنطة فريم أسود وأحمر متدرج",
        category: "frame-bags",
        images: [
            { url: "/images/products/frame-bags-5-1.webp" },
        ],
    },
    {
        id: 27,
        name: "شنطة بنات بفيونكة سوداء",
        category: "girls-bags",
        images: [
            { url: "/images/products/girls-bags-5-1.webp" },
            { url: "/images/products/girls-bags-5-2.webp" },
        ],
    },
    {
        id: 28,
        name: "كلتش كروشيه أخضر ببروش كريستال",
        category: "crochet-bags",
        images: [
            { url: "/images/products/crochet-bags-5-1.webp" },
        ],
    },
    {
        id: 29,
        name: "شنطة خرز أبيض وأحمر متدرج",
        category: "beaded-bags",
        images: [
            { url: "/images/products/beaded-bags-5-1.webp" },
        ],
    },
    {
        id: 30,
        name: "صواني ضيافة من اللؤلؤ",
        category: "beaded-gifts",
        images: [
            { url: "/images/products/beaded-gifts-5-1.webp" },
            { url: "/images/products/beaded-gifts-5-2.webp" },
        ],
    },
    {
        id: 31,
        name: "شنطة لؤلؤ بالفراشة الذهبية",
        category: "name-bags",
        images: [
            { url: "/images/products/name-bags-6-1.webp" },
            { url: "/images/products/name-bags-6-2.webp" },
            { url: "/images/products/name-bags-6-3.webp" },
        ],
    },
    {
        id: 32,
        name: "شنطة فريم كريستال بشراشيب",
        category: "frame-bags",
        images: [
            { url: "/images/products/frame-bags-6-1.webp" },
            { url: "/images/products/frame-bags-6-2.webp" },
        ],
    },
    {
        id: 33,
        name: "شنطة كروشيه بغطاء نمر",
        category: "crochet-bags",
        images: [
            { url: "/images/products/crochet-bags-6-1.webp" },
        ],
    },
    {
        id: 34,
        name: "شنطة خرز سوداء دائرية",
        category: "beaded-bags",
        images: [
            { url: "/images/products/beaded-bags-6-1.webp" },
            { url: "/images/products/beaded-bags-6-2.webp" },
        ],
    },
    {
        id: 35,
        name: "شنطة خرز سوداء بفيونكة بيضاء",
        category: "beaded-bags",
        images: [
            { url: "/images/products/beaded-bags-7-1.webp" },
            { url: "/images/products/beaded-bags-7-2.webp" },
        ],
    },
]

export default products
