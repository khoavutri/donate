import { useState } from 'react';
import { App as AntdApp, Button, Modal, Segmented, Space, Tag, Tooltip } from 'antd';
import {
  CheckOutlined,
  CopyOutlined,
  ExportOutlined,
  GlobalOutlined,
  LinkOutlined,
  QrcodeOutlined,
  ShareAltOutlined,
} from '@ant-design/icons';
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

type ModalTab = 'official' | 'donate';

export function ShareLinksModal({ open, onClose }: ShareLinksModalProps) {
  const { message } = AntdApp.useApp();
  const [activeTab, setActiveTab] = useState<ModalTab>('official');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, url: string, label: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      message.success(`Đã sao chép link ${label}`);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1800);
    } catch {
      message.info(url);
    }
  };

  const donateHomeUrl = buildChannelShareUrl('all');

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      centered
      width={580}
      title={
        <div style={{ paddingRight: 28, display: 'flex', alignItems: 'center', gap: 8 }}>
          <ShareAltOutlined style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
          <span>Link chính thức của {BRAND_PROFILE.brandName}</span>
        </div>
      }
    >
      <div style={{ margin: '8px 0 16px' }}>
        <Segmented
          block
          value={activeTab}
          onChange={(val) => setActiveTab(val as ModalTab)}
          options={[
            {
              value: 'official',
              label: (
                <Space size={5} style={{ fontWeight: 700, fontSize: 13 }}>
                  <LinkOutlined />
                  <span>Kênh chính thức</span>
                </Space>
              ),
            },
            {
              value: 'donate',
              label: (
                <Space size={5} style={{ fontWeight: 700, fontSize: 13 }}>
                  <QrcodeOutlined />
                  <span>Link donate</span>
                </Space>
              ),
            },
          ]}
        />
      </div>

      {activeTab === 'official' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {CHANNELS.map((ch) => {
            const meta = PLATFORM_META[ch.platform];
            return (
              <div key={ch.id} className="share-link-row">
                <div style={{ minWidth: 0, flex: 1 }}>
                  <Space size={6} wrap>
                    <PlatformIcon platform={ch.platform} size={15} style={{ color: meta.color }} />
                    <strong style={{ fontSize: 14 }}>{ch.name}</strong>
                    <Tag style={{ margin: 0, borderRadius: 999, fontSize: 11 }}>{meta.label}</Tag>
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
                    {ch.url}
                  </div>
                </div>
                <div className="share-link-actions">
                  <Space size={6}>
                    <Tooltip title={`Mở ${ch.name}`}>
                      <Button
                        size="small"
                        shape="circle"
                        icon={<ExportOutlined />}
                        href={ch.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    </Tooltip>
                    <Button
                      size="small"
                      shape="round"
                      icon={copiedId === `official-${ch.id}` ? <CheckOutlined /> : <CopyOutlined />}
                      onClick={() => handleCopy(`official-${ch.id}`, ch.url, ch.name)}
                    >
                      {copiedId === `official-${ch.id}` ? 'Đã chép' : 'Copy'}
                    </Button>
                  </Space>
                </div>
              </div>
            );
          })}

          <div className="share-link-row">
            <div style={{ minWidth: 0, flex: 1 }}>
              <Space size={6} wrap>
                <BuyMeACoffeeIcon size={16} style={{ color: '#d97706' }} />
                <strong style={{ fontSize: 14 }}>Buy Me a Coffee</strong>
                <Tag color="gold" style={{ margin: 0, borderRadius: 999, fontSize: 11 }}>
                  @{BUY_ME_A_COFFEE.handle}
                </Tag>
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
            <div className="share-link-actions">
              <Space size={6}>
                <Tooltip title="Mở Buy Me a Coffee">
                  <Button
                    size="small"
                    shape="circle"
                    icon={<ExportOutlined />}
                    href={BUY_ME_A_COFFEE.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                </Tooltip>
                <Button
                  size="small"
                  shape="round"
                  icon={copiedId === 'official-bmc' ? <CheckOutlined /> : <CopyOutlined />}
                  onClick={() => handleCopy('official-bmc', BUY_ME_A_COFFEE.url, 'Buy Me a Coffee')}
                >
                  {copiedId === 'official-bmc' ? 'Đã chép' : 'Copy'}
                </Button>
              </Space>
            </div>
          </div>

          <div className="share-link-row is-highlight">
            <div style={{ minWidth: 0, flex: 1 }}>
              <Space size={6} wrap>
                <GlobalOutlined style={{ color: 'var(--accent-primary)' }} />
                <strong style={{ fontSize: 14 }}>Trang Donate chính thức</strong>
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
                {donateHomeUrl}
              </div>
            </div>
            <div className="share-link-actions">
              <Button
                type="primary"
                size="small"
                shape="round"
                icon={copiedId === 'official-donate' ? <CheckOutlined /> : <CopyOutlined />}
                onClick={() => handleCopy('official-donate', donateHomeUrl, 'trang Donate')}
              >
                {copiedId === 'official-donate' ? 'Đã chép' : 'Copy'}
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <p
            style={{
              margin: '0 0 6px',
              fontSize: 13,
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
            }}
          >
            Đường dẫn rút gọn tự động chọn đúng kênh khi mở trang donate:
          </p>

          <div className="share-link-row is-highlight">
            <div style={{ minWidth: 0, flex: 1 }}>
              <Space size={6} wrap>
                <GlobalOutlined style={{ color: 'var(--accent-primary)' }} />
                <strong style={{ fontSize: 14 }}>
                  Trang chủ Donate ({BRAND_PROFILE.ecosystemName})
                </strong>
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
                {donateHomeUrl}
              </div>
            </div>
            <div className="share-link-actions">
              <Button
                type="primary"
                size="small"
                shape="round"
                icon={copiedId === 'donate-all' ? <CheckOutlined /> : <CopyOutlined />}
                onClick={() => handleCopy('donate-all', donateHomeUrl, 'trang chủ Donate')}
              >
                {copiedId === 'donate-all' ? 'Đã chép' : 'Copy'}
              </Button>
            </div>
          </div>

          {CHANNELS.map((ch) => {
            const url = buildChannelShareUrl(ch.id);
            const meta = PLATFORM_META[ch.platform];
            return (
              <div key={ch.id} className="share-link-row">
                <div style={{ minWidth: 0, flex: 1 }}>
                  <Space size={6} wrap>
                    <PlatformIcon platform={ch.platform} size={15} style={{ color: meta.color }} />
                    <strong style={{ fontSize: 14 }}>{ch.name}</strong>
                    <Tag style={{ margin: 0, borderRadius: 999, fontSize: 11 }}>
                      {ch.transferCode}
                    </Tag>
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
                <div className="share-link-actions">
                  <Button
                    size="small"
                    shape="round"
                    icon={copiedId === `donate-${ch.id}` ? <CheckOutlined /> : <CopyOutlined />}
                    onClick={() => handleCopy(`donate-${ch.id}`, url, `link donate ${ch.name}`)}
                  >
                    {copiedId === `donate-${ch.id}` ? 'Đã chép' : 'Copy'}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Modal>
  );
}
