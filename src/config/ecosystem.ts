export type SocialPlatform = 'youtube' | 'tiktok' | 'facebook' | 'website';

export interface BankAccountConfig {
  bankName: string;
  bankShortName: string;
  bankCode: string; // Mã VietQR (VD: TCB)
  bankBin: string; // Mã BIN NAPAS (VD: 970407)
  accountNumber: string;
  accountNumberFormatted: string;
  accountHolder: string;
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
  url: string;
  transferCode: string; // Tiền tố tự động gắn vào nội dung chuyển khoản để phân biệt nguồn kênh
  featured?: boolean;
  tags: string[];
  accentColor: string;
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
  tagline: 'Kênh sáng tạo nội dung & công nghệ chính thức của Khoa Dev',
  heroHeadline: 'Tiếp thêm năng lượng cho hành trình sáng tạo',
  heroDescription:
    'Mỗi ly cà phê hay lời động viên từ bạn là động lực lớn giúp mình duy trì lịch ra nội dung đều đặn, đầu tư chất lượng âm thanh — hình ảnh tốt hơn trên các kênh chính thức của Khoa Dev.',
  creatorName: 'Vũ Trí Khoa',
  websiteUrl: 'https://www.khoadev.vn/',
  donateUrl: 'https://donate.khoadev.vn/',
  defaultChannelId: 'yt-khoadev',
};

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

export const BUY_ME_A_COFFEE: CoffeePlatformConfig = {
  name: 'Buy Me a Coffee',
  handle: 'chilldeveloper',
  url: 'https://buymeacoffee.com/chilldeveloper',
  unitPriceUsd: 5,
  tagline:
    'Hỗ trợ Visa, Mastercard, Apple Pay & Google Pay — tiện lợi cho khán giả ở nước ngoài',
};

/**
 * Danh sách các kênh & trang chính thức đã công khai của Khoa Dev.
 */
export const CHANNELS: ChannelItem[] = [
  {
    id: 'yt-khoadev',
    name: 'Khoa Dev Company',
    handle: '@khoadevcompany',
    platform: 'youtube',
    category: 'Kênh YouTube chính thức',
    description:
      'Kênh YouTube chính thức phát sóng các bộ truyện audio dài tập: Tiên Hiệp, Huyền Huyễn, Mạt Thế, Đô Thị với chất lượng nghe êm ái mỗi ngày.',
    url: 'https://www.youtube.com/@khoadevcompany',
    transferCode: 'YT KHOADEV',
    featured: true,
    tags: ['Truyện Audio', 'Tiên Hiệp', 'Huyền Huyễn', 'Dài tập'],
    accentColor: '#FF0033',
  },
  {
    id: 'tt-khoadev',
    name: 'Khoa Dev TikTok',
    handle: '@company.khoadev.vn',
    platform: 'tiktok',
    category: 'Kênh TikTok chính thức',
    description:
      'Kênh TikTok chính thức của Khoa Dev Company — cập nhật video ngắn, trích đoạn nổi bật và nội dung sáng tạo nhanh gọn mỗi ngày.',
    url: 'https://www.tiktok.com/@company.khoadev.vn',
    transferCode: 'TT KHOADEV',
    tags: ['Video ngắn', 'Trích đoạn', 'Khoa Dev'],
    accentColor: '#FE2C55',
  },
  {
    id: 'fb-khoadev',
    name: 'Khoa Dev Facebook',
    handle: 'profile.khoadev.vn',
    platform: 'facebook',
    category: 'Trang Facebook chính thức',
    description:
      'Kênh kết nối và giao lưu chính thức trên Facebook — cập nhật thông báo mới, tương tác cùng khán giả và chia sẻ hoạt động của Khoa Dev.',
    url: 'https://www.facebook.com/profile.khoadev.vn',
    transferCode: 'FB KHOADEV',
    tags: ['Cộng đồng', 'Giao lưu', 'Thông báo'],
    accentColor: '#1877F2',
  },
  {
    id: 'web-khoadev',
    name: 'Website Khoa Dev',
    handle: 'khoadev.vn',
    platform: 'website',
    category: 'Trang web chính thức',
    description:
      'Trang thông tin chính thức của Khoa Dev — giới thiệu sản phẩm, dự án công nghệ và dịch vụ phát triển phần mềm, website, ứng dụng & AI.',
    url: 'https://www.khoadev.vn/',
    transferCode: 'WEB KHOADEV',
    tags: ['Website', 'Phần mềm', 'Công nghệ', 'AI'],
    accentColor: '#D97706',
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
    subtitle: 'Đồng hành cùng hành trình sáng tạo',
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
    description:
      'Đầu tư micro, xử lý âm thanh, dựng video sắc nét và mượt mà hơn trên các kênh chính thức.',
    percent: 45,
    color: '#D97706',
  },
  {
    title: 'Công cụ AI, phần mềm & hạ tầng',
    description:
      'Duy trì bản quyền phần mềm dựng phim, lưu trữ dữ liệu và máy chủ vận hành ổn định.',
    percent: 35,
    color: '#EA580C',
  },
  {
    title: 'Duy trì lịch ra tập đều đặn',
    description:
      'Có thêm thời gian chuyên tâm chọn lọc và hoàn thiện nội dung chất lượng gửi tới khán giả.',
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
    question: 'Làm sao để nhận biết đúng kênh chính chủ của Khoa Dev?',
    answer:
      'Tất cả các trang chính chủ hiện có đều được liệt kê trực tiếp tại mục "Hệ sinh thái kênh chính thức" trên trang donate.khoadev.vn này, và chỉ nhận ủng hộ duy nhất qua Techcombank 2288 8666 8686 (VU TRI KHOA) hoặc buymeacoffee.com/chilldeveloper.',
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
  website: {
    label: 'Website',
    color: '#D97706',
    bgSoft: 'rgba(217, 119, 6, 0.1)',
    borderSoft: 'rgba(217, 119, 6, 0.28)',
  },
};
