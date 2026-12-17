// Bảng pattern của search-intent-analyzer (hằng dữ liệu; logic ở analyze-intent.mjs).
// Pattern viết ở dạng nguồn kiểu Python `re` (giữ nguyên để in vào cột Reasoning);
// `compilePattern` dịch sang RegExp với ngữ nghĩa Unicode của Python:
//   \b -> ranh giới giữa [\p{L}\p{N}_] và ký tự khác, \s -> khoảng trắng Unicode, \d -> \p{Nd}.
// Khoá bảng (Primary, Sub) có dạng "Primary|Sub".

const WORD = String.raw`[\p{L}\p{N}_]`;
const BOUNDARY = `(?:(?<=${WORD})(?!${WORD})|(?<!${WORD})(?=${WORD}))`;
const SPACE = String.raw`[\p{White_Space}\x1c-\x1f]`;

const cache = new Map();

/** Dịch pattern kiểu Python sang RegExp (cờ `u`, thêm `i` nếu ignoreCase, `g` nếu global). */
export function compilePattern(source, { ignoreCase = false, global = false } = {}) {
  const key = `${source}\u0000${ignoreCase}${global}`;
  let re = cache.get(key);
  if (!re) {
    const translated = source
      .replace(/\\b/g, () => BOUNDARY)
      .replace(/\\s/g, () => SPACE)
      .replace(/\\d/g, () => String.raw`\p{Nd}`);
    re = new RegExp(translated, `u${ignoreCase ? "i" : ""}${global ? "g" : ""}`);
    cache.set(key, re);
  }
  re.lastIndex = 0;
  return re;
}

/** Khoá tra bảng (Primary, Sub). */
export function pairKey(primary, sub) {
  return `${primary}|${sub}`;
}

export const LOCAL_PATTERNS = [
  String.raw`\bgần đây\b`, String.raw`\bgần tôi\b`, String.raw`\bgần nhà\b`, String.raw`\bở đâu\b`,
  String.raw`\bquận\s*\d+\b`, String.raw`\bquận\s+[a-zà-ỹ]+\b`, String.raw`\bhuyện\b`, String.raw`\bphường\b`, String.raw`\bxã\b`,
  String.raw`\bhà nội\b`, String.raw`\bhcm\b`, String.raw`\btphcm\b`, String.raw`\btp\.?\s*hcm\b`, String.raw`\btp\.?\s*hồ chí minh\b`,
  String.raw`\bsài gòn\b`, String.raw`\bđà nẵng\b`, String.raw`\bhải phòng\b`, String.raw`\bcần thơ\b`, String.raw`\bbiên hòa\b`,
  String.raw`\bnha trang\b`, String.raw`\bhuế\b`, String.raw`\bvũng tàu\b`, String.raw`\bđà lạt\b`, String.raw`\bquy nhơn\b`,
  String.raw`\bvinh\b`, String.raw`\bthanh hóa\b`, String.raw`\bthái nguyên\b`,
  String.raw`\bđịa chỉ\b`, String.raw`\bchi nhánh\b`, String.raw`\bcơ sở\b`, String.raw`\bshowroom\b`,
  String.raw`\bnear me\b`, String.raw`\bnearby\b`,
];

export const TRANSACTIONAL_PATTERNS = [
  [String.raw`\bgiá\b`, "Pricing"], [String.raw`\bbao nhiêu\b`, "Pricing"], [String.raw`\bchi phí\b`, "Pricing"],
  [String.raw`\bbáo giá\b`, "Pricing"], [String.raw`\bbảng giá\b`, "Pricing"], [String.raw`\bniêm yết\b`, "Pricing"],
  [String.raw`\bmua\b`, "Purchase"], [String.raw`\border\b`, "Purchase"], [String.raw`\bđặt hàng\b`, "Purchase"],
  [String.raw`\bđặt mua\b`, "Purchase"], [String.raw`\bpurchase\b`, "Purchase"], [String.raw`\bbuy\b`, "Purchase"],
  [String.raw`\bđặt lịch\b`, "Booking"], [String.raw`\bbook(?:ing)?\b`, "Booking"], [String.raw`\btư vấn\b`, "Booking"],
  [String.raw`\bđặt khám\b`, "Booking"], [String.raw`\breservation\b`, "Booking"],
  [String.raw`\btải về\b`, "Download"], [String.raw`\btải xuống\b`, "Download"], [String.raw`\bdownload\b`, "Download"],
  [String.raw`\bđăng ký\b`, "Signup"], [String.raw`\bsign up\b`, "Signup"], [String.raw`\bregister\b`, "Signup"],
  [String.raw`\bkhuyến mãi\b`, "Purchase"], [String.raw`\bgiảm giá\b`, "Purchase"], [String.raw`\bsale\b`, "Purchase"],
  [String.raw`\bưu đãi\b`, "Purchase"], [String.raw`\bvoucher\b`, "Purchase"], [String.raw`\bcoupon\b`, "Purchase"],
  [String.raw`\bthuê\b`, "Booking"], [String.raw`\btrả góp\b`, "Pricing"],
];

