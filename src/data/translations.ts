export type Language = 'en' | 'vi';

export const products = [
  {
    id: 1,
    name: { en: "Midnight Jasmine", vi: "Hoa Nhài Đêm" },
    price: { en: "$45.00", vi: "1.150.000đ" },
    category: { en: "Floral", vi: "Hương Hoa" },
    image: "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&q=80&w=800",
    description: {
      en: "A deep, intoxicating scent of blooming jasmine under the moonlight.",
      vi: "Hương thơm sâu lắng, say đắm của hoa nhài nở rộ dưới ánh trăng."
    }
  },
  {
    id: 2,
    name: { en: "Sandalwood & Cedar", vi: "Gỗ Đàn Hương & Tuyết Tùng" },
    price: { en: "$48.00", vi: "1.200.000đ" },
    category: { en: "Woody", vi: "Hương Gỗ" },
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=800",
    description: {
      en: "Warm, earthy notes of aged sandalwood paired with fresh cedarwood.",
      vi: "Hương thơm ấm áp, mộc mạc của gỗ đàn hương lâu năm kết hợp với gỗ tuyết tùng tươi mát."
    }
  },
  {
    id: 3,
    name: { en: "Vanilla Bourbon", vi: "Vani Bourbon" },
    price: { en: "$42.00", vi: "1.050.000đ" },
    category: { en: "Sweet", vi: "Hương Ngọt" },
    image: "https://images.unsplash.com/photo-1595122245592-45429785de18?auto=format&fit=crop&q=80&w=800",
    description: {
      en: "Rich vanilla bean infused with the smoky warmth of fine bourbon.",
      vi: "Hạt vani đậm đà hòa quyện với hơi ấm khói của rượu bourbon hảo hạng."
    }
  },
  {
    id: 4,
    name: { en: "Bergamot & Sea Salt", vi: "Cam Bergamot & Muối Biển" },
    price: { en: "$45.00", vi: "1.150.000đ" },
    category: { en: "Fresh", vi: "Hương Tươi Mát" },
    image: "https://images.unsplash.com/photo-1572726729207-a78d6feb18d7?auto=format&fit=crop&q=80&w=800",
    description: {
      en: "Crisp citrus notes of bergamot balanced with the saltiness of the ocean.",
      vi: "Hương cam quýt tươi mát của cam bergamot cân bằng với vị mặn của đại dương."
    }
  },
  {
    id: 5,
    name: { en: "Rose & Oud", vi: "Hoa Hồng & Trầm Hương" },
    price: { en: "$55.00", vi: "1.400.000đ" },
    category: { en: "Floral", vi: "Hương Hoa" },
    image: "https://images.unsplash.com/photo-1605651202774-7d573fd3f12d?auto=format&fit=crop&q=80&w=800",
    description: {
      en: "A luxurious blend of damask rose and rich, smoky oud wood.",
      vi: "Sự pha trộn sang trọng của hoa hồng damask và gỗ trầm hương khói đậm đà."
    }
  },
  {
    id: 6,
    name: { en: "Eucalyptus Mint", vi: "Bạch Đàn & Bạc Hà" },
    price: { en: "$40.00", vi: "1.000.000đ" },
    category: { en: "Fresh", vi: "Tươi Mát" },
    image: "https://images.unsplash.com/photo-1608528577891-eb055944f2e7?auto=format&fit=crop&q=80&w=800",
    description: {
      en: "Invigorating eucalyptus paired with cooling peppermint leaves.",
      vi: "Bạch đàn tràn đầy sinh lực kết hợp với lá bạc hà mát lạnh."
    }
  }
];

