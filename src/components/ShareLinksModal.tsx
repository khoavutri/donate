import { useState } from 'react';
import { App as AntdApp, Button, Modal, Space, Tag } from 'antd';
import { CheckOutlined, CopyOutlined, GlobalOutlined, ShareAltOutlined } from '@ant-design/icons';
import {
  BRAND_PROFILE,
  BUY_ME_A_COFFEE,
  CHANNELS,
  PLATFORM_META,
} from '../config/ecosystem';
import { buildChannelShareUrl } from '../utils/vietqr';
import { BuyMeACoffeeIcon, PlatformIcon } from './BrandIcons';

interface ShareLinksModalProps {
  open: boolean;
  onClose: () => void;
}

export function ShareLinksModal({ open, onClose }: ShareLinksModalProps) {
  const { message } = AntdApp.useApp();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, url: string, label: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      message.success(`Đã sao chép link cho ${label}`);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1800);
    } catch {
      message.info(url);
    }
  };

  const allUrl = buildChannelShareUrl('all');

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      centered
      width={560}
      title={
        <Space size={8}>
          <ShareAltOutlined style={{ color: 'var(--accent-primary)' }} />
          <span>Link donate dùng chung theo từng kênh</span>
        </Space>
      }
    >
      <p style={{ margin: '4px 0 16px', fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        Dán trực tiếp các đường dẫn bên dưới vào phần mô tả video YouTube, bio TikTok hoặc trang
        giới thiệu Facebook. Khi khán giả bấm vào, trang sẽ tự động chọn đúng kênh và gắn sẵn mã
        nguồn vào nội dung chuyển khoản VietQR.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {/* All Ecosystem Link */}
        <div className="bank-detail-row is-highlight">
          <div style={{ minWidth: 0, flex: 1 }}>
            <Space size={6}>
              <GlobalOutlined style={{ color: 'var(--accent-primary)' }} />
              <strong style={{ fontSize: 14 }}>Trang chủ hệ sinh thái ({BRAND_PROFILE.ecosystemName})</strong>
            </Space>
            <div
              className="mono-text"
              style={{
                fontSize: 12,
                color: 'var(--text-secondary)',
                marginTop: 4,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {allUrl}
            </div>
          </div>
          <Button
            type="primary"
            size="small"
            shape="round"
            icon={copiedId === 'all' ? <CheckOutlined /> : <CopyOutlined />}
            onClick={() => handleCopy('all', allUrl, 'Trang chủ hệ sinh thái')}
          >
            {copiedId === 'all' ? 'Đã chép' : 'Copy'}
          </Button>
        </div>

        {/* Per-channel Links */}
        {CHANNELS.map((ch) => {
          const url = buildChannelShareUrl(ch.id);
          const meta = PLATFORM_META[ch.platform];
          return (
            <div key={ch.id} className="bank-detail-row">
              <div style={{ minWidth: 0, flex: 1 }}>
                <Space size={7} wrap>
                  <PlatformIcon platform={ch.platform} size={15} style={{ color: meta.color }} />
                  <strong style={{ fontSize: 14 }}>{ch.name}</strong>
                  <Tag style={{ margin: 0, borderRadius: 999, fontSize: 11 }}>{ch.transferCode}</Tag>
                </Space>
                <div
                  className="mono-text"
                  style={{
                    fontSize: 12,
                    color: 'var(--text-muted)',
                    marginTop: 4,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {url}
                </div>
              </div>
              <Button
                size="small"
                shape="round"
                icon={copiedId === ch.id ? <CheckOutlined /> : <CopyOutlined />}
                onClick={() => handleCopy(ch.id, url, ch.name)}
              >
                {copiedId === ch.id ? 'Đã chép' : 'Copy'}
              </Button>
            </div>
          );
        })}

        {/* Buy Me a Coffee direct link */}
        <div className="bank-detail-row">
          <div style={{ minWidth: 0, flex: 1 }}>
            <Space size={7}>
              <BuyMeACoffeeIcon size={16} style={{ color: '#d97706' }} />
              <strong style={{ fontSize: 14 }}>Buy Me a Coffee (Quốc tế)</strong>
            </Space>
            <div
              className="mono-text"
              style={{
                fontSize: 12,
                color: 'var(--text-muted)',
                marginTop: 4,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {BUY_ME_A_COFFEE.url}
            </div>
          </div>
          <Button
            size="small"
            shape="round"
            icon={copiedId === 'bmc' ? <CheckOutlined /> : <CopyOutlined />}
            onClick={() => handleCopy('bmc', BUY_ME_A_COFFEE.url, 'Buy Me a Coffee')}
          >
            {copiedId === 'bmc' ? 'Đã chép' : 'Copy'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
