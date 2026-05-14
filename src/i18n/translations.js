/**
 * translations.js — bilingual dictionary for the storefront and admin.
 *
 * Translation principle (per Sir's direction): never transliterate English
 * into Bengali script. Always translate to a proper Bengali word.
 *   - "Shop" → "সংগ্রহ" (collection), not "শপ"
 *   - "Home" → "মূল পাতা", not "হোম"
 *   - "Cart" → "ঝুড়ি" (basket), not "কার্ট"
 *   - "Furniture" → "আসবাবপত্র", not "ফার্নিচার"
 *   - "Atelier" → "কারিগরশালা", not "আতেলিয়ের"
 *
 * Proper nouns that stay in their original form (so the brand reads the
 * same in both languages):
 *   - "Tomashia Royale" — the brand wordmark
 *   - Product names like "Aurelia Velvet Sofa" — designed product names
 *   - Email addresses, phone numbers, URLs
 *
 * Keys are dot-paths reached via t('section.key'). Missing Bengali keys
 * fall back to English at runtime (see LanguageContext.jsx).
 */

export const LANGS = {
  en: { code: 'en', label: 'English', short: 'EN' },
  bn: { code: 'bn', label: 'বাংলা', short: 'বাং' },
};

export const translations = {
  en: {
    brand: {
      name: 'Tomashia Royale',
      tagline: 'Elegance Meets Comfort',
      atelierLine: 'Furniture from Nasirnagar, Brahmanbaria',
      atelierLineShort: 'Furniture · Nasirnagar',
    },

    nav: {
      home: 'Home',
      shop: 'Shop',
      about: 'About',
      contact: 'Contact',
      search: 'Search',
      cart: 'Cart',
      account: 'Account',
      admin: 'Admin',
      menu: 'Menu',
      close: 'Close',
      skipToContent: 'Skip to content',
      shopByRoom: 'Shop by Room',
      visitAtelier: 'Visit Our Showroom',
      atelierAdmin: 'Admin Panel',
      primaryNav: 'Main',
    },

    search: {
      title: 'Search Furniture',
      placeholder: 'Try "walnut bed", "velvet sofa", "dining table"…',
      trending: 'Popular',
      terms: ['Velvet Sofa', 'Walnut Bed', 'Dining Table', 'Bar Cabinet', 'Office Chair'],
    },

    categories: {
      'Living Room': 'Living Room',
      Bedroom: 'Bedroom',
      Dining: 'Dining',
      Office: 'Office',
      'Office Furniture': 'Office Furniture',
    },

    productCard: {
      addToCart: 'Add to Cart',
      saveToWishlist: 'Save',
    },

    productTags: {
      Bestseller: 'Bestseller',
      New: 'New',
      Limited: 'Limited',
      Trending: 'Popular',
    },

    hero: {
      eyebrow: 'Tomashia Royale · Made in Brahmanbaria',
      headline: ['Elegance', 'Meets', 'Comfort.'],
      body:
        'Premium furniture for your home and office. Made by hand, built to last for years.',
      ctaPrimary: 'Shop Now',
      ctaSecondary: "How It's Made",
      scroll: 'Scroll',
    },

    marquee: [
      'Made in Brahmanbaria',
      'Solid Wood',
      'Hand-Stitched Cushions',
      'Built to Last',
      'Made to Order',
      'Hand Finished',
    ],

    featuredCategories: {
      eyebrow: 'Our Furniture',
      title: 'Furniture for every room.',
      subtitle:
        'Find what you need for every part of your home. From the living room to the bedroom, we have it all.',
      cta: 'Shop',
      blurbs: {
        'Living Room': 'Sofas, chairs, and coffee tables.',
        Bedroom: 'Beds, dressers, and bedside tables.',
        Dining: 'Dining tables for family meals.',
        'Office Furniture': 'Desks and shelves for work.',
      },
    },

    trending: {
      eyebrow: 'Bestsellers',
      title: 'Our most popular furniture.',
      subtitle:
        'What people are buying right now. All made to order, finished by hand.',
      filters: ['All', 'Living Room', 'Bedroom', 'Dining', 'Office'],
      empty: 'Nothing in this category yet. Please check back soon.',
      viewAll: 'See All Furniture',
    },

    craftsmanship: {
      eyebrow: "How It's Made",
      titleA: 'Furniture made to ',
      titleEmphasis: 'last',
      titleB: ' a lifetime.',
      body:
        'Every piece is made by hand in our Brahmanbaria workshop. We use solid teak and walnut, traditional wood joinery, and natural oil finishes. Cushions are sewn by hand on dried wood frames. Built to last for many years.',
      cta: 'Our Story',
      stats: [
        { value: 'Any', label: 'Wood, any design' },
        { value: '100%', label: 'Solid wood' },
        { value: '12wk', label: 'Build time' },
        { value: '∞', label: 'Lifetime warranty' },
      ],
    },

    testimonials: {
      eyebrow: 'What People Say',
      title: 'Loved by our customers.',
      quotes: [
        {
          quote:
            'The dining table feels solid and well made. The weight, the finish — everything is right.',
          name: 'Anika R.',
          place: 'Dhaka',
        },
        {
          quote:
            "I've furnished three homes. Tomashia Royale is the only place where every drawer still works like new.",
          name: 'Faisal H.',
          place: 'Chittagong',
        },
        {
          quote:
            'The team in Brahmanbaria took great care with my order. Patient, helpful, and excellent.',
          name: 'Studio M.',
          place: 'Interior Design, Sylhet',
        },
      ],
    },

    visitAtelier: {
      eyebrow: 'Visit Our Showroom',
      title: 'Come see the wood. Try the chair.',
      body:
        "Our showroom in Brahmanbaria is open by appointment. Bring your room plan — we'll show you fabric samples, wood samples, and serve you tea.",
      cardEyebrow: 'Brahmanbaria',
      cardTitle: 'Tomashia Royale Showroom',
      cardHours: 'By appointment · Sunday — Thursday\n10:00 AM — 7:00 PM',
      ctaBook: 'Book a Visit',
      ctaCall: 'Call Us',
    },

    footer: {
      taglineShort: 'Elegance Meets Comfort',
      blurb:
        'Quality furniture, made by hand in Brahmanbaria. Built to last for many years.',
      newsletterEyebrow: 'Newsletter',
      newsletterCta: 'Subscribe',
      newsletterPlaceholder: 'your@email.com',
      newsletterNote: 'Get updates on new furniture and special events. No spam.',
      colDiscover: 'Shop',
      colHouse: 'About',
      colVisit: 'Visit',
      links: {
        shopAll: 'All Furniture',
        livingRoom: 'Living Room',
        bedroom: 'Bedroom',
        dining: 'Dining',
        office: 'Office',
        ourStory: 'Our Story',
        craftsmanship: "How It's Made",
        materials: 'Materials',
        tradeProgram: 'Trade Program',
        press: 'Press',
      },
      labels: { address: 'Address', phone: 'Phone', email: 'Email', hours: 'Hours' },
      atelierName: 'Tomashia Royale Showroom',
      address: 'Tomashia Market, near Adhunik Multicare,\nNasirnagar, Brahmanbaria',
      bottom: {
        rights: 'All rights reserved.',
        privacy: 'Privacy',
        terms: 'Terms',
        shipping: 'Shipping & Returns',
        adminLink: 'Admin',
      },
    },

    /* ------------------------ Storefront pages ------------------------- */

    shopPage: {
      crumbHome: 'Home',
      crumbShop: 'Shop',
      eyebrow: 'All Furniture',
      title: 'All Our Furniture',
      subtitle:
        'Browse everything we make. Filter by room, material, or price. Every piece is made to order in Brahmanbaria.',
      trust: [
        ['Free Delivery', 'On orders over Tk. 50,000 across Bangladesh'],
        ['Lifetime Warranty', 'On every wood frame'],
        ['Made to Order', 'Ready in 8 to 12 weeks'],
        ['Free Design Help', 'Talk to our team'],
      ],
      sort: 'Sort',
      sortOptions: {
        featured: 'Featured',
        'price-asc': 'Price · Low to High',
        'price-desc': 'Price · High to Low',
        rating: 'Highest Rated',
        newest: 'Newest',
      },
      pieces: 'items',
      piecesIn: 'in',
      filters: 'Filters',
      filterRoom: 'Room',
      filterMaterial: 'Material',
      filterPrice: 'Max Price',
      priceMin: 'Tk. 20,000',
      priceUpTo: 'Up to',
      reset: 'Clear all filters',
      resetCta: 'Clear Filters',
      loadMore: 'Show More',
      remaining: 'left',
      emptyTitle: 'No furniture matches these filters.',
      emptyBody:
        'Try raising the price limit or clearing a material.',
      showPieces: 'Show',
      showPiecesAfter: 'Items',
    },

    aboutPage: {
      crumbHome: 'Home',
      crumbAbout: 'About',
      eyebrow: 'Our Story',
      title: 'Quality furniture, made one at a time.',
      subtitle:
        'We started Tomashia Royale in Brahmanbaria with a simple belief: good furniture should last longer than the trends around it.',
      manifestoEyebrow: 'Why We Make Furniture',
      manifestoTitle: 'Built to Last',
      manifestoBody: [
        'We started Tomashia Royale because most furniture today is made cheaply and breaks fast. Our furniture is built slowly and properly. We use traditional wood joinery that has worked for centuries.',
        'Every Tomashia Royale piece is made in our Brahmanbaria workshop by one craftsman, from raw wood to final wax. They sign the underside when done. The furniture is not perfect — it is handmade, which means each piece is unique.',
        'We make furniture for people who care about quality. If that is you, you will notice the difference the moment you sit down.',
      ],
      processEyebrow: 'How We Make It',
      processTitle: 'From wood to your home.',
      processSubtitle: 'Twelve weeks. Four steps. One craftsman per piece.',
      process: [
        {
          step: '01',
          title: 'Wood Selection',
          body:
            'We use solid teak, walnut, and oak from trusted suppliers. Every plank is hand-picked.',
        },
        {
          step: '02',
          title: 'Drying',
          body:
            'Wood is dried in a kiln to 8% moisture before we use it. This stops it from warping later.',
        },
        {
          step: '03',
          title: 'Hand Building',
          body:
            'Every piece is made by one craftsman, start to finish. We use traditional wood joinery — no staples or glue-only joints.',
        },
        {
          step: '04',
          title: 'Hand Finishing',
          body:
            'We finish with natural oils and waxes, rubbed in by hand. Cushions are sewn by hand.',
        },
      ],
      materialsEyebrow: 'Our Materials',
      materialsTitle: 'Honest about what we use.',
      materialsSubtitle:
        'Here is every material we use. No hidden mixes, no marketing tricks.',
      materials: [
        { name: 'Solid Teak', note: 'Hand-picked · oil finished' },
        { name: 'American Walnut', note: 'Dark color, tight grain · oil finished' },
        { name: 'Smoked Oak', note: 'Smoked for color · wax finished' },
        { name: 'Hand-Cast Brass', note: 'Cast by hand · no coating' },
        { name: 'Full-Grain Leather', note: 'Natural tanning · ages well' },
        { name: 'Hand-Woven Wool', note: 'Wool blend · made in small batches' },
      ],
      valuesEyebrow: 'What We Stand For',
      valuesTitle: 'What we will not compromise on.',
      values: [
        { title: 'Sustainable Wood', body: 'Trusted suppliers. We know where every plank comes from.' },
        { title: 'Made by One Person', body: 'One craftsman per piece, start to finish.' },
        { title: 'Lifetime Warranty', body: 'All wood frames are covered for life. We fix it, not you.' },
        { title: 'Safe Finishes', body: 'Natural oils and waxes. No harsh chemicals.' },
      ],
      atelierEyebrow: 'Our Showroom',
      atelierTitle: 'Come see the wood. Try the chair.',
      atelierBody:
        "Our showroom in Brahmanbaria is open by appointment. Bring your room plan — we'll show you samples.",
      atelierBook: 'Book a Visit',
      atelierBrowse: 'Browse Furniture',
    },

    contactPage: {
      crumbHome: 'Home',
      crumbContact: 'Contact',
      eyebrow: 'Get in Touch',
      title: "We'd love to hear from you.",
      subtitle:
        'Have a question? Need a custom piece? Want to visit our showroom? Write to us, call, or come by.',
      sideEyebrow: 'Our Showroom',
      sideTitle: 'Visit us in Brahmanbaria.',
      sideBody: 'We work by appointment so we can give you our full attention.',
      labels: { address: 'Address', phone: 'Phone', email: 'Email', hours: 'Hours' },
      address: 'Tomashia Royale Showroom\nTomashia Market, near Adhunik Multicare\nNasirnagar, Brahmanbaria',
      hours: 'Sunday — Thursday · 10:00 AM — 7:00 PM\nFriday — Saturday · By appointment',
      formEyebrow: 'Send a Message',
      formTitle: 'We reply within 48 hours.',
      formName: 'Name',
      formNamePh: 'Full name',
      formEmail: 'Email',
      formEmailPh: 'you@example.com',
      formPhone: 'Phone (optional)',
      formPhonePh: '+880 ...',
      formInterest: 'About',
      interests: [
        'General Question',
        'Custom Order',
        'Trade & Interior Designers',
        'Press',
        'Showroom Visit',
      ],
      formMessage: 'Message',
      formMessagePh: 'Tell us about your home, the furniture you want, or your question…',
      formSend: 'Send Message',
      formSending: 'Sending…',
      formConsent:
        'By sending this message, you agree we can use your details to reply. We never share them.',
      errName: 'Please enter your name.',
      errEmail: 'Please enter a valid email.',
      errMessage: 'Please write a short message.',
      successTitle: 'Thanks for your message!',
      successBody:
        "We'll reply within two working days. In the meantime, feel free to browse our furniture.",
      faqEyebrow: 'Common Questions',
      faqTitle: 'Questions we get often.',
      faqs: [
        {
          q: 'How long does an order take?',
          a: 'Each piece is made to order. Standard delivery is 8 to 12 weeks after you confirm the order. Custom orders may take longer.',
        },
        {
          q: 'Do you deliver outside Brahmanbaria?',
          a: 'Yes, we deliver across Bangladesh. Free delivery on orders over Tk. 50,000. Our team will arrange a delivery time with you.',
        },
        {
          q: 'Can I order a custom piece?',
          a: "Yes. Most of our work is made to your size. Send us your room plan, reference photos, and budget through this form. We'll reply within two working days.",
        },
        {
          q: "What's your warranty?",
          a: 'Every wood frame is covered for life. Cushions, leather, and finishes are covered for five years.',
        },
        {
          q: 'Do you offer trade discounts?',
          a: 'Yes. Interior designers, architects, and hotels get a trade discount. Select "Trade & Interior Designers" above when you contact us.',
        },
      ],
    },

    placeholder: {
      eyebrow: 'Coming Soon',
      body:
        'This page is still being built. For now, please go back to our home page.',
      cta: 'Back to Home',
      notFound: 'Page not found',
    },

    /* ----------------------------- Admin ------------------------------- */

    admin: {
      brand: 'Admin Panel',
      nav: {
        dashboard: 'Dashboard',
        products: 'Products',
        orders: 'Orders',
        customers: 'Customers',
        settings: 'Settings',
      },
      viewStorefront: 'View Website',
      reset: 'Reset Demo Data',
      signOut: 'Sign Out',
      storefront: 'Website',
      dashboardTitle: 'Dashboard',
      dashboardDescription:
        "A quick view of your store — orders, sales, and what's happening today.",
    },
  },

  /* ============================================================ */
  /*  বাংলা                                                        */
  /* ============================================================ */
  bn: {
    brand: {
      name: 'Tomashia Royale',
      tagline: 'সৌন্দর্য আর আরাম একসাথে',
      atelierLine: 'আসবাবপত্র · নাসিরনগর, ব্রাহ্মণবাড়িয়া',
      atelierLineShort: 'আসবাবপত্র · নাসিরনগর',
    },

    nav: {
      home: 'মূল পাতা',
      shop: 'সংগ্রহ',
      about: 'আমাদের কথা',
      contact: 'যোগাযোগ',
      search: 'খুঁজুন',
      cart: 'ঝুড়ি',
      account: 'অ্যাকাউন্ট',
      admin: 'প্রশাসন',
      menu: 'তালিকা',
      close: 'বন্ধ',
      skipToContent: 'মূল অংশে যান',
      shopByRoom: 'ঘর অনুযায়ী দেখুন',
      visitAtelier: 'আমাদের দোকান দেখুন',
      atelierAdmin: 'প্রশাসন',
      primaryNav: 'মূল',
    },

    search: {
      title: 'আসবাব খুঁজুন',
      placeholder: 'যেমন "কাঠের খাট", "মখমলের সোফা", "খাবার টেবিল"…',
      trending: 'জনপ্রিয়',
      terms: ['মখমলের সোফা', 'কাঠের খাট', 'খাবার টেবিল', 'বার আলমারি', 'অফিসের চেয়ার'],
    },

    categories: {
      'Living Room': 'বসার ঘর',
      Bedroom: 'শোবার ঘর',
      Dining: 'খাবার ঘর',
      Office: 'অফিস',
      'Office Furniture': 'অফিসের আসবাব',
    },

    productCard: {
      addToCart: 'ঝুড়িতে রাখুন',
      saveToWishlist: 'পছন্দে রাখুন',
    },

    productTags: {
      Bestseller: 'সবচেয়ে জনপ্রিয়',
      New: 'নতুন',
      Limited: 'সীমিত',
      Trending: 'জনপ্রিয়',
    },

    hero: {
      eyebrow: 'Tomashia Royale · ব্রাহ্মণবাড়িয়ায় তৈরি',
      headline: ['সৌন্দর্য', 'মিশেছে', 'আরামে।'],
      body:
        'আপনার ঘর ও অফিসের জন্য ভালো মানের আসবাব। হাতে তৈরি, অনেক বছর টিকে থাকে।',
      ctaPrimary: 'এখনই দেখুন',
      ctaSecondary: 'কীভাবে তৈরি করি',
      scroll: 'নিচে যান',
    },

    marquee: [
      'ব্রাহ্মণবাড়িয়ায় হাতে তৈরি',
      'খাঁটি কাঠ',
      'হাতে সেলাই করা গদি',
      'টেকসই কাঠের জোড়া',
      'চাহিদামতো তৈরি',
      'হাতে ফিনিশিং',
    ],

    featuredCategories: {
      eyebrow: 'আমাদের আসবাব',
      title: 'প্রতিটি ঘরের জন্য আসবাব।',
      subtitle:
        'আপনার ঘরের প্রতিটি অংশের জন্য যা দরকার, এখানে সব পাবেন। বসার ঘর থেকে শোবার ঘর — সবকিছু।',
      cta: 'দেখুন',
      blurbs: {
        'Living Room': 'সোফা, চেয়ার, এবং চা-টেবিল।',
        Bedroom: 'খাট, আলমারি, এবং পাশের টেবিল।',
        Dining: 'পরিবারের সাথে খাবার জন্য টেবিল।',
        'Office Furniture': 'কাজের জন্য টেবিল ও তাক।',
      },
    },

    trending: {
      eyebrow: 'সবচেয়ে জনপ্রিয়',
      title: 'এখন সবার পছন্দের আসবাব।',
      subtitle:
        'এই মুহূর্তে যা সবচেয়ে বেশি বিকোচ্ছে। সব হাতে তৈরি।',
      filters: ['সব', 'বসার ঘর', 'শোবার ঘর', 'খাবার ঘর', 'অফিস'],
      empty: 'এই বিভাগে এখনো কিছু নেই। শীঘ্রই আবার দেখুন।',
      viewAll: 'সব আসবাব দেখুন',
    },

    craftsmanship: {
      eyebrow: 'কীভাবে তৈরি করি',
      titleA: 'এমন আসবাব যা ',
      titleEmphasis: 'টিকে থাকে',
      titleB: ' সারাজীবন।',
      body:
        'প্রতিটি আসবাব ব্রাহ্মণবাড়িয়ায় আমাদের কর্মশালায় হাতে তৈরি হয়। আমরা ব্যবহার করি খাঁটি সেগুন ও আখরোট কাঠ, পুরনো পদ্ধতির কাঠের জোড়া, এবং প্রাকৃতিক তেলের ফিনিশ। গদি হাতে সেলাই করা হয় শুকনো কাঠের ফ্রেমে। অনেক বছর টিকে থাকার মতো করে বানানো।',
      cta: 'আমাদের গল্প',
      stats: [
        { value: 'যেকোনো', label: 'কাঠ, যেকোনো নকশা' },
        { value: '১০০%', label: 'খাঁটি কাঠ' },
        { value: '১২ সপ্তাহ', label: 'তৈরির সময়' },
        { value: '∞', label: 'আজীবন নিশ্চয়তা' },
      ],
    },

    testimonials: {
      eyebrow: 'গ্রাহকদের কথা',
      title: 'গ্রাহকরা আমাদের পছন্দ করেন।',
      quotes: [
        {
          quote:
            'খাবার টেবিলটা খুব মজবুত আর সুন্দর। ওজন, ফিনিশিং — সব ঠিকঠাক।',
          name: 'অনিকা র.',
          place: 'ঢাকা',
        },
        {
          quote:
            'আমি তিনটা বাড়ি সাজিয়েছি। Tomashia Royale-ই একমাত্র জায়গা যেখানে এখনো প্রতিটি ড্রয়ার নতুনের মতো খোলে।',
          name: 'ফয়সাল হ.',
          place: 'চট্টগ্রাম',
        },
        {
          quote:
            'ব্রাহ্মণবাড়িয়ার দলটা আমার কাজের অনেক যত্ন নিয়েছে। ধৈর্যশীল, সাহায্যকারী, এবং চমৎকার।',
          name: 'স্টুডিও এম.',
          place: 'অন্দরসজ্জা, সিলেট',
        },
      ],
    },

    visitAtelier: {
      eyebrow: 'আমাদের দোকান দেখুন',
      title: 'কাঠ দেখুন। চেয়ারে বসুন।',
      body:
        'ব্রাহ্মণবাড়িয়ায় আমাদের কর্মশালা আগে থেকে জানিয়ে আসলে খোলা থাকে। আপনার ঘরের নকশা নিয়ে আসুন — আমরা কাপড় ও কাঠের নমুনা দেখাব, সাথে চা।',
      cardEyebrow: 'ব্রাহ্মণবাড়িয়া',
      cardTitle: 'Tomashia Royale কর্মশালা',
      cardHours: 'আগে জানিয়ে আসুন · রবিবার — বৃহস্পতিবার\nসকাল ১০:০০ — সন্ধ্যা ৭:০০',
      ctaBook: 'সময় ঠিক করুন',
      ctaCall: 'ফোন করুন',
    },

    footer: {
      taglineShort: 'সৌন্দর্য আর আরাম একসাথে',
      blurb:
        'ভালো মানের আসবাব, ব্রাহ্মণবাড়িয়ায় হাতে তৈরি। অনেক বছর টিকে থাকে।',
      newsletterEyebrow: 'নিয়মিত খবর',
      newsletterCta: 'যোগ দিন',
      newsletterPlaceholder: 'আপনার@ইমেইল.কম',
      newsletterNote:
        'নতুন আসবাব ও বিশেষ আয়োজনের খবর পান। অপ্রয়োজনীয় বার্তা নয়।',
      colDiscover: 'সংগ্রহ',
      colHouse: 'আমাদের কথা',
      colVisit: 'আসুন',
      links: {
        shopAll: 'সব আসবাব',
        livingRoom: 'বসার ঘর',
        bedroom: 'শোবার ঘর',
        dining: 'খাবার ঘর',
        office: 'অফিস',
        ourStory: 'আমাদের গল্প',
        craftsmanship: 'কীভাবে তৈরি',
        materials: 'উপকরণ',
        tradeProgram: 'ব্যবসায়িক ছাড়',
        press: 'সংবাদমাধ্যম',
      },
      labels: { address: 'ঠিকানা', phone: 'ফোন', email: 'ইমেইল', hours: 'সময়সূচি' },
      atelierName: 'Tomashia Royale কর্মশালা',
      address: 'তমাশিয়া মার্কেট, আধুনিক মাল্টিকেয়ার সংলগ্ন,\nনাসিরনগর, ব্রাহ্মণবাড়িয়া',
      bottom: {
        rights: 'সকল অধিকার সংরক্ষিত।',
        privacy: 'গোপনীয়তা',
        terms: 'শর্তাবলি',
        shipping: 'পৌঁছানো ও ফেরত',
        adminLink: 'প্রশাসন',
      },
    },

    shopPage: {
      crumbHome: 'মূল পাতা',
      crumbShop: 'সংগ্রহ',
      eyebrow: 'সব আসবাব',
      title: 'আমাদের সব আসবাব',
      subtitle:
        'আমরা যা যা বানাই, সব দেখুন। ঘর, উপকরণ বা দাম অনুযায়ী খুঁজুন। সব আসবাব ব্রাহ্মণবাড়িয়ায় চাহিদামতো হাতে তৈরি।',
      trust: [
        ['বিনামূল্যে পৌঁছানো', '৫০,০০০ টাকার বেশি কেনাকাটায় সারা দেশে'],
        ['আজীবন নিশ্চয়তা', 'সব কাঠের ফ্রেমের উপর'],
        ['চাহিদামতো তৈরি', '৮ — ১২ সপ্তাহে প্রস্তুত'],
        ['বিনামূল্যে পরামর্শ', 'আমাদের দলের সাথে কথা বলুন'],
      ],
      sort: 'সাজান',
      sortOptions: {
        featured: 'বিশেষ',
        'price-asc': 'দাম · কম থেকে বেশি',
        'price-desc': 'দাম · বেশি থেকে কম',
        rating: 'সবচেয়ে বেশি পছন্দ',
        newest: 'নতুন',
      },
      pieces: 'টি আসবাব',
      piecesIn: 'বিভাগে',
      filters: 'বাছাই',
      filterRoom: 'ঘর',
      filterMaterial: 'উপকরণ',
      filterPrice: 'সর্বোচ্চ দাম',
      priceMin: '২০,০০০ টাকা',
      priceUpTo: 'সর্বোচ্চ',
      reset: 'সব বাছাই মুছুন',
      resetCta: 'মুছুন',
      loadMore: 'আরও দেখুন',
      remaining: 'টি বাকি',
      emptyTitle: 'এই বাছাইয়ে কোনো আসবাব নেই।',
      emptyBody:
        'দামের সীমা বাড়ান বা একটি উপকরণ বাদ দিন।',
      showPieces: 'দেখুন',
      showPiecesAfter: 'টি',
    },

    aboutPage: {
      crumbHome: 'মূল পাতা',
      crumbAbout: 'আমাদের কথা',
      eyebrow: 'আমাদের গল্প',
      title: 'ভালো মানের আসবাব, একটা একটা করে তৈরি।',
      subtitle:
        'আমরা Tomashia Royale শুরু করি ব্রাহ্মণবাড়িয়ায় একটা সহজ বিশ্বাস নিয়ে — ভালো আসবাব এমন হওয়া উচিত যা অনেক বছর টিকে থাকে।',
      manifestoEyebrow: 'আমরা কেন আসবাব বানাই',
      manifestoTitle: 'টেকসই আসবাব',
      manifestoBody: [
        'আমরা Tomashia Royale শুরু করেছি কারণ আজকাল বেশিরভাগ আসবাব সস্তায় বানানো হয় আর তাড়াতাড়ি ভেঙে যায়। আমাদের আসবাব ধীরে এবং সঠিকভাবে তৈরি হয়। আমরা পুরনো পদ্ধতির কাঠের জোড়া ব্যবহার করি, যা শতাব্দী ধরে কাজ করছে।',
        'প্রতিটি Tomashia Royale আসবাব আমাদের ব্রাহ্মণবাড়িয়ার কর্মশালায় একজন কারিগর তৈরি করেন, কাঁচা কাঠ থেকে শেষ ফিনিশ পর্যন্ত। কাজ শেষে তিনি নিচে সই করেন। আসবাবটি নিখুঁত নয় — এটি হাতে তৈরি, তাই প্রতিটি আলাদা।',
        'আমরা সেই মানুষের জন্য আসবাব বানাই যারা মান নিয়ে চিন্তা করেন। আপনি যদি সেরকম হন, বসামাত্রই পার্থক্য বুঝবেন।',
      ],
      processEyebrow: 'কীভাবে বানাই',
      processTitle: 'কাঠ থেকে আপনার ঘর পর্যন্ত।',
      processSubtitle: 'বারো সপ্তাহ। চারটা ধাপ। প্রতিটা আসবাবে একজন কারিগর।',
      process: [
        {
          step: '০১',
          title: 'কাঠ বাছাই',
          body:
            'আমরা বিশ্বস্ত সরবরাহকারীদের কাছ থেকে শক্ত সেগুন, আখরোট ও ওক কাঠ নিই। প্রতিটি কাঠ হাতে বেছে নেওয়া।',
        },
        {
          step: '০২',
          title: 'শুকানো',
          body:
            'ব্যবহারের আগে কাঠ চুল্লিতে ৮% আর্দ্রতা পর্যন্ত শুকানো হয়। এতে পরে কাঠ বাঁকে না।',
        },
        {
          step: '০৩',
          title: 'হাতে তৈরি',
          body:
            'প্রতিটি আসবাব একজন কারিগর শুরু থেকে শেষ পর্যন্ত বানান। আমরা পুরনো পদ্ধতিতে কাঠের জোড়া ব্যবহার করি — পেরেক বা শুধু আঠা নয়।',
        },
        {
          step: '০৪',
          title: 'ফিনিশিং',
          body:
            'প্রাকৃতিক তেল ও মোম দিয়ে হাতে ঘষে শেষ করি। গদিও হাতে সেলাই করা।',
        },
      ],
      materialsEyebrow: 'আমাদের উপকরণ',
      materialsTitle: 'আমরা যা ব্যবহার করি, পরিষ্কার বলি।',
      materialsSubtitle:
        'এই যে আমাদের সব উপকরণ। কোনো গোপন মিশ্রণ বা বিজ্ঞাপনের ভাষা নেই।',
      materials: [
        { name: 'খাঁটি সেগুন', note: 'হাতে বাছাই · তেলে ফিনিশ' },
        { name: 'আমেরিকান আখরোট', note: 'গাঢ় রঙ, ঘন তন্তু · তেলে ফিনিশ' },
        { name: 'ধোঁয়া দেওয়া ওক', note: 'রঙের জন্য ধোঁয়ায় · মোমে ফিনিশ' },
        { name: 'হাতে ঢালা পিতল', note: 'অল্প অল্প করে ঢালা · কোনো কোটিং নেই' },
        { name: 'পূর্ণ চামড়া', note: 'প্রাকৃতিক প্রক্রিয়ায় · সময়ের সাথে সুন্দর হয়' },
        { name: 'হাতে বোনা উল', note: 'উলের মিশ্রণ · অল্প পরিমাণে তৈরি' },
      ],
      valuesEyebrow: 'আমরা যা বিশ্বাস করি',
      valuesTitle: 'যা নিয়ে আপস করি না।',
      values: [
        { title: 'টেকসই কাঠ', body: 'বিশ্বস্ত সরবরাহকারী। প্রতিটি কাঠ কোথা থেকে এসেছে আমরা জানি।' },
        { title: 'একজনের হাতে তৈরি', body: 'প্রতিটি আসবাবে একজন কারিগর, শুরু থেকে শেষ।' },
        { title: 'আজীবন নিশ্চয়তা', body: 'সব কাঠের ফ্রেমে আজীবন নিশ্চয়তা। মেরামত আমরা করব, আপনি নয়।' },
        { title: 'নিরাপদ ফিনিশ', body: 'প্রাকৃতিক তেল ও মোম। কোনো ক্ষতিকর রাসায়নিক নেই।' },
      ],
      atelierEyebrow: 'আমাদের কর্মশালা',
      atelierTitle: 'কাঠ দেখুন। চেয়ারে বসুন।',
      atelierBody:
        'ব্রাহ্মণবাড়িয়ায় আমাদের কর্মশালা আগে থেকে জানিয়ে আসলে খোলা পাবেন। আপনার ঘরের নকশা নিয়ে আসুন — আমরা নমুনা দেখাব।',
      atelierBook: 'সময় ঠিক করুন',
      atelierBrowse: 'আসবাব দেখুন',
    },

    contactPage: {
      crumbHome: 'মূল পাতা',
      crumbContact: 'যোগাযোগ',
      eyebrow: 'যোগাযোগ করুন',
      title: 'আপনার কথা শুনতে চাই।',
      subtitle:
        'কোনো প্রশ্ন আছে? বিশেষ নকশা চান? কর্মশালা দেখতে চান? লিখুন, ফোন করুন, বা চলে আসুন।',
      sideEyebrow: 'আমাদের কর্মশালা',
      sideTitle: 'ব্রাহ্মণবাড়িয়ায় আমাদের সাথে দেখা করুন।',
      sideBody: 'আমরা আগে থেকে জানিয়ে আসলে কাজ করি, যাতে আপনাকে পুরো মনোযোগ দিতে পারি।',
      labels: { address: 'ঠিকানা', phone: 'ফোন', email: 'ইমেইল', hours: 'সময়সূচি' },
      address: 'Tomashia Royale কর্মশালা\nতমাশিয়া মার্কেট, আধুনিক মাল্টিকেয়ার সংলগ্ন\nনাসিরনগর, ব্রাহ্মণবাড়িয়া',
      hours: 'রবিবার — বৃহস্পতিবার · সকাল ১০:০০ — সন্ধ্যা ৭:০০\nশুক্রবার — শনিবার · আগে জানিয়ে আসলে',
      formEyebrow: 'বার্তা পাঠান',
      formTitle: '৪৮ ঘণ্টার মধ্যে উত্তর দেব।',
      formName: 'নাম',
      formNamePh: 'পূর্ণ নাম',
      formEmail: 'ইমেইল',
      formEmailPh: 'আপনার@ইমেইল.কম',
      formPhone: 'ফোন (ইচ্ছা হলে)',
      formPhonePh: '+৮৮০ ...',
      formInterest: 'বিষয়',
      interests: [
        'সাধারণ প্রশ্ন',
        'বিশেষ নকশা',
        'ব্যবসায়িক ও অন্দরসজ্জা',
        'সংবাদমাধ্যম',
        'কর্মশালা দেখা',
      ],
      formMessage: 'বার্তা',
      formMessagePh: 'আপনার ঘর, আসবাব বা প্রশ্ন সম্পর্কে কয়েক লাইন লিখুন…',
      formSend: 'বার্তা পাঠান',
      formSending: 'পাঠানো হচ্ছে…',
      formConsent:
        'বার্তা পাঠালে আপনি সম্মত হচ্ছেন আপনার তথ্য শুধু উত্তর দেওয়ার জন্য ব্যবহার হবে। আমরা কাউকে দিই না।',
      errName: 'আপনার নাম দিন।',
      errEmail: 'সঠিক ইমেইল দিন।',
      errMessage: 'একটু লিখুন।',
      successTitle: 'ধন্যবাদ! বার্তা পেয়েছি।',
      successBody:
        'দুই কর্মদিবসের মধ্যে উত্তর দেব। এর মধ্যে আমাদের আসবাব দেখতে পারেন।',
      faqEyebrow: 'সাধারণ প্রশ্ন',
      faqTitle: 'এই প্রশ্নগুলো প্রায়ই আসে।',
      faqs: [
        {
          q: 'অর্ডার পেতে কত সময় লাগে?',
          a: 'প্রতিটি আসবাব চাহিদামতো হাতে তৈরি হয়। অর্ডার নিশ্চিত হওয়ার ৮ থেকে ১২ সপ্তাহ পর পাঠাব। বিশেষ নকশায় আরও সময় লাগতে পারে।',
        },
        {
          q: 'ব্রাহ্মণবাড়িয়ার বাইরে কি পৌঁছে দেন?',
          a: 'হ্যাঁ, সারা বাংলাদেশে পাঠাই। ৫০,০০০ টাকার বেশি কেনাকাটায় বিনামূল্যে পৌঁছে দেব। আমাদের দল আপনার সাথে সময় ঠিক করে নেবে।',
        },
        {
          q: 'আমি কি বিশেষ নকশায় তৈরি করাতে পারি?',
          a: 'হ্যাঁ। আমাদের বেশিরভাগ কাজ আপনার মাপ অনুযায়ী তৈরি। এই ফর্ম থেকে আপনার ঘরের নকশা, ছবি এবং বাজেট পাঠান। আমরা দুই কর্মদিবসের মধ্যে উত্তর দেব।',
        },
        {
          q: 'আপনাদের নিশ্চয়তা কী?',
          a: 'প্রতিটি কাঠের ফ্রেমে আজীবন নিশ্চয়তা। গদি, চামড়া ও ফিনিশে পাঁচ বছরের নিশ্চয়তা।',
        },
        {
          q: 'ব্যবসায়িক ছাড় কি আছে?',
          a: 'হ্যাঁ। অন্দরসজ্জাকারী, স্থপতি ও হোটেলের জন্য বিশেষ ছাড় আছে। যোগাযোগের সময় উপরে "ব্যবসায়িক ও অন্দরসজ্জা" বেছে নিন।',
        },
      ],
    },

    placeholder: {
      eyebrow: 'শিগগিরই আসছে',
      body:
        'এই পাতাটা এখনো তৈরি হচ্ছে। আপাতত মূল পাতায় ফিরে যান।',
      cta: 'মূল পাতায় ফিরুন',
      notFound: 'পাতা পাওয়া যায়নি',
    },

    admin: {
      brand: 'প্রশাসন',
      nav: {
        dashboard: 'সারাংশ',
        products: 'আসবাব',
        orders: 'অর্ডার',
        customers: 'ক্রেতা',
        settings: 'সেটিংস',
      },
      viewStorefront: 'ওয়েবসাইট দেখুন',
      reset: 'নমুনা তথ্য মুছুন',
      signOut: 'বেরিয়ে যান',
      storefront: 'ওয়েবসাইট',
      dashboardTitle: 'সারাংশ',
      dashboardDescription:
        'এক নজরে আপনার দোকান — অর্ডার, আয়, এবং আজকের কাজ।',
    },
  },
};
