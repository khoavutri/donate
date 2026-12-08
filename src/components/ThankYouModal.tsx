import { Button, Modal, Space, Tag } from 'antd';
import { ExportOutlined, HeartFilled } from '@ant-design/icons';
import { BRAND_PROFILE, BUY_ME_A_COFFEE, CHANNELS } from '../config/ecosystem';
import { formatVnd } from '../utils/vietqr';
import { PlatformIcon } from './BrandIcons';

export interface DonationSummary {
  channelId: string;
  channelLabel: string;
  amount: number | null;
  donorName: string;
  donorMessage: string;
  memo: string;
  method: 'vietqr' | 'coffee';
}

interface ThankYouModalProps {
  open: boolean;
  summary: DonationSummary | null;
  onClose: () => void;
}

const CONFETTI_PIECES = [
  { left: '8%', bg: '#EA580C', delay: '0s' },
  { left: '16%', bg: '#F59E0B', delay: '0.15s' },
  { left: '25%', bg: '#FFDD00', delay: '0.05s' },
  { left: '36%', bg: '#22C55E', delay: '0.25s' },
  { left: '47%', bg: '#E31837', delay: '0.1s' },
  { left: '58%', bg: '#D97706', delay: '0.2s' },
  { left: '69%', bg: '#3B82F6', delay: '0.08s' },
  { left: '79%', bg: '#F97316', delay: '0.18s' },
  { left: '89%', bg: '#FACC15', delay: '0.12s' },
];

export function ThankYouModal({ open, summary, onClose }: ThankYouModalProps) {
  const targetChannel =
    CHANNELS.find((ch) => ch.id === summary?.channelId) ??
    CHANNELS.find((ch) => ch.id === BRAND_PROFILE.defaultChannelId);

  return (
    <Modal open={open} onCancel={onClose} footer={null} centered width={460}>
      <div className="confetti-stage">
        {open &&
          CONFETTI_PIECES.map((piece, idx) => (
            <span
              key={idx}
              className="confetti-piece"
              style={{
                left: piece.left,
                backgroundColor: piece.bg,
                animationDelay: piece.delay,
              }}
            />
          ))}

        <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <div
            style={{
              width: 64,
              height: 64,
              margin: '0 auto 14px',
              borderRadius: 20,
              background: 'linear-gradient(135deg, #ea580c 0%, #d97706 100%)',
              color: '#ffffff',
              display: 'grid',
              placeItems: 'center',
              boxShadow: '0 14px 28px -10px rgba(234, 88, 12, 0.55)',
            }}
          >
            <HeartFilled style={{ fontSize: 30 }} />
          </div>

          <h3 style={{ margin: '0 0 8px', fontSize: 22, fontWeight: 800 }}>
            Cảm ơn {summary?.donorName ? summary.donorName : 'bạn'} rất nhiều!
          </h3>

          <p
            style={{
              margin: '0 auto 18px',
              fontSize: 14.5,
              lineHeight: 1.65,
              color: 'var(--text-secondary)',
              maxWidth: 380,
            }}
          >
            Sự đồng hành của bạn là nguồn động lực tuyệt vời giúp{' '}
            <strong style={{ color: 'var(--text-primary)' }}>{BRAND_PROFILE.brandName}</strong> duy
            trì đam mê và sản xuất thêm thật nhiều nội dung chất lượng hơn nữa.
          </p>

          {summary && (
            <div
              className="surface-card-soft"
              style={{
                padding: '14px 16px',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                marginBottom: 20,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                <span style={{ color: 'var(--text-muted)' }}>Kênh ủng hộ</span>
                <strong style={{ color: 'var(--text-primary)' }}>{summary.channelLabel}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                <span style={{ color: 'var(--text-muted)' }}>Mức ủng hộ</span>
                <Tag color="volcano" style={{ margin: 0, borderRadius: 999, fontWeight: 700 }}>
                  {summary.amount ? formatVnd(summary.amount) : 'Tùy tâm trên app ngân hàng'}
                </Tag>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 13 }}>
                <span style={{ color: 'var(--text-muted)', flexShrink: 0 }}>Nội dung CK</span>
                <span
                  className="mono-text"
                  style={{ fontWeight: 700, color: 'var(--accent-primary)', textAlign: 'right' }}
                >
                  {summary.memo}
                </span>
              </div>
            </div>
          )}

          <Space orientation="vertical" style={{ width: '100%' }} size={10}>
            {targetChannel && (
              <Button
                type="primary"
                size="large"
                block
                className="warm-cta-btn"
                icon={<PlatformIcon platform={targetChannel.platform} size={17} />}
                href={targetChannel.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  minHeight: 46,
                  height: 'auto',
                  padding: '10px 14px',
                  borderRadius: 12,
                  whiteSpace: 'normal',
                  lineHeight: 1.35,
                }}
              >
                Quay lại {targetChannel.name} ({targetChannel.handle})
              </Button>
            )}
            <Space style={{ width: '100%', justifyContent: 'center' }} size={12}>
              <Button
                type="link"
                icon={<ExportOutlined />}
                href={BUY_ME_A_COFFEE.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buy Me a Coffee
              </Button>
              <Button onClick={onClose} shape="round">
                Đóng cửa sổ
              </Button>
            </Space>
          </Space>
        </div>
      </div>
    </Modal>
  );
}