export const translations = {
  en: {
    nav: {
      shop: "Shop",
      aboutUs: "About Us",
      scentJournal: "Scent Journal",
      services: "Services",
      contact: "Contact",
      account: "Account",
      
      luxuryCandles: "Luxury Candles",
      aromatherapyCandles: "Aromatherapy Candles",
      giftSets: "Gift Sets",
      candleAccessories: "Candle Accessories",
      explore: "Explore",
      newArrivals: "New Arrivals",
      bestSellers: "Best Sellers",
      onSale: "On Sale",

      ourStory: "Our Story",
      safetyIngredients: "Safety & Ingredients",

      candleCareTips: "Candle Care Tips",
      scentMeanings: "Scent Meanings",

      corporateGifts: "Corporate Gifts & Bulk Orders",
      workshops: "Candle Making Workshop",

      faq: "FAQ",
      shippingInfo: "Shipping Info",
      howToOrder: "How to Order",
      loyaltyClub: "Loyalty Club",
    },
    hero: {
      subtitle: "Artisanal Home Fragrance",
      title1: "Illuminate",
      title2: "Your Senses",
      shopBtn: "Shop Collection",
      discoverBtn: "Discover Fragrances",
      scroll: "Scroll to explore"
    },
    featured: {
      subtitle: "Curated Selection",
      title: "Featured Collection",
      viewAll: "View All Products",
      quickAdd: "Quick Add"
    },
    craft: {
      subtitle: "Our Philosophy",
      title1: "Hand-poured with",
      title2: "Intention & Soul",
      desc: "Every CANDÉLLER candle is a testament to the art of slow living. We use 100% natural soy wax, lead-free cotton wicks, and premium fragrance oils to ensure a clean, long-lasting burn that transforms your space into a sanctuary.",
      waxTitle: "Natural Wax",
      waxDesc: "Sustainably sourced soy wax for a clean, non-toxic experience.",
      scentTitle: "Artisan Scents",
      scentDesc: "Complex fragrance profiles designed by master perfumers.",
      learnBtn: "Learn Our Process"
    },
    testimonial: {
      quote: "\"The scent profile is unlike any other candle I've owned. It fills the room without being overpowering, creating the perfect evening atmosphere.\"",
      author: "Eleanor Vance",
      role: "Interior Designer"
    },
    newsletter: {
      title: "Join the Circle",
      desc: "Subscribe to receive updates on new collections, exclusive offers, and the art of home fragrance.",
      placeholder: "Your email address",
      btn: "Subscribe"
    },
    footer: {
      desc: "Crafting moments of serenity through the art of artisanal home fragrance.",
      shop: "Shop",
      shopLinks: ["Luxury Candles", "Gift Sets", "Accessories", "New Arrivals"],
      about: "About Us",
      aboutLinks: ["Our Story", "Safety & Ingredients"],
      services: "Services",
      servicesLinks: ["Corporate Gifts", "Workshops"],
      contact: "Contact",
      contactLinks: ["FAQ", "Shipping Info", "How to Order", "Loyalty Club"],
      follow: "Follow",
      rights: "© 2024 CANDÉLLER. All Rights Reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service"
    },
    shop: {
      title: "All Products",
      filters: "Filters",
      sort: "Sort By",
      addToCart: "Add to Cart",
      outOfStock: "Out of Stock"
    },
    about: {
      title: "Our Story",
      subtitle: "The Art of Slow Living",
      content1: "Founded in 2024, CANDÉLLER was born from a simple desire: to create moments of pause in an increasingly fast-paced world. We believe that fragrance has the power to transform not just a space, but a state of mind.",
      content2: "Every candle is meticulously hand-poured in our studio using only the finest natural ingredients. We source our soy wax sustainably and work with master perfumers to develop complex, evocative scent profiles that tell a story.",
      content3: "Our commitment to quality extends beyond the product itself. We are dedicated to sustainable practices, from our recyclable packaging to our carbon-neutral shipping options. When you light a CANDÉLLER candle, you are not just illuminating a room; you are embracing a philosophy of mindful living."
    }
  },
  vi: {
    nav: {
      shop: "Cửa Hàng",
      aboutUs: "Về Chúng Tôi",
      scentJournal: "Tạp Chí Hương",
      services: "Dịch Vụ",
      contact: "Liên Hệ",
      account: "Tài Khoản",
      
      luxuryCandles: "Nến Thơm Cao Cấp",
      aromatherapyCandles: "Nến Thơm Trị Liệu",
      giftSets: "Set Quà Tặng",
      candleAccessories: "Phụ Kiện Nến",
      explore: "Khám Phá",
      newArrivals: "Hàng Mới Về",
      bestSellers: "Bán Chạy Nhất",
      onSale: "Đang Giảm Giá",

      ourStory: "Câu Chuyện",
      safetyIngredients: "An Toàn & Thành Phần",

      candleCareTips: "Mẹo Chăm Sóc Nến",
      scentMeanings: "Ý Nghĩa Mùi Hương",

      corporateGifts: "Quà Tặng Doanh Nghiệp",
      workshops: "Workshop Làm Nến",

      faq: "Câu Hỏi Thường Gặp",
      shippingInfo: "Thông Tin Giao Hàng",
      howToOrder: "Cách Thức Đặt Hàng",
      loyaltyClub: "Câu Lạc Bộ Khách Hàng",
    },
    hero: {
      subtitle: "Nến Thơm Thủ Công",
      title1: "Đánh Thức",
      title2: "Mọi Giác Quan",
      shopBtn: "Mua Sắm Ngay",
      discoverBtn: "Khám Phá Mùi Hương",
      scroll: "Cuộn để khám phá"
    },
    featured: {
      subtitle: "Tuyển Chọn Tinh Tế",
      title: "Bộ Sưu Tập Nổi Bật",
      viewAll: "Xem Tất Cả Sản Phẩm",
      quickAdd: "Thêm Nhanh"
    },
    craft: {
      subtitle: "Triết Lý Của Chúng Tôi",
      title1: "Chế Tác Bằng",
      title2: "Tâm Huyết & Đam Mê",
      desc: "Mỗi ngọn nến CANDÉLLER là minh chứng cho nghệ thuật sống chậm. Chúng tôi sử dụng 100% sáp đậu nành tự nhiên, bấc cotton không chì và tinh dầu cao cấp để đảm bảo ngọn lửa cháy sạch, bền lâu, biến không gian của bạn thành một nơi tôn nghiêm.",
      waxTitle: "Sáp Tự Nhiên",
      waxDesc: "Sáp đậu nành nguồn gốc bền vững cho trải nghiệm sạch, không độc hại.",
      scentTitle: "Hương Thơm Nghệ Thuật",
      scentDesc: "Hồ sơ hương thơm phức tạp được thiết kế bởi các bậc thầy pha chế.",
      learnBtn: "Tìm Hiểu Quy Trình"
    },
    testimonial: {
      quote: "\"Hồ sơ mùi hương không giống bất kỳ loại nến nào khác mà tôi từng sở hữu. Nó lấp đầy căn phòng mà không quá nồng, tạo ra một bầu không khí buổi tối hoàn hảo.\"",
      author: "Eleanor Vance",
      role: "Nhà Thiết Kế Nội Thất"
    },
    newsletter: {
      title: "Tham Gia Cùng Chúng Tôi",
      desc: "Đăng ký để nhận thông tin cập nhật về các bộ sưu tập mới, ưu đãi độc quyền và nghệ thuật hương thơm không gian.",
      placeholder: "Địa chỉ email của bạn",
      btn: "Đăng Ký"
    },
    footer: {
      desc: "Kiến tạo những khoảnh khắc bình yên qua nghệ thuật nến thơm thủ công.",
      shop: "Cửa Hàng",
      shopLinks: ["Nến Cao Cấp", "Set Quà Tặng", "Phụ Kiện", "Hàng Mới Về"],
      about: "Về Chúng Tôi",
      aboutLinks: ["Câu Chuyện", "An Toàn & Thành Phần"],
      services: "Dịch Vụ",
      servicesLinks: ["Quà Tặng Doanh Nghiệp", "Workshop"],
      contact: "Liên Hệ",
      contactLinks: ["Câu Hỏi Thường Gặp", "Giao Hàng", "Cách Đặt Hàng", "Khách Hàng Thân Thiết"],
      follow: "Theo Dõi",
      rights: "© 2024 CANDÉLLER. Đã đăng ký Bản quyền.",
      privacy: "Chính Sách Bảo Mật",
      terms: "Điều Khoản Dịch Vụ"
    },
    shop: {
      title: "Tất Cả Sản Phẩm",
      filters: "Bộ Lọc",
      sort: "Sắp Xếp",
      addToCart: "Thêm Vào Giỏ",
      outOfStock: "Hết Hàng"
    },
    about: {
      title: "Câu Chuyện Của Chúng Tôi",
      subtitle: "Nghệ Thuật Sống Chậm",
      content1: "Được thành lập vào năm 2024, CANDÉLLER ra đời từ một mong muốn đơn giản: tạo ra những khoảnh khắc tạm dừng trong một thế giới ngày càng hối hả. Chúng tôi tin rằng hương thơm có sức mạnh biến đổi không chỉ một không gian, mà còn cả một trạng thái tâm trí.",
      content2: "Mỗi ngọn nến đều được đổ tay tỉ mỉ trong studio của chúng tôi bằng cách sử dụng những nguyên liệu tự nhiên tốt nhất. Chúng tôi tìm nguồn sáp đậu nành bền vững và làm việc với các bậc thầy pha chế để phát triển các cấu trúc hương thơm phức tạp, gợi cảm xúc và kể một câu chuyện.",
      content3: "Cam kết về chất lượng của chúng tôi vượt xa bản thân sản phẩm. Chúng tôi tận tâm với các thực hành bền vững, từ bao bì có thể tái chế đến các tùy chọn vận chuyển trung hòa carbon. Khi bạn thắp sáng một ngọn nến CANDÉLLER, bạn không chỉ chiếu sáng một căn phòng; bạn đang đón nhận một triết lý sống chánh niệm."
    }
  }
};
