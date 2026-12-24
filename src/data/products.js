// DEMO CATALOG — fictional products and prices (1–23 SAR). NOT official store data.
// `image`: put a real photo URL/import here to replace the generated illustration.
// `badge`: 'new' | 'hot' | 'offer' | null.  `offer`: { oldPrice } when discounted (price = offer price).
const P = (id, nameAr, nameEn, descriptionAr, descriptionEn, price, category, extra = {}) => ({
  id, nameAr, nameEn, descriptionAr, descriptionEn, price, image: null, category,
  badge: null, featured: false, offer: null, ...extra,
})

export const products = [
  P(1, 'أرز بسمتي 1 كجم', 'Basmati Rice 1 kg', 'أرز طويل الحبة مناسب للأطباق اليومية.', 'Long-grain rice for everyday meals.', 12, 'groceries', { featured: true }),
  P(2, 'مياه شرب 330 مل × 6', 'Drinking Water 330 ml × 6', 'عبوات مياه صغيرة مناسبة للمنزل والرحلات.', 'Small bottles for home and trips.', 3.5, 'groceries'),
  P(3, 'بسكويت بالشوكولاتة', 'Chocolate Biscuits', 'بسكويت مقرمش بحشوة الشوكولاتة.', 'Crunchy biscuits with chocolate filling.', 2, 'groceries', { badge: 'hot' }),
  P(4, 'قهوة سريعة التحضير', 'Instant Coffee', 'عبوة قهوة سريعة التحضير.', 'Instant coffee jar.', 18, 'groceries', { featured: true }),
  P(5, 'حليب طويل الأجل 1 لتر', 'Long-Life Milk 1 L', 'حليب كامل الدسم طويل الأجل.', 'Full-fat long-life milk.', 5, 'groceries'),
  P(6, 'شوربة جاهزة', 'Ready Soup', 'كيس شوربة سريعة التحضير.', 'Quick-prep soup sachet.', 1.5, 'groceries'),
  P(7, 'حلوى متنوعة', 'Assorted Candy', 'كيس حلوى للضيافة.', 'Candy bag for sharing.', 4.95, 'groceries', { badge: 'new' }),
  P(8, 'فول وحمص معلّب', 'Canned Beans & Chickpeas', 'علب جاهزة للأكل.', 'Ready-to-eat cans.', 3, 'groceries'),

  P(9, 'مصباح منزلي LED', 'LED Home Bulb', 'مصباح موفر للطاقة.', 'Energy-saving bulb.', 6, 'household'),
  P(10, 'مروحة مكتبية صغيرة', 'Small Desk Fan', 'مروحة خفيفة للمكتب أو الغرفة.', 'Light fan for desk or room.', 23, 'household', { featured: true }),
  P(11, 'مصباح يدوي', 'Flashlight', 'مصباح يدوي بإضاءة قوية.', 'Bright handheld flashlight.', 8.5, 'household'),
  P(12, 'وسادة ناعمة', 'Soft Pillow', 'وسادة مريحة للنوم.', 'Comfortable sleeping pillow.', 19.95, 'household', { offer: { oldPrice: 23 }, badge: 'offer' }),
  P(13, 'مسّاحة أرضيات', 'Floor Mop', 'مسّاحة بيد قابلة للتعديل.', 'Mop with adjustable handle.', 14.5, 'household'),

  P(14, 'طقم سكاكين', 'Knife Set', 'طقم سكاكين مطبخ.', 'Kitchen knife set.', 15, 'kitchen', { featured: true }),
  P(15, 'قدر طبخ صغير', 'Small Cooking Pot', 'قدر مناسب للوجبات الصغيرة.', 'Pot for small meals.', 20, 'kitchen', { badge: 'hot' }),
  P(16, 'مقلاة غير لاصقة', 'Non-Stick Pan', 'مقلاة بطبقة غير لاصقة.', 'Pan with non-stick coating.', 17, 'kitchen', { offer: { oldPrice: 22 }, badge: 'offer' }),
  P(17, 'أدوات مطبخ سيليكون', 'Silicone Utensils', 'مجموعة أدوات تقليب وتقديم.', 'Stirring and serving set.', 9, 'kitchen'),
  P(18, 'خلاط يدوي', 'Hand Blender', 'خلاط صغير للاستخدام اليومي.', 'Small blender for daily use.', 22, 'kitchen', { badge: 'new' }),

  P(19, 'سائل جلي', 'Dish Soap', 'سائل لتنظيف الأطباق.', 'Liquid dish cleaner.', 4, 'cleaning'),
  P(20, 'منظف أرضيات 2 لتر', 'Floor Cleaner 2 L', 'منظف برائحة منعشة.', 'Fresh-scented cleaner.', 11.95, 'cleaning', { featured: true }),
  P(21, 'مسحوق غسيل', 'Laundry Powder', 'عبوة مسحوق غسيل.', 'Laundry powder pack.', 13, 'cleaning', { offer: { oldPrice: 16 }, badge: 'offer' }),
  P(22, 'إسفنج تنظيف × 5', 'Cleaning Sponges × 5', 'أسفنج متعدد الاستخدام.', 'Multi-purpose sponges.', 2.5, 'cleaning'),
  P(23, 'فرشاة تنظيف', 'Scrub Brush', 'فرشاة بمقبض مريح.', 'Brush with comfortable grip.', 3.5, 'cleaning'),

  P(24, 'مناديل وجه 200 منديل', 'Facial Tissues 200', 'علبة مناديل ناعمة.', 'Box of soft tissues.', 4.95, 'paper', { badge: 'hot' }),
  P(25, 'ورق حمام × 12', 'Toilet Paper × 12', 'عبوة ورق حمام اقتصادية.', 'Value pack of toilet paper.', 16, 'paper', { offer: { oldPrice: 20 }, badge: 'offer' }),
  P(26, 'مناشف مطبخ', 'Kitchen Towels', 'لفّات مناشف ورقية.', 'Paper towel rolls.', 9.5, 'paper'),
  P(27, 'أطباق ورقية × 50', 'Paper Plates × 50', 'أطباق للاستخدام مرة واحدة.', 'Disposable plates.', 7, 'paper'),

  P(28, 'شامبو 400 مل', 'Shampoo 400 ml', 'شامبو للاستخدام اليومي.', 'Shampoo for everyday use.', 10, 'personal-care'),
  P(29, 'صابون سائل', 'Liquid Hand Soap', 'صابون لليدين.', 'Hand wash.', 5, 'personal-care'),
  P(30, 'معجون أسنان', 'Toothpaste', 'معجون أسنان بنكهة النعناع.', 'Mint toothpaste.', 6, 'personal-care'),
  P(31, 'حفاضات أطفال', 'Baby Diapers', 'عبوة حفاضات.', 'Diaper pack.', 21, 'personal-care', { featured: true }),

  P(32, 'سيارة ركوب للأطفال', 'Kids Ride-On Car', 'سيارة ركوب بعجلات.', 'Ride-on toy car.', 23, 'toys', { badge: 'hot', featured: true }),
  P(33, 'مكعبات بناء', 'Building Blocks', 'مكعبات ملوّنة للتركيب.', 'Colorful building blocks.', 12, 'toys'),
  P(34, 'لعبة ألغاز', 'Puzzle Game', 'لعبة تركيب صور.', 'Picture puzzle.', 7.5, 'toys', { badge: 'new' }),
  P(35, 'دراجة صغيرة', 'Small Bike Toy', 'لعبة دراجة بعجلات.', 'Wheeled bike toy.', 18, 'toys'),

  P(36, 'صندوق تخزين بلاستيك', 'Plastic Storage Box', 'صندوق بغطاء.', 'Box with lid.', 14, 'storage'),
  P(37, 'سلة تنظيم', 'Organizer Basket', 'سلة متعددة الأغراض.', 'Multi-purpose basket.', 8, 'storage', { offer: { oldPrice: 10 }, badge: 'offer' }),
  P(38, 'علّاقة ملابس × 10', 'Clothes Hangers × 10', 'علّاقات خفيفة.', 'Light hangers.', 5.5, 'storage'),

  P(39, 'حذاء رياضي أبيض', 'White Sneakers', 'حذاء رياضي خفيف.', 'Light sneakers.', 23, 'clothing', { badge: 'hot' }),
  P(40, 'ملابس أطفال', 'Kids Clothing', 'ملابس قطنية للأطفال.', 'Cotton kids clothes.', 15, 'clothing'),
  P(41, 'شنطة ظهر', 'Backpack', 'شنطة مدرسية.', 'School backpack.', 20, 'clothing'),

  P(42, 'دفتر ملاحظات', 'Notebook', 'دفتر بغلاف مقوّى.', 'Hardcover notebook.', 3, 'stationery'),
  P(43, 'أقلام × 10', 'Pens × 10', 'أقلام حبر.', 'Ink pens.', 2, 'stationery'),
  P(44, 'شاحن بطارية', 'Battery Charger', 'شاحن بطاريات صغير.', 'Small battery charger.', 19, 'stationery'),

  P(45, 'حقيبة تسوق قابلة للطي', 'Foldable Shopping Bag', 'حقيبة متينة قابلة لإعادة الاستخدام.', 'Durable reusable bag.', 1, 'misc'),
  P(46, 'هدية تغليف', 'Gift Wrap', 'ورق تغليف هدايا.', 'Gift wrapping paper.', 2.5, 'misc'),
  P(47, 'ساعة حائط', 'Wall Clock', 'ساعة حائط بسيطة.', 'Simple wall clock.', 16, 'misc'),
]

export const getProduct = (id) => products.find((p) => String(p.id) === String(id))
