export const products = [
  { id: 1, name: "PS5 DualSense Controller", name_bn: "পিএস৫ ডুয়ালসেন্স কন্ট্রোলার", category: "Controllers", price: 5500, cost: 4200, advance: 500, stock: 12, reorderAt: 5, sku: "GK-001", brand: "Sony", status: "active", images: ["🎮"], variants: ["White","Black","Midnight Black","Cosmic Red"], description: "100% original Sony PS5 DualSense wireless controller. Haptic feedback, adaptive triggers. 6-month import warranty.", sold: 32, rating: 4.8, reviews: 24 },
  { id: 2, name: "HyperX Cloud II Headset", name_bn: "হাইপারএক্স ক্লাউড II হেডসেট", category: "Headsets", price: 3800, cost: 2900, advance: 500, stock: 2, reorderAt: 5, sku: "GK-002", brand: "HyperX", status: "low_stock", images: ["🎧"], variants: ["Black","Red"], description: "7.1 virtual surround sound, 53mm drivers, memory foam ear cushions. Perfect for competitive gaming.", sold: 18, rating: 4.7, reviews: 18 },
  { id: 3, name: "Keychron K8 Keyboard", name_bn: "কীক্রন কে৮ কীবোর্ড", category: "Keyboards", price: 6200, cost: 4800, advance: 700, stock: 8, reorderAt: 3, sku: "GK-003", brand: "Keychron", status: "active", images: ["⌨️"], variants: ["Red Switch","Brown Switch","Blue Switch"], description: "Tenkeyless wireless mechanical keyboard. Compatible with Mac and Windows. Hot-swappable switches.", sold: 14, rating: 4.9, reviews: 11 },
  { id: 4, name: "Razer DeathAdder V3", name_bn: "রেজার ডেথঅ্যাডার ভি৩", category: "Mice", price: 4200, cost: 3100, advance: 500, stock: 4, reorderAt: 5, sku: "GK-004", brand: "Razer", status: "active", images: ["🖱️"], variants: ["Black","White"], description: "Ultra-lightweight 59g design, Focus Pro 30K optical sensor, 90-hour battery life.", sold: 11, rating: 4.6, reviews: 9 },
  { id: 5, name: "Xbox Wireless Controller", name_bn: "এক্সবক্স ওয়্যারলেস কন্ট্রোলার", category: "Controllers", price: 4800, cost: 3600, advance: 500, stock: 1, reorderAt: 4, sku: "GK-005", brand: "Microsoft", status: "low_stock", images: ["🕹️"], variants: ["Carbon Black","Robot White","Shock Blue","Electric Volt"], description: "Official Xbox Series X|S wireless controller. Works with Xbox and PC. Textured grip.", sold: 8, rating: 4.5, reviews: 7 },
  { id: 6, name: "Samsung 27\" Curved Monitor", name_bn: "স্যামসাং ২৭ ইঞ্চি কার্ভড মনিটর", category: "Monitors", price: 28000, cost: 22000, advance: 3000, stock: 5, reorderAt: 2, sku: "GK-006", brand: "Samsung", status: "active", images: ["🖥️"], variants: ["Standard"], description: "1080p 165Hz VA panel curved gaming monitor. FreeSync Premium. 1ms response time.", sold: 6, rating: 4.7, reviews: 6 },
  { id: 7, name: "Logitech G Pro X Headset", name_bn: "লজিটেক জি প্রো এক্স হেডসেট", category: "Headsets", price: 5200, cost: 3900, advance: 600, stock: 6, reorderAt: 3, sku: "GK-007", brand: "Logitech", status: "active", images: ["🎧"], variants: ["Black"], description: "Pro-grade sound with Blue VO!CE mic technology. Detachable mic, memory foam pads.", sold: 9, rating: 4.8, reviews: 8 },
  { id: 8, name: "Gaming Chair Pro RGB", name_bn: "গেমিং চেয়ার প্রো আরজিবি", category: "Accessories", price: 18000, cost: 13000, advance: 2000, stock: 3, reorderAt: 2, sku: "GK-008", brand: "GamersKit", status: "active", images: ["🪑"], variants: ["Black/Red","Black/Blue","Black/White"], description: "Ergonomic gaming chair with lumbar support, headrest pillow, 180° recliner. Weight capacity 150kg.", sold: 5, rating: 4.4, reviews: 5 },
];

