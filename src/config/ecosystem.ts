export type SocialPlatform = 'youtube' | 'tiktok' | 'facebook';

export type ChannelStatus = 'active' | 'coming_soon';

export interface BankAccountConfig {
  bankName: string;
  bankShortName: string;
  bankCode: string; // Mã VietQR (VD: TCB)
  bankBin: string; // Mã BIN NAPAS (VD: 970407)
  accountNumber: string;
  accountNumberFormatted: string;
  accountHolder: string;
  branch?: string;
  originalQrImage: string;
}

export interface CoffeePlatformConfig {
  name: string;
  handle: string;
  url: string;
  unitPriceUsd: number;
  tagline: string;
}

export interface ChannelItem {
  id: string;
  name: string;
  handle: string;
  platform: SocialPlatform;
  category: string;
  description: string;
  url?: string;
  transferCode: string; // Tiền tố tự động gắn vào nội dung chuyển khoản để phân biệt nguồn kênh
  status: ChannelStatus;
  featured?: boolean;
  tags: string[];
  accentColor: string;
  /** Tùy chọn ghi đè nếu sau này có kênh muốn nhận về tài khoản riêng */
  bankAccountOverride?: Partial<BankAccountConfig>;
}

export type TierIconKey = 'tea' | 'coffee' | 'audio' | 'rocket';

export interface DonationTier {
  id: string;
  amount: number;
  iconKey: TierIconKey;
  label: string;
  subtitle: string;
  popular?: boolean;
}

export interface SupportImpactItem {
  title: string;
  description: string;
  percent: number;
  color: string;
}

export interface FaqItem {
  key: string;
  question: string;
  answer: string;
}

export const BRAND_PROFILE = {
  brandName: 'Khoa Dev',
  ecosystemName: 'KHOADEVCOMPANY',
  tagline: 'Sáng tạo nội dung Truyện Audio, Công nghệ & Giải trí đa nền tảng',
  heroHeadline: 'Tiếp thêm năng lượng cho hành trình sáng tạo',
  heroDescription:
    'Mỗi ly cà phê hay lời động viên từ bạn là động lực lớn giúp mình duy trì lịch ra tập đều đặn, nâng cấp chất lượng âm thanh — hình ảnh và xây dựng thêm nhiều kênh hữu ích trên YouTube, TikTok và Facebook.',
  creatorName: 'Vũ Trí Khoa',
  websiteUrl: 'https://khoadev.vn',
  defaultChannelId: 'yt-khoadev',
};

/**
 * Thông tin ngân hàng dùng chung cho toàn bộ hệ sinh thái kênh.
 * Cập nhật tại đây sẽ tự động áp dụng cho tất cả mã VietQR động và nút sao chép.
 */
export const SHARED_BANK_ACCOUNT: BankAccountConfig = {
  bankName: 'Ngân hàng TMCP Kỹ Thương Việt Nam (Techcombank)',
  bankShortName: 'Techcombank',
  bankCode: 'TCB',
  bankBin: '970407',
  accountNumber: '228886668686',
  accountNumberFormatted: '2288 8666 8686',
  accountHolder: 'VU TRI KHOA',
  originalQrImage: '/donate-qr.jpg',
};

/**
 * Thông tin Buy Me a Coffee (phù hợp cho khán giả quốc tế / thẻ Visa, Mastercard, Apple Pay).
 */
export const BUY_ME_A_COFFEE: CoffeePlatformConfig = {
  name: 'Buy Me a Coffee',
  handle: 'chilldeveloper',
  url: 'https://buymeacoffee.com/chilldeveloper',
  unitPriceUsd: 5,
  tagline: 'Hỗ trợ Visa, Mastercard, Apple Pay & Google Pay — cực tiện cho anh em ở nước ngoài',
};

