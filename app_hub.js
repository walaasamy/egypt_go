// app_hub.js - المخزن الشامل المحدث
const SHARED_DATA = {
    categories: [
        { id: 1, name: "مطاعم", icon: "🍔", description: "أشهى المأكولات والوجبات السريعة" },
        { id: 2, name: "ملابس وأزياء", icon: "👕", description: "أحدث صيحات الموضة والملابس" },
        { id: 3, name: "إلكترونيات", icon: "📱", description: "موبايلات، لابتوب، وأجهزة منزلية" },
        { id: 4, name: "إكسسوارات", icon: "💎", description: "ساعات، هدايا، ومجوهرات" },
        { id: 5, name: "كافيهات", icon: "☕", description: "أفضل أماكن القهوة والحلويات" },
        { id: 6, name: "صحة وتجميل", icon: "💄", description: "مكياج، عطور، ومنتجات عناية" }
    ],
    stores: [
        { id: 101, store_name: "برجر كينج", category_id: 1, city: "القاهرة", ads: 5 },
        { id: 102, store_name: "بيتزا هت", category_id: 1, city: "بني سويف", ads: 3 },
        { id: 103, store_name: "زارا زون", category_id: 2, city: "الإسكندرية", ads: 8 },
        { id: 104, store_name: "تيك ستور", category_id: 3, city: "الجيزة", ads: 12 },
        { id: 105, store_name: "جالاكسي للهدايا", category_id: 4, city: "القاهرة", ads: 2 },
        { id: 106, store_name: "ستاربكس", category_id: 5, city: "المنصورة", ads: 10 }
    ],

    offers: [
        { id: 1, store_id: 101, name: "وجبة توفير عائلية", price_before: 500, price_after: 350, status: "pending", image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400" },
        { id: 2, store_id: 103, name: "خصم الشتاء 40%", price_before: 2000, price_after: 1200, status: "active", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400" },
        { id: 3, store_id: 104, name: "سماعة ايربودز أصلية", price_before: 1200, price_after: 850, status: "pending", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" },
        { id: 4, store_id: 105, name: "طقم هدايا ملكي", price_before: 450, price_after: 300, status: "active", image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400" },
        { id: 5, store_id: 106, name: "اتنين قهوة بسعر واحدة", price_before: 180, price_after: 90, status: "pending", image: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?w=400" },
        { id: 6, store_id: 104, name: "موبايل S23 Ultra", price_before: 45000, price_after: 42000, status: "active", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400" }
    ]
};
