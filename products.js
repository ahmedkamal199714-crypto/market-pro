/* قائمة الأصناف — ملف واحد سهل التعديل.
   الأصناف والأسعار هنا عينة مبدئية لحد ما تتعتمد قائمة المحل.
   لما يتربط الكاشير، الملف ده هو اللي هيتحدث — التطبيق نفسه مش هيتغير. */
const STORE = {
  name: "ماركت برو",
  tagline: "سوبر ماركت — عين شمش",
  ordersPhoneIntl: "201105265585", // رقم استلام الطلبات واتساب (صيغة دولية من غير +)
  currency: "ج.م",
  deliveryArea: "عين شمش",
};

const CATEGORIES = [
  { id: "offers",  name: "العروض",       icon: "percent",         tint: "#f59e0b" },
  { id: "veg",     name: "خضار وفاكهة",  icon: "carrot",          tint: "#16a34a" },
  { id: "dairy",   name: "ألبان وأجبان", icon: "milk",            tint: "#2563eb" },
  { id: "bakery",  name: "مخبوزات",       icon: "croissant",       tint: "#b45309" },
  { id: "drinks",  name: "مشروبات",       icon: "cup-soda",        tint: "#0891b2" },
  { id: "grocery", name: "مواد غذائية",   icon: "wheat",           tint: "#7c3aed" },
  { id: "clean",   name: "منظفات",        icon: "spray-can",       tint: "#db2777" },
];

const PRODUCTS = [
  { id: "p1",  cat: "offers",  name: "عرض: زيت عباد ١ لتر + أرز ١ كيلو", price: 95,  oldPrice: 120, icon: "gift" },
  { id: "p2",  cat: "offers",  name: "عرض: ٦ علب زبادي",                 price: 30,  oldPrice: 39,  icon: "yogurt" },
  { id: "p3",  cat: "veg",     name: "طماطم (كيلو)",                     price: 18,  icon: "tomato" },
  { id: "p4",  cat: "veg",     name: "بطاطس (كيلو)",                     price: 15,  icon: "potato" },
  { id: "p5",  cat: "veg",     name: "بصل (كيلو)",                       price: 14,  icon: "onion" },
  { id: "p6",  cat: "veg",     name: "موز (كيلو)",                       price: 30,  icon: "banana" },
  { id: "p7",  cat: "veg",     name: "تفاح (كيلو)",                      price: 45,  icon: "apple" },
  { id: "p8",  cat: "dairy",   name: "لبن كامل الدسم ١ لتر",             price: 32,  icon: "milk" },
  { id: "p9",  cat: "dairy",   name: "جبنة رومي (ربع كيلو)",             price: 55,  icon: "cheese" },
  { id: "p10", cat: "dairy",   name: "جبنة قريش (ربع كيلو)",             price: 28,  icon: "cheese" },
  { id: "p11", cat: "dairy",   name: "زبادي",                            price: 7,   icon: "yogurt" },
  { id: "p12", cat: "dairy",   name: "بيض (طبق ٣٠)",                     price: 120, icon: "egg" },
  { id: "p13", cat: "bakery",  name: "عيش فينو (٥ قطع)",                 price: 10,  icon: "baguette" },
  { id: "p14", cat: "bakery",  name: "عيش توست",                         price: 22,  icon: "toast" },
  { id: "p15", cat: "drinks",  name: "مياه معدنية ١.٥ لتر",              price: 10,  icon: "bottle" },
  { id: "p16", cat: "drinks",  name: "مشروب غازي ١ لتر",                 price: 25,  icon: "cup-soda" },
  { id: "p17", cat: "drinks",  name: "عصير برتقال ١ لتر",                price: 28,  icon: "citrus" },
  { id: "p18", cat: "grocery", name: "أرز (كيلو)",                       price: 32,  icon: "rice" },
  { id: "p19", cat: "grocery", name: "مكرونة (٤٠٠ جم)",                  price: 12,  icon: "pasta" },
  { id: "p20", cat: "grocery", name: "سكر (كيلو)",                       price: 35,  icon: "sugar" },
  { id: "p21", cat: "grocery", name: "شاي (٢٥ كيس)",                     price: 40,  icon: "tea" },
  { id: "p22", cat: "grocery", name: "تونة (علبة)",                      price: 45,  icon: "fish" },
  { id: "p23", cat: "clean",   name: "مسحوق غسيل ١ كيلو",                price: 60,  icon: "washing-machine" },
  { id: "p24", cat: "clean",   name: "صابون مواعين",                     price: 25,  icon: "droplets" },
];
