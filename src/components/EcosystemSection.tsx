import { useMemo, useState } from 'react';
import { App as AntdApp, Button, Col, Row, Segmented, Space, Tag, Tooltip } from 'antd';
import {
  CheckCircleFilled,
  ClockCircleOutlined,
  ExportOutlined,
  HeartFilled,
  LinkOutlined,
  ShareAltOutlined,
} from '@ant-design/icons';
import {
  CHANNELS,
  PLATFORM_META,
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

  const counts = useMemo(
    () => ({
      all: CHANNELS.length,
      youtube: CHANNELS.filter((c) => c.platform === 'youtube').length,
      tiktok: CHANNELS.filter((c) => c.platform === 'tiktok').length,
      facebook: CHANNELS.filter((c) => c.platform === 'facebook').length,
    }),
    []
  );

  const handleCopyDeepLink = async (channel: ChannelItem) => {
    const shareUrl = buildChannelShareUrl(channel.id);
    try {
      await navigator.clipboard.writeText(shareUrl);
      message.success(`Đã sao chép link donate riêng cho ${channel.name}`);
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
            <div className="section-eyebrow">Đa nền tảng • Thiết kế dùng chung</div>
            <h2 className="section-heading">Hệ sinh thái kênh Khoa Dev</h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 15, maxWidth: 620 }}>
              Một trang ủng hộ duy nhất phục vụ toàn bộ kênh YouTube, TikTok và Facebook. Chọn bất
              kỳ kênh nào bên dưới để tự động gắn tên kênh vào mã VietQR chuyển khoản.
            </p>
          </div>

          <div className="ecosystem-filter-scroll">
            <Segmented
              value={filter}
              onChange={(val) => setFilter(val as FilterValue)}
              options={[
                { label: `Tất cả (${counts.all})`, value: 'all' },
                {
                  label: (
                    <Space size={5}>
                      <PlatformIcon platform="youtube" size={14} style={{ color: '#FF0033' }} />
                      <span>YouTube ({counts.youtube})</span>
                    </Space>
                  ),
                  value: 'youtube',
                },
                {
                  label: (
                    <Space size={5}>
                      <PlatformIcon platform="tiktok" size={14} style={{ color: '#FE2C55' }} />
                      <span>TikTok ({counts.tiktok})</span>
                    </Space>
                  ),
                  value: 'tiktok',
                },
                {
                  label: (
                    <Space size={5}>
                      <PlatformIcon platform="facebook" size={14} style={{ color: '#1877F2' }} />
                      <span>Facebook ({counts.facebook})</span>
                    </Space>
                  ),
                  value: 'facebook',
                },
              ]}
            />
          </div>
        </div>

        <Row gutter={[20, 20]}>
          {filteredChannels.map((channel) => {
            const meta = PLATFORM_META[channel.platform];
            const isSelected = selectedChannelId === channel.id;
            const isActive = channel.status === 'active';

            return (
              <Col key={channel.id} xs={24} md={12}>
                <div className={`channel-card ${isSelected ? 'is-selected' : ''}`}>
                  <div>
                    {/* Top Row: Platform icon + Status */}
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

                      {isActive ? (
                        <Tag
                          icon={<CheckCircleFilled />}
                          color="success"
                          style={{ margin: 0, borderRadius: 999, fontWeight: 600 }}
                        >
                          Đang hoạt động
                        </Tag>
                      ) : (
                        <Tag
                          icon={<ClockCircleOutlined />}
                          color="default"
                          style={{ margin: 0, borderRadius: 999, fontWeight: 600 }}
                        >
                          Sắp ra mắt
                        </Tag>
                      )}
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
                        {isSelected
                          ? 'Đang chọn kênh này'
                          : isActive
                            ? 'Ủng hộ kênh này'
                            : 'Ủng hộ ra mắt'}
                      </Button>

                      {channel.url && (
                        <Button
                          shape="round"
                          icon={<ExportOutlined />}
                          href={channel.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Xem kênh
                        </Button>
                      )}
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

        {/* Extensible Architecture Callout */}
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
          <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            <strong style={{ color: 'var(--text-primary)' }}>
              Mở rộng không giới hạn cho tương lai:
            </strong>{' '}
            Khi phát triển thêm kênh YouTube, TikTok hoặc Facebook mới, chỉ cần thêm 1 mục vào file
            cấu hình{' '}
            <code className="mono-text" style={{ color: 'var(--accent-primary)', fontWeight: 700 }}>
              src/config/ecosystem.ts
            </code>{' '}
            và gắn đường dẫn{' '}
            <code className="mono-text" style={{ color: 'var(--accent-primary)', fontWeight: 700 }}>
              /?c=id-kenh
            </code>{' '}
            vào phần mô tả hoặc bio.
          </div>

          <Button icon={<ShareAltOutlined />} onClick={onOpenShareModal} shape="round">
            Xem tất cả link chia sẻ
          </Button>
        </div>
      </div>
    </section>
  );
}