export const COMPARISON_PATTERNS = [
  [String.raw`\btop\s*\d+\b`, "List-Top"], [String.raw`\btop\s+[a-zà-ỹ]+\b`, "List-Top"],
  [String.raw`\btốt nhất\b`, "Best-of"], [String.raw`\bhay nhất\b`, "Best-of"], [String.raw`\bchất lượng nhất\b`, "Best-of"],
  [String.raw`\buy tín nhất\b`, "Best-of"],
  [String.raw`\bso sánh\b`, "Comparison"], [String.raw`\bso với\b`, "Comparison"], [String.raw`\bvs\.?\b`, "Comparison"],
  [String.raw`\bnên chọn\b`, "Comparison"], [String.raw`\bloại nào\b`, "Comparison"],
  [String.raw`\bxếp hạng\b`, "List-Top"], [String.raw`\bbảng xếp hạng\b`, "List-Top"],
  [String.raw`\bbest\b`, "Best-of"], [String.raw`\bversus\b`, "Comparison"], [String.raw`\bcompare\b`, "Comparison"],
  [String.raw`\bwhich (?:one |is )?better\b`, "Comparison"],
  [String.raw`\bkhác (?:nhau |gì)\b`, "Comparison"],
];

export const COMMERCIAL_PATTERNS = [
  [String.raw`\breview\b`, "Review"], [String.raw`\bđánh giá\b`, "Review"], [String.raw`\bnhận xét\b`, "Review"],
  [String.raw`\bcảm nhận\b`, "Experience"], [String.raw`\bcó tốt không\b`, "Pros-Cons"],
  [String.raw`\bcó hiệu quả không\b`, "Pros-Cons"], [String.raw`\bcó nên\b`, "Pros-Cons"],
  [String.raw`\bcó đáng\b`, "Pros-Cons"],
  [String.raw`\bưu nhược điểm\b`, "Pros-Cons"], [String.raw`\bưu điểm\b`, "Pros-Cons"],
  [String.raw`\bnhược điểm\b`, "Pros-Cons"],
  [String.raw`\bkinh nghiệm\b`, "Experience"], [String.raw`\btrải nghiệm\b`, "Experience"],
  [String.raw`\bfeedback\b`, "Review"], [String.raw`\bphản hồi\b`, "Review"],
  [String.raw`\bchính hãng\b`, "Pros-Cons"], [String.raw`\bchất lượng\b`, "Pros-Cons"],
  [String.raw`\bworth (?:it|buying)\b`, "Pros-Cons"], [String.raw`\bpros (?:and )?cons\b`, "Pros-Cons"],
];

export const NAVIGATIONAL_BRANDS = [
  "facebook", "fb", "instagram", "ig", "tiktok", "youtube", "zalo",
  "shopee", "lazada", "tiki", "sendo", "grab", "be", "gojek", "now", "baemin",
  "gmail", "google", "youtube", "twitter", "linkedin",
  "momo", "vnpay", "zalopay", "agribank", "vietcombank", "techcombank", "bidv",
  "apple", "samsung", "xiaomi", "oppo", "huawei",
];

export const NAVIGATIONAL_PATTERNS = [
  [String.raw`\bđăng nhập\b`, "Login"], [String.raw`\blogin\b`, "Login"], [String.raw`\bsign in\b`, "Login"],
  [String.raw`\btrang chủ\b`, "Official-site"], [String.raw`\bhomepage\b`, "Official-site"],
  [String.raw`\bofficial\b`, "Official-site"], [String.raw`\bchính thức\b`, "Official-site"],
];