export const orders = [
  { id: 1042, date: "2026-04-26", customer: "Jabir Hasan", phone: "01711-234567", area: "Mirpur, Dhaka", product: "PS5 DualSense Controller", productId: 1, qty: 1, total: 5500, advance: 500, remaining: 5000, courier: "Pathao", trackingId: "", status: "pending", note: "(wed)" },
  { id: 1041, date: "2026-04-09", customer: "Hasan Mahin", phone: "01812-345678", area: "Gulshan, Dhaka", product: "HyperX Cloud II Headset", productId: 2, qty: 1, total: 3300, advance: 0, remaining: 3300, courier: "Steadfast", trackingId: "", status: "pending", note: "" },
  { id: 1040, date: "2026-04-07", customer: "Rafi Ahmed", phone: "01911-456789", area: "Dhanmondi, Dhaka", product: "Keychron K8 Keyboard", productId: 3, qty: 1, total: 6200, advance: 6200, remaining: 0, courier: "Paperfly", trackingId: "PF-2026-1040", status: "delivered", note: "" },
  { id: 1039, date: "2026-04-05", customer: "Tanvir Islam", phone: "01612-567890", area: "Uttara, Dhaka", product: "Razer DeathAdder V3", productId: 4, qty: 2, total: 8400, advance: 800, remaining: 7600, courier: "RedX", trackingId: "RX-2026-1039", status: "processing", note: "" },
  { id: 1038, date: "2026-04-03", customer: "Sadia Islam", phone: "01512-678901", area: "Wari, Dhaka", product: "Gaming Chair Pro RGB", productId: 8, qty: 1, total: 18000, advance: 2000, remaining: 0, courier: "Sundarban", trackingId: "SB-2026-1038", status: "delivered", note: "" },
  { id: 1037, date: "2026-04-01", customer: "Karim Hossain", phone: "01411-789012", area: "Sylhet", product: "Xbox Wireless Controller", productId: 5, qty: 1, total: 4800, advance: 500, remaining: 4300, courier: "Pathao", trackingId: "", status: "cancelled", note: "" },
  { id: 1036, date: "2026-03-28", customer: "Nadia Rahman", phone: "01311-890123", area: "Chittagong", product: "Samsung 27\" Monitor", productId: 6, qty: 1, total: 28000, advance: 3000, remaining: 0, courier: "Paperfly", trackingId: "PF-2026-1036", status: "delivered", note: "" },
  { id: 1035, date: "2026-03-25", customer: "Arif Billah", phone: "01211-901234", area: "Rajshahi", product: "Logitech G Pro X", productId: 7, qty: 1, total: 5200, advance: 600, remaining: 0, courier: "Steadfast", trackingId: "SF-2026-1035", status: "delivered", note: "" },
];

export const customers = [
  { id: 1, name: "Jabir Hasan", phone: "01711-234567", area: "Mirpur, Dhaka", since: "Jan 2026", orders: 4, totalSpent: 18200, outstanding: 5000, tag: "VIP" },
  { id: 2, name: "Rafi Ahmed", phone: "01911-456789", area: "Dhanmondi, Dhaka", since: "Nov 2025", orders: 6, totalSpent: 31500, outstanding: 0, tag: "VIP" },
  { id: 3, name: "Hasan Mahin", phone: "01812-345678", area: "Gulshan, Dhaka", since: "Feb 2026", orders: 2, totalSpent: 7400, outstanding: 3300, tag: "" },
  { id: 4, name: "Tanvir Islam", phone: "01612-567890", area: "Uttara, Dhaka", since: "Apr 2026", orders: 1, totalSpent: 8400, outstanding: 7600, tag: "" },
  { id: 5, name: "Sadia Islam", phone: "01512-678901", area: "Wari, Dhaka", since: "Dec 2025", orders: 3, totalSpent: 24000, outstanding: 0, tag: "" },
  { id: 6, name: "Karim Hossain", phone: "01411-789012", area: "Sylhet", since: "Mar 2026", orders: 1, totalSpent: 0, outstanding: 0, tag: "" },
  { id: 7, name: "Nadia Rahman", phone: "01311-890123", area: "Chittagong", since: "Jan 2026", orders: 2, totalSpent: 36000, outstanding: 0, tag: "VIP" },
];

export const coupons = [
  { id: 1, code: "EID2026", type: "fixed", value: 500, minOrder: 5000, used: 14, maxUses: 50, expiry: "2026-04-30", status: "active", appliesTo: "all" },
  { id: 2, code: "NEWUSER10", type: "percent", value: 10, minOrder: 0, used: 28, maxUses: null, expiry: null, status: "active", appliesTo: "all" },
  { id: 3, code: "MARCH500", type: "fixed", value: 500, minOrder: 3000, used: 41, maxUses: 40, expiry: "2026-03-31", status: "expired", appliesTo: "all" },
];

export const staff = [
  { id: 1, name: "Owner", phone: "01700-000000", role: "super_admin", since: "Jan 2025" },
  { id: 2, name: "Mahfuz Karim", phone: "01711-111111", role: "order_manager", since: "Mar 2026" },
  { id: 3, name: "Sabrina Rahim", phone: "01822-222222", role: "viewer", since: "Apr 2026" },
];

export const revenueData = [
  { month: "Nov", revenue: 72000, cost: 56000 },
  { month: "Dec", revenue: 98000, cost: 76000 },
  { month: "Jan", revenue: 124000, cost: 96000 },
  { month: "Feb", revenue: 108000, cost: 84000 },
  { month: "Mar", revenue: 145000, cost: 112000 },
  { month: "Apr", revenue: 184200, cost: 141000 },
];

export const notifications = [
  { id: 1, type: "order", title: "New order #1043 — Reza Khan", body: "PS5 DualSense Controller · ৳5,500 · Advance: ৳500", time: "5 min ago", read: false },
  { id: 2, type: "stock", title: "Low stock — HyperX Cloud II (2 units)", body: "Stock dropped below reorder point of 5", time: "1 hour ago", read: false },
  { id: 3, type: "payment", title: "Payment overdue — Jabir Hasan", body: "Order #1042 · ৳5,000 remaining · 2 days overdue", time: "2 hours ago", read: false },
  { id: 4, type: "delivery", title: "Order #1040 delivered — Rafi Ahmed", body: "Keychron K8 · Marked delivered via Paperfly", time: "Apr 7", read: true },
  { id: 5, type: "order", title: "New order #1041 — Hasan Mahin", body: "HyperX Cloud II · ৳3,300", time: "Apr 9", read: true },
];

export const formatBDT = (n: number) => `৳${n.toLocaleString('en-BD')}`;