/**
 * DANH SÁCH HỆ SINH THÁI KÊNH (DỄ DÀNG MỞ RỘNG)
 * ------------------------------------------------------------
 * Sau này khi tạo thêm kênh YouTube, TikTok hoặc Facebook mới:
 * 1. Thêm 1 object mới vào mảng CHANNELS bên dưới (hoặc đổi status từ 'coming_soon' -> 'active' và điền url).
 * 2. Dùng link dạng: https://<ten-mien-cua-ban>/?c=<id> gắn vào phần mô tả/bio của kênh đó.
 *    Ví dụ: /?c=yt-khoadev hoặc /?c=tt-khoadev
 * Trang donate sẽ tự nhận diện kênh, gắn tag nguồn kênh vào nội dung chuyển khoản & mã QR!
 */
export const CHANNELS: ChannelItem[] = [
  {
    id: 'yt-khoadev',
    name: 'Khoa Dev Company',
    handle: '@KHOADEVCOMPANY',
    platform: 'youtube',
    category: 'Truyện Audio & Giải trí',
    description:
      'Kênh YouTube chính thức phát sóng các bộ truyện audio dài tập: Tiên Hiệp, Huyền Huyễn, Mạt Thế, Đô Thị với chất lượng nghe êm ái mỗi ngày.',
    url: 'https://www.youtube.com/@KHOADEVCOMPANY',
    transferCode: 'YT KHOADEV',
    status: 'active',
    featured: true,
    tags: ['Truyện Audio', 'Tiên Hiệp', 'Huyền Huyễn', 'Dài tập'],
    accentColor: '#FF0033',
  },
  {
    id: 'yt-chilldev',
    name: 'Chill Developer',
    handle: 'YouTube Tech & Dev',
    platform: 'youtube',
    category: 'Lập trình • AI • Chill Vibes',
    description:
      'Kênh YouTube mở rộng chia sẻ kiến thức lập trình thực chiến, công cụ AI, làm sản phẩm phần mềm và những buổi code chill cuối tuần.',
    transferCode: 'YT CHILLDEV',
    status: 'coming_soon',
    tags: ['Coding', 'AI Tools', 'Product', 'Vlog'],
    accentColor: '#FF0033',
  },
  {
    id: 'tt-khoadev',
    name: 'Khoa Dev Official',
    handle: 'TikTok Short Clips',
    platform: 'tiktok',
    category: 'Clip ngắn & Trích đoạn hay',
    description:
      'Những trích đoạn truyện audio cuốn hút, mẹo công nghệ nhanh gọn dưới 60 giây và hậu trường sáng tạo nội dung hằng ngày.',
    transferCode: 'TT KHOADEV',
    status: 'coming_soon',
    tags: ['Short Audio', 'Review nhanh', 'Tech Tips'],
    accentColor: '#FE2C55',
  },
  {
    id: 'fb-khoadev',
    name: 'Khoa Dev Community',
    handle: 'Facebook Fanpage',
    platform: 'facebook',
    category: 'Cộng đồng & Lịch ra tập',
    description:
      'Nơi giao lưu trực tiếp, bình chọn bộ truyện tiếp theo, cập nhật lịch phát sóng mới nhất và kết nối cùng cộng đồng yêu truyện & công nghệ.',
    transferCode: 'FB KHOADEV',
    status: 'coming_soon',
    tags: ['Cộng đồng', 'Bình chọn truyện', 'Lịch phát sóng'],
    accentColor: '#1877F2',
  },
];

export const DONATION_TIERS: DonationTier[] = [
  {
    id: 'tea',
    amount: 20000,
    iconKey: 'tea',
    label: 'Ly trà đá / cà phê',
    subtitle: 'Tiếp sức buổi sáng tỉnh táo',
  },
  {
    id: 'pho',
    amount: 50000,
    iconKey: 'coffee',
    label: 'Combo cà phê & bánh',
    subtitle: 'Động lực thu thêm tập mới',
    popular: true,
  },
  {
    id: 'episode',
    amount: 100000,
    iconKey: 'audio',
    label: 'Ủng hộ 1 tập dài',
    subtitle: 'Nâng cấp mic & hậu kỳ âm thanh',
  },
  {
    id: 'boost',
    amount: 200000,
    iconKey: 'rocket',
    label: 'Siêu tiếp năng lượng',
    subtitle: 'Đồng hành phát triển đa kênh',
  },
];