export const INFORMATIONAL_PATTERNS = [
  [String.raw`\blà gì\b`, "Definition"], [String.raw`\bnghĩa là\b`, "Definition"],
  [String.raw`\bđịnh nghĩa\b`, "Definition"], [String.raw`\bkhái niệm\b`, "Definition"],
  [String.raw`\bwhat is\b`, "Definition"], [String.raw`\bmeaning\b`, "Definition"],
  [String.raw`\bcách\b`, "How-to"], [String.raw`\blàm sao\b`, "How-to"],
  [String.raw`\blàm thế nào\b`, "How-to"], [String.raw`\bhow to\b`, "How-to"],
  [String.raw`\bhướng dẫn\b`, "How-to"], [String.raw`\btutorial\b`, "How-to"], [String.raw`\bguide\b`, "How-to"],
  [String.raw`\btại sao\b`, "Why/Causes"], [String.raw`\bvì sao\b`, "Why/Causes"], [String.raw`\bwhy\b`, "Why/Causes"],
  [String.raw`\bnguyên nhân\b`, "Why/Causes"], [String.raw`\blý do\b`, "Why/Causes"],
  [String.raw`\bdấu hiệu\b`, "Symptoms"], [String.raw`\btriệu chứng\b`, "Symptoms"],
  [String.raw`\bbiểu hiện\b`, "Symptoms"],
  [String.raw`\blà ai\b`, "General-info"], [String.raw`\bkhi nào\b`, "General-info"],
];

// Industry detection
export const INDUSTRY_KEYWORDS = {
  "Nha khoa": ["răng", "niềng", "implant", "tẩy trắng", "sâu răng", "lấy cao răng", "bọc sứ", "nha khoa"],
  "Y tế": ["bệnh", "đau", "triệu chứng", "thuốc", "điều trị", "bác sĩ", "phòng khám", "viêm", "ung thư", "tiểu đường", "huyết áp", "khám", "da liễu", "tim mạch", "nội soi", "siêu âm", "xét nghiệm"],
  "BĐS": ["đất", "nhà", "căn hộ", "chung cư", "dự án", "biệt thự", "sổ hồng", "sổ đỏ", "shophouse"],
  "Thẩm mỹ": ["spa", "thẩm mỹ", "nâng mũi", "nâng ngực", "hút mỡ", "botox", "filler", "phẫu thuật thẩm mỹ"],
  "Giáo dục": ["khoá học", "khóa học", "học", "ielts", "toeic", "đại học", "du học", "gia sư", "tiếng anh"],
  "Tài chính": ["vay", "tín dụng", "bảo hiểm", "đầu tư", "chứng khoán", "ngân hàng", "lãi suất"],
  "Công nghệ": ["phần mềm", "app", "software", "code", "lập trình", "hosting", "vps", "website"],
  "Mỹ phẩm": ["kem", "serum", "son", "dưỡng da", "mặt nạ", "sữa rửa mặt", "toner", "kem chống nắng"],
  "Du lịch": ["tour", "vé máy bay", "khách sạn", "resort", "du lịch", "homestay", "tour du lịch"],
  "F&B": ["nhà hàng", "quán", "công thức", "recipe", "cafe", "trà sữa", "món ăn"],
};

