import { useMemo, useState } from 'react';
import { App as AntdApp, Button, Col, Row, Segmented, Space, Tag, Tooltip } from 'antd';
import {
  CheckCircleFilled,
  ExportOutlined,
  HeartFilled,
  LinkOutlined,
  SafetyCertificateFilled,
  ShareAltOutlined,
} from '@ant-design/icons';
import {
  BUY_ME_A_COFFEE,
  CHANNELS,
  PLATFORM_META,
  SHARED_BANK_ACCOUNT,
  type ChannelItem,
  type SocialPlatform,
} from '../config/ecosystem';
import { buildChannelShareUrl } from '../utils/vietqr';
import { PlatformIcon } from './BrandIcons';

interface EcosystemSectionProps {
  selectedChannelId: string;
  onChooseChannelToDonate: (channelId: string) => void;
  onOpenShareModal: () => void;
}

type FilterValue = 'all' | SocialPlatform;

export function EcosystemSection({
  selectedChannelId,
  onChooseChannelToDonate,
  onOpenShareModal,
}: EcosystemSectionProps) {
  const { message } = AntdApp.useApp();
  const [filter, setFilter] = useState<FilterValue>('all');

  const filteredChannels = useMemo(() => {
    if (filter === 'all') return CHANNELS;
    return CHANNELS.filter((ch) => ch.platform === filter);
  }, [filter]);

  const filterOptions = useMemo(() => {
    const platformsPresent = Array.from(
      new Set(CHANNELS.map((ch) => ch.platform))
    ) as SocialPlatform[];

    return [
      { label: `Tất cả (${CHANNELS.length})`, value: 'all' },
      ...platformsPresent.map((platform) => {
        const count = CHANNELS.filter((c) => c.platform === platform).length;
        const meta = PLATFORM_META[platform];
        return {
          value: platform,
          label: (
            <Space size={5}>
              <PlatformIcon platform={platform} size={14} style={{ color: meta.color }} />
              <span>
                {meta.label} ({count})
              </span>
            </Space>
          ),
        };
      }),
    ];
  }, []);

  const handleCopyDeepLink = async (channel: ChannelItem) => {
    const shareUrl = buildChannelShareUrl(channel.id);
    try {
      await navigator.clipboard.writeText(shareUrl);
      message.success(`Đã sao chép link donate cho ${channel.name}`);
    } catch {
      message.info(shareUrl);
    }
  };

  return (
    <section id="channels" className="section-block">
      <div className="page-container">
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 20,
            flexWrap: 'wrap',
            marginBottom: 24,
          }}
        >
          <div>
            <div className="section-eyebrow">Kênh chính chủ đã xác thực</div>
            <h2 className="section-heading">Hệ sinh thái kênh chính thức</h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 15, maxWidth: 620 }}>
              Danh sách các kênh mạng xã hội và trang web chính thức hiện đang hoạt động của Khoa
              Dev. Chọn kênh bạn yêu thích để gắn sẵn mã kênh vào nội dung chuyển khoản VietQR.
            </p>
          </div>

          <div className="ecosystem-filter-scroll">
            <Segmented
              value={filter}
              onChange={(val) => setFilter(val as FilterValue)}
              options={filterOptions}
            />
          </div>
        </div>

        <Row gutter={[20, 20]}>
          {filteredChannels.map((channel) => {
            const meta = PLATFORM_META[channel.platform];
            const isSelected = selectedChannelId === channel.id;

            return (
              <Col key={channel.id} xs={24} md={12}>
                <div className={`channel-card ${isSelected ? 'is-selected' : ''}`}>
                  <div>
                    {/* Top Row: Platform icon + Verified badge */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                        marginBottom: 14,
                      }}
                    >
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 8,
                          padding: '5px 12px',
                          borderRadius: 999,
                          background: meta.bgSoft,
                          border: `1px solid ${meta.borderSoft}`,
                          color: meta.color,
                          fontWeight: 700,
                          fontSize: 12.5,
                        }}
                      >
                        <PlatformIcon platform={channel.platform} size={15} />
                        <span>{meta.label}</span>
                      </div>

                      <Tag
                        icon={<CheckCircleFilled />}
                        color="success"
                        style={{ margin: 0, borderRadius: 999, fontWeight: 600 }}
                      >
                        Chính thức
                      </Tag>
                    </div>

                    {/* Title & Handle */}
                    <div style={{ marginBottom: 8 }}>
                      <div
                        style={{
                          fontSize: 19,
                          fontWeight: 800,
                          letterSpacing: '-0.015em',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {channel.name}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: 'var(--accent-primary)',
                          marginTop: 2,
                        }}
                      >
                        {channel.handle} •{' '}
                        <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>
                          {channel.category}
                        </span>
                      </div>
                    </div>

                    <p
                      style={{
                        margin: '10px 0 14px',
                        fontSize: 14,
                        lineHeight: 1.65,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {channel.description}
                    </p>

                    {/* Tags */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
                      {channel.tags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            fontSize: 12,
                            padding: '3px 10px',
                            borderRadius: 999,
                            background: 'var(--bg-surface-soft)',
                            color: 'var(--text-secondary)',
                            fontWeight: 500,
                          }}
                        >
                          #{tag}
                        </span>
                      ))}
                      <span
                        className="mono-text"
                        style={{
                          fontSize: 11.5,
                          padding: '3px 10px',
                          borderRadius: 999,
                          background: 'var(--accent-soft)',
                          color: 'var(--accent-primary)',
                          fontWeight: 700,
                        }}
                      >
                        CK: {channel.transferCode}
                      </span>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      paddingTop: 14,
                      borderTop: '1px solid var(--border-subtle)',
                      flexWrap: 'wrap',
                    }}
                  >
                    <Space size={8}>
                      <Button
                        type={isSelected ? 'default' : 'primary'}
                        className={isSelected ? undefined : 'warm-cta-btn'}
                        icon={<HeartFilled />}
                        shape="round"
                        onClick={() => onChooseChannelToDonate(channel.id)}
                      >
                        {isSelected ? 'Đang chọn kênh này' : 'Ủng hộ kênh này'}
                      </Button>

                      <Button
                        shape="round"
                        icon={<ExportOutlined />}
                        href={channel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {channel.platform === 'website' ? 'Truy cập web' : 'Xem kênh'}
                      </Button>
                    </Space>

                    <Tooltip title={`Sao chép link ?c=${channel.id}`}>
                      <Button
                        type="text"
                        size="small"
                        icon={<LinkOutlined />}
                        onClick={() => handleCopyDeepLink(channel)}
                      >
                        Copy link
                      </Button>
                    </Tooltip>
                  </div>
                </div>
              </Col>
            );
          })}
        </Row>

        {/* Official Verification Anti-Impersonation Banner */}
        <div
          className="surface-card-soft"
          style={{
            marginTop: 22,
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <Space align="start" size={12} style={{ flex: 1, minWidth: 260 }}>
            <SafetyCertificateFilled
              style={{ fontSize: 20, color: '#16a34a', marginTop: 2, flexShrink: 0 }}
            />
            <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--text-primary)' }}>
                Lưu ý xác thực chính chủ (tránh giả mạo):
              </strong>{' '}
              Khoa Dev chỉ nhận ủng hộ duy nhất qua{' '}
              <strong style={{ color: 'var(--text-primary)' }}>
                {SHARED_BANK_ACCOUNT.bankShortName}{' '}
                <span className="mono-text">{SHARED_BANK_ACCOUNT.accountNumberFormatted}</span> (
                {SHARED_BANK_ACCOUNT.accountHolder})
              </strong>{' '}
              và{' '}
              <a
                href={BUY_ME_A_COFFEE.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--accent-primary)', fontWeight: 700 }}
              >
                buymeacoffee.com/{BUY_ME_A_COFFEE.handle}
              </a>
              .
            </div>
          </Space>

          <Button icon={<ShareAltOutlined />} onClick={onOpenShareModal} shape="round">
            Chia sẻ link kênh
          </Button>
        </div>
      </div>
    </section>
  );
}