export const COFFEE_PRESETS = [
  { cups: 1, label: '1 ly cà phê', note: 'Khởi đầu ngày mới chill' },
  { cups: 3, label: '3 ly cà phê', note: 'Tiếp lửa cho cả tuần ra video', popular: true },
  { cups: 5, label: '5 ly cà phê', note: 'VIP đồng hành cùng Khoa Dev' },
];

export const SUPPORT_IMPACTS: SupportImpactItem[] = [
  {
    title: 'Thiết bị âm thanh & sản xuất',
    description: 'Đầu tư micro, xử lý âm thanh, dựng video sắc nét và mượt mà hơn trên mọi nền tảng.',
    percent: 45,
    color: '#D97706',
  },
  {
    title: 'Công cụ AI, phần mềm & hạ tầng',
    description: 'Duy trì bản quyền phần mềm dựng phim, lưu trữ dữ liệu và máy chủ phục vụ hệ sinh thái kênh.',
    percent: 35,
    color: '#EA580C',
  },
  {
    title: 'Duy trì lịch ra tập đều đặn',
    description: 'Có thêm thời gian chuyên tâm chọn lọc nội dung chất lượng cho YouTube, TikTok và Facebook.',
    percent: 20,
    color: '#16A34A',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    key: '1',
    question: 'Mình có bắt buộc phải chọn số tiền cố định không?',
    answer:
      'Hoàn toàn không nhé! Bạn có thể chọn nhanh mức gợi ý, nhập bất kỳ con số nào bạn muốn hoặc để trống số tiền rồi tự nhập trực tiếp trên ứng dụng ngân hàng. Mọi tấm lòng dù nhỏ nhất đều vô cùng đáng quý.',
  },
  {
    key: '2',
    question: 'Quét mã VietQR có mất phí chuyển khoản không?',
    answer:
      'Chuyển khoản qua VietQR / NAPAS 247 giữa các ngân hàng tại Việt Nam hiện hoàn toàn miễn phí và tiền sẽ đến ngay tức thì 24/7.',
  },
  {
    key: '3',
    question: 'Mình đang ở nước ngoài thì ủng hộ bằng cách nào?',
    answer:
      'Bạn chỉ cần chuyển sang tab "Buy Me a Coffee" ngay trên khung ủng hộ. Nền tảng hỗ trợ thanh toán nhanh bằng thẻ Visa, Mastercard, Apple Pay và Google Pay rất tiện lợi.',
  },
  {
    key: '4',
    question: 'Trang này dùng chung cho tất cả kênh YouTube, TikTok và Facebook của Khoa Dev chứ?',
    answer:
      'Đúng rồi! Đây là cổng ủng hộ chính thức dùng chung cho toàn bộ hệ sinh thái KHOADEVCOMPANY. Bạn có thể chọn đúng kênh bạn yêu thích để nội dung chuyển khoản tự động gắn tên kênh đó nhé.',
  },
];

export const PLATFORM_META: Record<
  SocialPlatform,
  { label: string; color: string; bgSoft: string; borderSoft: string }
> = {
  youtube: {
    label: 'YouTube',
    color: '#FF0033',
    bgSoft: 'rgba(255, 0, 51, 0.08)',
    borderSoft: 'rgba(255, 0, 51, 0.22)',
  },
  tiktok: {
    label: 'TikTok',
    color: '#FE2C55',
    bgSoft: 'rgba(254, 44, 85, 0.08)',
    borderSoft: 'rgba(254, 44, 85, 0.22)',
  },
  facebook: {
    label: 'Facebook',
    color: '#1877F2',
    bgSoft: 'rgba(24, 119, 242, 0.08)',
    borderSoft: 'rgba(24, 119, 242, 0.22)',
  },
};