// Pain points template per industry
export const PAIN_POINTS_BY_INDUSTRY = {
  "Nha khoa": [
    "Sợ đau khi điều trị",
    "Lo chi phí cao, không minh bạch",
    "Khó tìm bác sĩ tay nghề cao",
    "Sợ kết quả không thẩm mỹ",
    "Lo tác dụng phụ lâu dài",
  ],
  "Y tế": [
    "Lo lắng về tác dụng phụ",
    "Không biết bệnh có nguy hiểm không",
    "Sợ điều trị tốn kém",
    "Khó tìm bác sĩ uy tín",
    "Sợ bệnh tái phát",
  ],
  "BĐS": [
    "Sợ mua phải đất pháp lý không rõ",
    "Không biết giá có hợp lý không",
    "Ngại làm thủ tục giấy tờ",
    "Lo dự án không bàn giao đúng tiến độ",
    "Khó so sánh các lựa chọn",
  ],
  "Thẩm mỹ": [
    "Sợ kết quả không như mong đợi",
    "Lo biến chứng / tác dụng phụ",
    "Khó tìm bác sĩ tay nghề cao",
    "Lo chi phí phát sinh",
    "Sợ đau, sợ thời gian phục hồi lâu",
  ],
  "Giáo dục": [
    "Sợ học không hiệu quả",
    "Khó cân đối thời gian",
    "Lo chi phí cao mà không nhận được giá trị",
    "Không biết khoá nào phù hợp trình độ",
    "Sợ cam kết dài hạn",
  ],
  "Tài chính": [
    "Sợ bị lừa, bị ép mua",
    "Khó hiểu điều khoản",
    "Lo lãi suất / phí ẩn",
    "Không biết gói nào phù hợp",
    "Sợ thủ tục phức tạp",
  ],
  "Công nghệ": [
    "Sợ không tương thích thiết bị",
    "Khó setup / sử dụng",
    "Lo bảo mật / privacy",
    "Lo chi phí license cao",
    "Sợ tool ngừng hoạt động sau khi mua",
  ],
  "Mỹ phẩm": [
    "Sợ kích ứng da",
    "Sợ mua hàng giả",
    "Khó chọn sản phẩm phù hợp da",
    "Lo hiệu quả không thấy nhanh",
    "Lo thành phần không an toàn",
  ],
  "Du lịch": [
    "Lo phòng không như hình",
    "Sợ giá tăng đột ngột",
    "Khó tìm review đáng tin",
    "Lo an toàn khu vực",
    "Sợ huỷ phải mất phí cao",
  ],
  "F&B": [
    "Sợ chất lượng không như mô tả",
    "Lo vệ sinh an toàn thực phẩm",
    "Giá có hợp lý không",
    "Khó tìm chỗ ngon đúng vùng",
    "Sợ phục vụ chậm / thái độ kém",
  ],
  "Generic": [
    "Sợ mua phải hàng kém chất lượng",
    "Khó so sánh các lựa chọn",
    "Lo giá có ưu đãi tốt nhất chưa",
    "Sợ không có bảo hành / hậu mãi",
    "Khó tìm nhà cung cấp uy tín",
  ],
};

export const CONTENT_GAP_GENERIC = [
  "Bảng giá minh bạch chi tiết (đối thủ thường giấu)",
  "Case study thật từ khách hàng có hình ảnh trước/sau",
  "Video so sánh trực quan",
  "FAQ chi tiết 20+ câu thay vì 5-7 câu cơ bản",
  "Calculator/Tool tương tác giúp user ước tính",
  "Bảng so sánh đa chiều (≥5 tiêu chí, ≥3 lựa chọn)",
  "Review tổng hợp từ nhiều nguồn (Google, Facebook, forum)",
  "Hướng dẫn xử lý tình huống xấu",
  "Infographic tóm tắt quy trình",
  "Local-specific content (data theo từng quận/thành phố)",
  "Updated content theo năm/tháng",
  "Expert interview / quote chuyên gia",
  "Original research / khảo sát",
  "Mythbusting - đập tan hiểu lầm phổ biến",
  "Beginner-friendly glossary",
];

// Content type mapping (Primary, Sub) → Content Type
export const CONTENT_TYPE_MAP = {
  "Informational|Definition": "Pillar page / Blog post",
  "Informational|How-to": "Blog post (step-by-step)",
  "Informational|Why/Causes": "Blog post",
  "Informational|Symptoms": "Blog post (medical-grade)",
  "Informational|General-info": "Blog post",
  "Commercial|Review": "Review page / Blog",
  "Commercial|Pros-Cons": "Comparison-style blog",
  "Commercial|Experience": "Case study / Blog",
  "Comparison|Comparison": "Comparison page",
  "Comparison|List-Top": "Listicle / Pillar page",
  "Comparison|Best-of": "Listicle / Best-of page",
  "Transactional|Pricing": "Service/Product page",
  "Transactional|Purchase": "Product page / E-commerce",
  "Transactional|Booking": "Landing page (booking)",
  "Transactional|Download": "Landing page (download)",
  "Transactional|Signup": "Landing page (signup)",
  "Local|Local-search": "Local landing page",
  "Local|Local-pricing": "Local service page",
  "Local|Local-booking": "Local booking page",
  "Navigational|Brand-search": "Homepage / Brand page",
  "Navigational|Login": "Login page",
  "Navigational|Official-site": "Homepage",
};

