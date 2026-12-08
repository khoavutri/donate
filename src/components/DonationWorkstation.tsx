import { useEffect, useMemo, useState } from 'react';
import {
  App as AntdApp,
  Button,
  Col,
  Divider,
  Input,
  InputNumber,
  Modal,
  Row,
  Segmented,
  Space,
  Spin,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import {
  ArrowRightOutlined,
  CheckOutlined,
  CoffeeOutlined,
  CopyOutlined,
  CustomerServiceOutlined,
  DownloadOutlined,
  ExpandOutlined,
  FireOutlined,
  GlobalOutlined,
  HeartFilled,
  LinkOutlined,
  QrcodeOutlined,
  RocketOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';
import {
  BRAND_PROFILE,
  BUY_ME_A_COFFEE,
  CHANNELS,
  COFFEE_PRESETS,
  DONATION_TIERS,
  PLATFORM_META,
  SHARED_BANK_ACCOUNT,
  type BankAccountConfig,
  type ChannelItem,
  type TierIconKey,
} from '../config/ecosystem';
import {
  buildTransferMemo,
  buildVietQrUrl,
  formatNumberInput,
  formatVnd,
  parseNumberInput,
} from '../utils/vietqr';
import {
  BuyMeACoffeeIcon,
  PlatformIcon,
  TechcombankMark,
} from './BrandIcons';

export type PaymentTab = 'vietqr' | 'coffee';

interface DonationWorkstationProps {
  selectedChannelId: string;
  onSelectChannel: (channelId: string) => void;
  paymentTab: PaymentTab;
  onChangePaymentTab: (tab: PaymentTab) => void;
  amount: number | null;
  onChangeAmount: (value: number | null) => void;
  donorName: string;
  onChangeDonorName: (value: string) => void;
  donorMessage: string;
  onChangeDonorMessage: (value: string) => void;
  onConfirmDonated: (summary: {
    channelLabel: string;
    amount: number | null;
    donorName: string;
    donorMessage: string;
    memo: string;
    method: PaymentTab;
  }) => void;
}

const { Text } = Typography;

function TierBadgeIcon({ iconKey, active }: { iconKey: TierIconKey; active: boolean }) {
  const icon =
    iconKey === 'tea' ? (
      <CoffeeOutlined />
    ) : iconKey === 'coffee' ? (
      <FireOutlined />
    ) : iconKey === 'audio' ? (
      <CustomerServiceOutlined />
    ) : (
      <RocketOutlined />
    );

  return (
    <span
      aria-hidden="true"
      style={{
        width: 32,
        height: 32,
        borderRadius: 10,
        display: 'grid',
        placeItems: 'center',
        fontSize: 16,
        background: active ? 'var(--accent-primary)' : 'var(--bg-surface-soft)',
        color: active ? '#ffffff' : 'var(--accent-primary)',
        transition: 'all 0.18s ease',
      }}
    >
      {icon}
    </span>
  );
}

export function DonationWorkstation({
  selectedChannelId,
  onSelectChannel,
  paymentTab,
  onChangePaymentTab,
  amount,
  onChangeAmount,
  donorName,
  onChangeDonorName,
  donorMessage,
  onChangeDonorMessage,
  onConfirmDonated,
}: DonationWorkstationProps) {
  const { message } = AntdApp.useApp();

  const [qrMode, setQrMode] = useState<'dynamic' | 'original'>('dynamic');
  const [qrLoaded, setQrLoaded] = useState(false);
  const [qrError, setQrError] = useState(false);
  const [qrZoomOpen, setQrZoomOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [coffeeCups, setCoffeeCups] = useState<number>(3);

  const selectedChannel: ChannelItem | undefined = useMemo(
    () => CHANNELS.find((ch) => ch.id === selectedChannelId),
    [selectedChannelId]
  );

  const activeBank: BankAccountConfig = useMemo(() => {
    if (selectedChannel?.bankAccountOverride) {
      return { ...SHARED_BANK_ACCOUNT, ...selectedChannel.bankAccountOverride };
    }
    return SHARED_BANK_ACCOUNT;
  }, [selectedChannel]);

  const transferCode = selectedChannel?.transferCode ?? 'KHOADEV';
  const channelLabel = selectedChannel
    ? `${selectedChannel.name} (${selectedChannel.handle})`
    : `Hệ sinh thái ${BRAND_PROFILE.ecosystemName}`;

  const transferMemo = useMemo(
    () => buildTransferMemo(transferCode, donorName, donorMessage),
    [transferCode, donorName, donorMessage]
  );

  // Debounce QR updates so typing donor name/message feels buttery smooth
  const [debouncedQrArgs, setDebouncedQrArgs] = useState({
    amount,
    memo: transferMemo,
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQrArgs({ amount, memo: transferMemo });
    }, 320);
    return () => window.clearTimeout(timer);
  }, [amount, transferMemo]);

  const dynamicQrUrl = useMemo(
    () =>
      buildVietQrUrl({
        bank: activeBank,
        amount: debouncedQrArgs.amount,
        memo: debouncedQrArgs.memo,
        template: 'qr_only',
      }),
    [activeBank, debouncedQrArgs.amount, debouncedQrArgs.memo]
  );

  const downloadableQrUrl = useMemo(
    () =>
      buildVietQrUrl({
        bank: activeBank,
        amount: debouncedQrArgs.amount,
        memo: debouncedQrArgs.memo,
        template: 'compact2',
      }),
    [activeBank, debouncedQrArgs.amount, debouncedQrArgs.memo]
  );

  useEffect(() => {
    if (qrMode === 'dynamic') {
      setQrLoaded(false);
      setQrError(false);
    }
  }, [dynamicQrUrl, qrMode]);

  const copyText = async (fieldKey: string, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(fieldKey);
      message.success(`Đã sao chép ${label}`);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === fieldKey ? null : prev));
      }, 1800);
    } catch {
      message.error('Không thể tự động sao chép, bạn vui lòng bôi đen và copy thủ công nhé.');
    }
  };

  const handleDownloadQr = async () => {
    const targetUrl =
      qrMode === 'original' || qrError ? activeBank.originalQrImage : downloadableQrUrl;
    const filename =
      qrMode === 'original' || qrError
        ? `techcombank-qr-${activeBank.accountNumber}.jpg`
        : `vietqr-${activeBank.accountNumber}-${debouncedQrArgs.amount || 'tuytam'}.png`;

    try {
      const response = await fetch(targetUrl);
      if (!response.ok) throw new Error('Fetch failed');
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(objectUrl);
      message.success('Đang tải ảnh mã QR về máy...');
    } catch {
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const showOriginalImage = qrMode === 'original' || qrError;
  const coffeeTotalUsd = coffeeCups * BUY_ME_A_COFFEE.unitPriceUsd;

  return (
    <section id="donate" className="hero-section">
      <div className="page-container">
        <Row gutter={[28, 28]} align="top">
          {/* LEFT COLUMN: Creator Hero + Channel Context + Interactive Controls */}
          <Col xs={24} lg={13}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              {/* Hero Header */}
              <div>
                <div className="hero-badge">
                  <span className="pulse-dot" />
                  {selectedChannel ? (
                    <>
                      <PlatformIcon
                        platform={selectedChannel.platform}
                        size={15}
                        style={{ color: PLATFORM_META[selectedChannel.platform].color }}
                      />
                      <span>Đang ủng hộ:</span>
                      <span style={{ color: 'var(--accent-primary)' }}>
                        {selectedChannel.handle}
                      </span>
                      {selectedChannel.url && (
                        <a
                          href={selectedChannel.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            color: 'var(--text-muted)',
                            marginLeft: 2,
                          }}
                          title={`Mở ${selectedChannel.name}`}
                        >
                          <LinkOutlined />
                        </a>
                      )}
                    </>
                  ) : (
                    <>
                      <GlobalOutlined style={{ color: 'var(--accent-primary)' }} />
                      <span>Cổng ủng hộ chung • {BRAND_PROFILE.ecosystemName}</span>
                    </>
                  )}
                </div>

                <h1 className="hero-title">
                  Tiếp thêm năng lượng cho{' '}
                  <span className="hero-title-accent">
                    {selectedChannel ? selectedChannel.name : BRAND_PROFILE.ecosystemName}
                  </span>
                </h1>

                <p className="hero-subtitle">{BRAND_PROFILE.heroDescription}</p>
              </div>

              {/* Multi-Channel Quick Selector */}
              <div>
                <div
                  style={{
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    marginBottom: 10,
                  }}
                >
                  Chọn kênh bạn muốn tiếp sức (dùng chung toàn hệ sinh thái)
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  <button
                    type="button"
                    className={`channel-pill ${selectedChannelId === 'all' ? 'is-active' : ''}`}
                    onClick={() => onSelectChannel('all')}
                  >
                    <GlobalOutlined style={{ color: 'var(--accent-primary)' }} />
                    <span>Tất cả kênh</span>
                  </button>

                  {CHANNELS.map((ch) => {
                    const isActive = selectedChannelId === ch.id;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        className={`channel-pill ${isActive ? 'is-active' : ''}`}
                        onClick={() => onSelectChannel(ch.id)}
                      >
                        <PlatformIcon
                          platform={ch.platform}
                          size={14}
                          style={{ color: PLATFORM_META[ch.platform].color }}
                        />
                        <span>{ch.name}</span>
                        {ch.status === 'coming_soon' && (
                          <span
                            style={{
                              fontSize: 10.5,
                              padding: '1px 6px',
                              borderRadius: 999,
                              background: 'var(--bg-surface-soft)',
                              color: 'var(--text-muted)',
                              fontWeight: 600,
                            }}
                          >
                            Sắp mở
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Payment Method Card */}
              <div className="surface-card" style={{ padding: '22px 22px 24px' }}>
                <div style={{ marginBottom: 20 }}>
                  <Segmented
                    block
                    size="large"
                    value={paymentTab}
                    onChange={(val) => onChangePaymentTab(val as PaymentTab)}
                    options={[
                      {
                        value: 'vietqr',
                        label: (
                          <Space size={6} style={{ padding: '4px 0', fontWeight: 700, fontSize: 13.5 }}>
                            <QrcodeOutlined />
                            <span>VietQR Ngân hàng</span>
                            <Tag
                              color="volcano"
                              className="segmented-extra-tag"
                              style={{ margin: 0, fontSize: 10.5, lineHeight: '18px', borderRadius: 999 }}
                            >
                              0đ
                            </Tag>
                          </Space>
                        ),
                      },
                      {
                        value: 'coffee',
                        label: (
                          <Space size={6} style={{ padding: '4px 0', fontWeight: 700, fontSize: 13.5 }}>
                            <CoffeeOutlined />
                            <span>Buy Me a Coffee</span>
                            <Tag
                              color="gold"
                              className="segmented-extra-tag"
                              style={{ margin: 0, fontSize: 10.5, lineHeight: '18px', borderRadius: 999 }}
                            >
                              Quốc tế
                            </Tag>
                          </Space>
                        ),
                      },
                    ]}
                  />
                </div>

                {paymentTab === 'vietqr' ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                    {/* Preset Tiers */}
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: 12,
                        }}
                      >
                        <span style={{ fontWeight: 700, fontSize: 14.5 }}>
                          1. Chọn mức ủng hộ nhanh
                        </span>
                        <Button
                          type="link"
                          size="small"
                          onClick={() => onChangeAmount(null)}
                          style={{ padding: 0, fontWeight: 600 }}
                        >
                          {amount ? 'Để trống (tự nhập trên app)' : 'Đang để mức tùy tâm'}
                        </Button>
                      </div>

                      <div className="tier-grid">
                        {DONATION_TIERS.map((tier) => {
                          const isSelected = amount === tier.amount;
                          return (
                            <button
                              key={tier.id}
                              type="button"
                              className={`tier-card ${isSelected ? 'is-selected' : ''}`}
                              onClick={() => onChangeAmount(tier.amount)}
                            >
                              {tier.popular && <span className="tier-popular-tag">Phổ biến</span>}
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  gap: 8,
                                }}
                              >
                                <TierBadgeIcon iconKey={tier.iconKey} active={isSelected} />
                                <span
                                  className="mono-text"
                                  style={{
                                    fontSize: 16,
                                    fontWeight: 800,
                                    color: isSelected
                                      ? 'var(--accent-primary)'
                                      : 'var(--text-primary)',
                                  }}
                                >
                                  {formatVnd(tier.amount)}
                                </span>
                              </div>
                              <div
                                style={{
                                  fontWeight: 700,
                                  fontSize: 13.5,
                                  color: 'var(--text-primary)',
                                  marginTop: 4,
                                }}
                              >
                                {tier.label}
                              </div>
                              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                                {tier.subtitle}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Custom Amount Input */}
                    <div>
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: 'var(--text-secondary)',
                          marginBottom: 6,
                        }}
                      >
                        Hoặc nhập số tiền tùy ý (VNĐ)
                      </div>
                      <InputNumber<number>
                        size="large"
                        style={{ width: '100%' }}
                        min={1000}
                        max={500000000}
                        step={10000}
                        value={amount ?? undefined}
                        placeholder="Ví dụ: 30.000, 150.000... (để trống nếu muốn tự nhập trên app)"
                        formatter={(val) => formatNumberInput(val)}
                        parser={(val) => parseNumberInput(val)}
                        onChange={(val) => onChangeAmount(val && val > 0 ? val : null)}
                        suffix={
                          <span
                            className="mono-text"
                            style={{ fontWeight: 700, color: 'var(--text-muted)' }}
                          >
                            VNĐ
                          </span>
                        }
                      />
                    </div>

                    {/* Donor Name & Message */}
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14.5, marginBottom: 10 }}>
                        2. Gửi lời nhắn kèm mã QR (tùy chọn)
                      </div>
                      <Row gutter={[12, 12]}>
                        <Col xs={24} sm={10}>
                          <Input
                            size="large"
                            maxLength={24}
                            value={donorName}
                            onChange={(e) => onChangeDonorName(e.target.value)}
                            placeholder="Tên / Biệt danh của bạn"
                            allowClear
                          />
                        </Col>
                        <Col xs={24} sm={14}>
                          <Input
                            size="large"
                            maxLength={40}
                            value={donorMessage}
                            onChange={(e) => onChangeDonorMessage(e.target.value)}
                            placeholder="Lời chúc hoặc tên bộ truyện muốn nghe..."
                            allowClear
                          />
                        </Col>
                      </Row>

                      <div
                        className="surface-card-soft"
                        style={{
                          marginTop: 12,
                          padding: '10px 14px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 10,
                          flexWrap: 'wrap',
                        }}
                      >
                        <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                          Nội dung tự động gắn vào QR:{' '}
                          <span
                            className="mono-text"
                            style={{
                              fontWeight: 700,
                              color: 'var(--accent-primary)',
                            }}
                          >
                            {transferMemo}
                          </span>
                        </div>
                        <Button
                          size="small"
                          type="text"
                          icon={copiedField === 'memo-inline' ? <CheckOutlined /> : <CopyOutlined />}
                          onClick={() => copyText('memo-inline', transferMemo, 'nội dung chuyển khoản')}
                        >
                          Sao chép
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Buy Me a Coffee Left Panel */
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>
                        Mời Khoa Dev một ly cà phê qua Buy Me a Coffee
                      </div>
                      <p style={{ margin: 0, fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                        {BUY_ME_A_COFFEE.tagline}. Chọn số ly bạn muốn tặng để xem nhanh tổng mức ủng hộ, sau đó hoàn tất an toàn trực tiếp trên trang Buy Me a Coffee chính chủ.
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      {COFFEE_PRESETS.map((preset) => {
                        const isSelected = coffeeCups === preset.cups;
                        return (
                          <button
                            key={preset.cups}
                            type="button"
                            className={`coffee-preset-btn ${isSelected ? 'is-selected' : ''}`}
                            onClick={() => setCoffeeCups(preset.cups)}
                          >
                            <div
                              style={{
                                width: 40,
                                height: 40,
                                margin: '0 auto 8px',
                                borderRadius: 12,
                                background: isSelected ? '#FFDD00' : 'var(--bg-surface-soft)',
                                color: isSelected ? '#111111' : 'var(--accent-primary)',
                                display: 'grid',
                                placeItems: 'center',
                                fontWeight: 800,
                              }}
                            >
                              <BuyMeACoffeeIcon size={20} />
                            </div>
                            <div style={{ fontWeight: 800, fontSize: 15 }}>{preset.label}</div>
                            <div
                              className="mono-text"
                              style={{
                                fontWeight: 700,
                                fontSize: 14,
                                color: 'var(--accent-primary)',
                                marginTop: 2,
                              }}
                            >
                              ${preset.cups * BUY_ME_A_COFFEE.unitPriceUsd} USD
                            </div>
                            <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 4 }}>
                              {preset.note}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div
                      className="surface-card-soft"
                      style={{
                        padding: '14px 16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                        flexWrap: 'wrap',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 700 }}>
                          Trang chính thức: buymeacoffee.com/{BUY_ME_A_COFFEE.handle}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                          Hỗ trợ Visa, Mastercard, Apple Pay, Google Pay — không cần tài khoản.
                        </div>
                      </div>
                      <Button
                        icon={copiedField === 'bmc-link' ? <CheckOutlined /> : <CopyOutlined />}
                        onClick={() =>
                          copyText('bmc-link', BUY_ME_A_COFFEE.url, 'link Buy Me a Coffee')
                        }
                      >
                        Copy link
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Col>

          {/* RIGHT COLUMN: High-Craft Payment / VietQR or Buy Me a Coffee Card */}
          <Col xs={24} lg={11}>
            <div style={{ position: 'sticky', top: 86 }}>
              {paymentTab === 'vietqr' ? (
                <div className="surface-card" style={{ padding: '22px 22px 24px' }}>
                  {/* Bank Header */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      marginBottom: 16,
                      flexWrap: 'wrap',
                    }}
                  >
                    <Space size={10}>
                      <TechcombankMark size={26} />
                      <div style={{ lineHeight: 1.2 }}>
                        <div style={{ fontWeight: 800, fontSize: 15, letterSpacing: '0.02em' }}>
                          TECHCOMBANK
                        </div>
                        <div style={{ fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 600 }}>
                          VietQR • NAPAS 247
                        </div>
                      </div>
                    </Space>

                    <Segmented
                      size="small"
                      value={qrMode}
                      onChange={(v) => setQrMode(v as 'dynamic' | 'original')}
                      options={[
                        { label: 'QR tự động', value: 'dynamic' },
                        { label: 'QR gốc', value: 'original' },
                      ]}
                    />
                  </div>

                  {/* QR Showcase Box (always pure white background for instant camera scan) */}
                  <div className="qr-showcase-frame">
                    <div className="qr-corner-wrapper">
                      {!showOriginalImage && !qrLoaded && (
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            display: 'grid',
                            placeItems: 'center',
                            background: 'rgba(255,255,255,0.82)',
                            borderRadius: 14,
                            zIndex: 2,
                          }}
                        >
                          <Spin />
                        </div>
                      )}

                      {showOriginalImage ? (
                        <img
                          src={activeBank.originalQrImage}
                          alt={`Mã QR Techcombank ${activeBank.accountHolder} - ${activeBank.accountNumberFormatted}`}
                          className="qr-original-image"
                        />
                      ) : (
                        <img
                          src={dynamicQrUrl}
                          alt={`Mã VietQR Techcombank ${activeBank.accountHolder}`}
                          className="qr-image"
                          onLoad={() => setQrLoaded(true)}
                          onError={() => {
                            setQrError(true);
                            setQrLoaded(true);
                          }}
                        />
                      )}
                    </div>

                    <div
                      style={{
                        marginTop: 10,
                        textAlign: 'center',
                        color: '#44403c',
                        fontSize: 12.5,
                        fontWeight: 600,
                      }}
                    >
                      {showOriginalImage ? (
                        <span>Mã QR gốc Techcombank • Mở app ngân hàng để quét</span>
                      ) : amount ? (
                        <span>
                          Đã điền sẵn{' '}
                          <strong className="mono-text" style={{ color: '#c2410c' }}>
                            {formatVnd(amount)}
                          </strong>{' '}
                          & nội dung chuyển khoản
                        </span>
                      ) : (
                        <span>Quét mã bằng bất kỳ ứng dụng ngân hàng nào tại VN</span>
                      )}
                    </div>

                    {/* QR Quick Actions */}
                    <Space size={8} style={{ marginTop: 12 }}>
                      <Button
                        size="small"
                        icon={<ExpandOutlined />}
                        onClick={() => setQrZoomOpen(true)}
                        className="qr-action-btn"
                      >
                        Phóng to QR
                      </Button>
                      <Button
                        size="small"
                        icon={<DownloadOutlined />}
                        onClick={handleDownloadQr}
                        className="qr-action-btn"
                      >
                        Tải ảnh QR
                      </Button>
                    </Space>
                  </div>

                  {/* Structured Copyable Bank Details */}
                  <div className="bank-detail-list" style={{ marginTop: 16 }}>
                    <div className="bank-detail-row is-highlight">
                      <div>
                        <div style={{ fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 600 }}>
                          Số tài khoản ({activeBank.bankShortName})
                        </div>
                        <div className="mono-text account-number-value">
                          {activeBank.accountNumberFormatted}
                        </div>
                      </div>
                      <Button
                        type="primary"
                        size="middle"
                        shape="round"
                        icon={copiedField === 'acc' ? <CheckOutlined /> : <CopyOutlined />}
                        onClick={() =>
                          copyText('acc', activeBank.accountNumber, 'số tài khoản Techcombank')
                        }
                      >
                        {copiedField === 'acc' ? 'Đã chép' : 'Sao chép'}
                      </Button>
                    </div>

                    <div className="bank-detail-row">
                      <div>
                        <div style={{ fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 600 }}>
                          Chủ tài khoản
                        </div>
                        <div style={{ fontSize: 14.5, fontWeight: 700 }}>
                          {activeBank.accountHolder}
                        </div>
                      </div>
                      <Tooltip title="Sao chép tên chủ tài khoản">
                        <Button
                          size="small"
                          type="text"
                          icon={copiedField === 'holder' ? <CheckOutlined /> : <CopyOutlined />}
                          onClick={() =>
                            copyText('holder', activeBank.accountHolder, 'tên chủ tài khoản')
                          }
                        />
                      </Tooltip>
                    </div>

                    <div className="bank-detail-row">
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div style={{ fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 600 }}>
                          Nội dung chuyển khoản
                        </div>
                        <div
                          className="mono-text"
                          style={{
                            fontSize: 13,
                            fontWeight: 700,
                            wordBreak: 'break-word',
                            color: 'var(--accent-primary)',
                          }}
                        >
                          {transferMemo}
                        </div>
                      </div>
                      <Tooltip title="Sao chép nội dung chuyển khoản">
                        <Button
                          size="small"
                          type="text"
                          icon={copiedField === 'memo' ? <CheckOutlined /> : <CopyOutlined />}
                          onClick={() =>
                            copyText('memo', transferMemo, 'nội dung chuyển khoản')
                          }
                        />
                      </Tooltip>
                    </div>
                  </div>

                  {/* Heartfelt Confirmation CTA */}
                  <Button
                    type="primary"
                    size="large"
                    block
                    className="warm-cta-btn"
                    icon={<HeartFilled />}
                    style={{ marginTop: 16, height: 48, borderRadius: 14, fontSize: 15 }}
                    onClick={() =>
                      onConfirmDonated({
                        channelLabel,
                        amount,
                        donorName,
                        donorMessage,
                        memo: transferMemo,
                        method: 'vietqr',
                      })
                    }
                  >
                    Tôi đã chuyển khoản — Gửi lời chúc
                  </Button>

                  <Divider style={{ margin: '16px 0 12px' }} />

                  {/* Always-visible Buy Me a Coffee Secondary Quick Access */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                    }}
                  >
                    <Space size={8}>
                      <BuyMeACoffeeIcon size={18} style={{ color: 'var(--accent-primary)' }} />
                      <Text type="secondary" style={{ fontSize: 12.5 }}>
                        Ở nước ngoài? Mời cà phê qua Visa / Apple Pay
                      </Text>
                    </Space>
                    <a
                      href={BUY_ME_A_COFFEE.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: 12.5,
                        fontWeight: 700,
                        color: 'var(--accent-primary)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Buy Me a Coffee <ArrowRightOutlined />
                    </a>
                  </div>
                </div>
              ) : (
                /* Buy Me a Coffee Right Card */
                <div className="bmc-hero-card" style={{ padding: '26px 24px' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 18,
                    }}
                  >
                    <Space size={10}>
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 14,
                          background: '#FFDD00',
                          color: '#111111',
                          display: 'grid',
                          placeItems: 'center',
                          boxShadow: '0 8px 18px -6px rgba(234, 179, 8, 0.65)',
                        }}
                      >
                        <BuyMeACoffeeIcon size={24} />
                      </div>
                      <div style={{ lineHeight: 1.25 }}>
                        <div style={{ fontWeight: 800, fontSize: 16 }}>Buy Me a Coffee</div>
                        <div style={{ fontSize: 12.5, opacity: 0.72, fontWeight: 600 }}>
                          @{BUY_ME_A_COFFEE.handle}
                        </div>
                      </div>
                    </Space>

                    <Tag color="gold" style={{ margin: 0, borderRadius: 999, fontWeight: 700 }}>
                      Verified Link
                    </Tag>
                  </div>

                  <div
                    style={{
                      padding: '18px 16px',
                      borderRadius: 18,
                      background: 'rgba(255, 255, 255, 0.58)',
                      border: '1px solid rgba(217, 119, 6, 0.18)',
                      color: '#1c1917',
                      marginBottom: 18,
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#57534e' }}>
                      Mức cà phê bạn vừa chọn
                    </div>
                    <div
                      className="mono-text"
                      style={{
                        fontSize: 34,
                        fontWeight: 800,
                        letterSpacing: '-0.02em',
                        margin: '4px 0',
                        color: '#1c1917',
                      }}
                    >
                      ${coffeeTotalUsd} USD
                    </div>
                    <div style={{ fontSize: 13, color: '#57534e', fontWeight: 500 }}>
                      {coffeeCups} ly cà phê × ${BUY_ME_A_COFFEE.unitPriceUsd} • ủng hộ{' '}
                      <strong>{selectedChannel ? selectedChannel.name : 'Khoa Dev'}</strong>
                    </div>
                  </div>

                  <a
                    href={BUY_ME_A_COFFEE.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bmc-cta-btn"
                  >
                    <BuyMeACoffeeIcon size={22} />
                    <span>Mời Khoa Dev {coffeeCups} ly cà phê</span>
                    <ArrowRightOutlined />
                  </a>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      flexWrap: 'wrap',
                      gap: 8,
                      marginTop: 16,
                    }}
                  >
                    {['Visa', 'Mastercard', 'Apple Pay', 'Google Pay'].map((method) => (
                      <span
                        key={method}
                        style={{
                          fontSize: 11.5,
                          fontWeight: 700,
                          padding: '4px 10px',
                          borderRadius: 999,
                          background: 'rgba(28, 25, 23, 0.08)',
                        }}
                      >
                        {method}
                      </span>
                    ))}
                  </div>

                  <div
                    style={{
                      marginTop: 16,
                      paddingTop: 14,
                      borderTop: '1px solid rgba(217, 119, 6, 0.18)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: 12.5,
                      opacity: 0.85,
                    }}
                  >
                    <Space size={6}>
                      <SafetyCertificateOutlined />
                      <span>Thanh toán bảo mật qua Stripe</span>
                    </Space>
                    <Button
                      type="link"
                      size="small"
                      onClick={() => onChangePaymentTab('vietqr')}
                      style={{ padding: 0, fontWeight: 700 }}
                    >
                      Dùng VietQR →
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </Col>
        </Row>
      </div>

      {/* Fullscreen-friendly Zoom QR Modal */}
      <Modal
        open={qrZoomOpen}
        onCancel={() => setQrZoomOpen(false)}
        footer={null}
        centered
        width={420}
        title={
          <Space size={8}>
            <TechcombankMark size={20} />
            <span>Quét mã VietQR — {activeBank.accountHolder}</span>
          </Space>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '12px 0' }}>
          <div
            style={{
              background: '#ffffff',
              padding: 16,
              borderRadius: 20,
              border: '1px solid rgba(28, 25, 23, 0.1)',
            }}
          >
            <img
              src={showOriginalImage ? activeBank.originalQrImage : downloadableQrUrl}
              alt="Mã VietQR phóng to"
              style={{
                width: '100%',
                maxWidth: 320,
                maxHeight: 420,
                objectFit: 'contain',
                display: 'block',
                borderRadius: 12,
              }}
            />
          </div>

          <div style={{ marginTop: 14, textAlign: 'center' }}>
            <div className="mono-text" style={{ fontSize: 17, fontWeight: 800 }}>
              {activeBank.accountNumberFormatted}
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
              {activeBank.bankShortName} • {activeBank.accountHolder}
            </div>
            {amount && (
              <Tag color="volcano" style={{ marginTop: 8, borderRadius: 999, fontWeight: 700 }}>
                Số tiền: {formatVnd(amount)}
              </Tag>
            )}
          </div>

          <Space style={{ marginTop: 16 }}>
            <Button icon={<DownloadOutlined />} onClick={handleDownloadQr} type="primary">
              Tải ảnh QR về máy
            </Button>
            <Button onClick={() => setQrZoomOpen(false)}>Đóng</Button>
          </Space>
        </div>
      </Modal>
    </section>
  );
}