// SERP features per (Primary, Sub)
export const SERP_MAP = {
  "Informational|Definition": ["Featured Snippet (Definition)", "People Also Ask", "Knowledge Panel"],
  "Informational|How-to": ["Featured Snippet (List)", "Video Carousel", "People Also Ask"],
  "Informational|Why/Causes": ["People Also Ask", "Featured Snippet (Paragraph)"],
  "Informational|Symptoms": ["People Also Ask", "Knowledge Panel", "YMYL warnings"],
  "Informational|General-info": ["People Also Ask", "Featured Snippet"],
  "Commercial|Review": ["Reviews stars", "People Also Ask", "Image Pack"],
  "Commercial|Pros-Cons": ["Featured Snippet (Table)", "People Also Ask"],
  "Commercial|Experience": ["People Also Ask", "Image Pack"],
  "Comparison|Comparison": ["Featured Snippet (Table)", "People Also Ask", "Shopping Results"],
  "Comparison|List-Top": ["List Snippet", "Image Pack", "Top Stories"],
  "Comparison|Best-of": ["List Snippet", "Reviews", "Top Stories"],
  "Transactional|Pricing": ["Shopping Results", "Local Pack", "People Also Ask"],
  "Transactional|Purchase": ["Shopping Results", "Reviews", "Site Links"],
  "Transactional|Booking": ["Local Pack", "Site Links", "Reservation"],
  "Transactional|Download": ["Site Links", "Featured Snippet"],
  "Transactional|Signup": ["Site Links"],
  "Local|Local-search": ["Local Pack (3-pack)", "Map", "Reviews"],
  "Local|Local-pricing": ["Local Pack", "Featured Snippet"],
  "Local|Local-booking": ["Local Pack", "Reservation", "Reviews"],
  "Navigational|Brand-search": ["Site Links", "Knowledge Panel", "Twitter Cards"],
  "Navigational|Login": ["Site Links"],
  "Navigational|Official-site": ["Site Links", "Knowledge Panel"],
};

// H1 templates per (Primary, Sub)
export const H1_MAP = {
  "Informational|Definition": "{kw_title} là gì? Định nghĩa, vai trò và ứng dụng [{year}]",
  "Informational|How-to": "Cách {kw_clean}: hướng dẫn chi tiết từng bước [{year}]",
  "Informational|Why/Causes": "Tại sao {kw_clean}? Nguyên nhân và cách khắc phục",
  "Informational|Symptoms": "Dấu hiệu {kw_clean} - cách nhận biết & xử lý sớm",
  "Informational|General-info": "Tất tần tật về {kw_title} - thông tin cần biết [{year}]",
  "Commercial|Review": "Review {kw_title} {year}: ưu nhược điểm thực tế - có nên mua?",
  "Commercial|Pros-Cons": "{kw_title} có tốt không? Ưu nhược điểm thực tế từ người dùng",
  "Commercial|Experience": "Kinh nghiệm dùng {kw_title}: chia sẻ thực tế từ người dùng",
  "Comparison|Comparison": "So sánh {kw_title}: nên chọn loại nào cho phù hợp?",
  "Comparison|List-Top": "Top {kw_title} tốt nhất [{year}] - đánh giá chi tiết",
  "Comparison|Best-of": "{kw_title} tốt nhất [{year}]: đánh giá chuyên sâu",
  "Transactional|Pricing": "Giá {kw_clean} [{year}]: bảng giá chi tiết & ưu đãi mới nhất",
  "Transactional|Purchase": "Mua {kw_clean} chính hãng - giá tốt + bảo hành dài hạn",
  "Transactional|Booking": "Đặt lịch {kw_clean} online - tư vấn miễn phí 24/7",
  "Transactional|Download": "Tải {kw_clean} miễn phí - phiên bản mới nhất [{year}]",
  "Transactional|Signup": "Đăng ký {kw_clean} - nhận ngay ưu đãi hấp dẫn",
  "Local|Local-search": "{kw_title} - top địa chỉ uy tín [{year}]",
  "Local|Local-pricing": "Giá {kw_clean}: bảng giá chi tiết & khuyến mãi",
  "Local|Local-booking": "Đặt lịch {kw_clean} - hotline 24/7",
  "Navigational|Brand-search": "{kw_title} | Trang chủ chính thức",
  "Navigational|Login": "Đăng nhập {kw_title} - truy cập tài khoản",
  "Navigational|Official-site": "{kw_title} | Trang chủ chính thức",
};

// Journey stage default per Primary
export const DEFAULT_JOURNEY = {
  "Informational": "TOFU",
  "Navigational": "BOFU",
  "Commercial": "MOFU",
  "Comparison": "MOFU",
  "Local": "BOFU",
  "Transactional": "BOFU",
};
