import { Space } from 'antd';
import {
  BRAND_PROFILE,
  BUY_ME_A_COFFEE,
  CHANNELS,
  PLATFORM_META,
  SHARED_BANK_ACCOUNT,
} from '../config/ecosystem';
import { BuyMeACoffeeIcon, PlatformIcon } from './BrandIcons';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="page-container">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div style={{ fontWeight: 800, fontSize: 15, color: 'var(--text-primary)' }}>
              {BRAND_PROFILE.ecosystemName} • Official Support Hub
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
              {SHARED_BANK_ACCOUNT.bankShortName} •{' '}
              <span className="mono-text">{SHARED_BANK_ACCOUNT.accountNumberFormatted}</span> •{' '}
              {SHARED_BANK_ACCOUNT.accountHolder}
            </div>
          </div>

          <Space size={16} wrap>
            {CHANNELS.map((ch) => (
              <a
                key={ch.id}
                href={ch.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  fontSize: 13.5,
                  fontWeight: 600,
                }}
              >
                <PlatformIcon
                  platform={ch.platform}
                  size={15}
                  style={{ color: PLATFORM_META[ch.platform].color }}
                />
                <span>{ch.handle}</span>
              </a>
            ))}
            <a
              href={BUY_ME_A_COFFEE.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                color: 'var(--text-secondary)',
                textDecoration: 'none',
                fontSize: 13.5,
                fontWeight: 600,
              }}
            >
              <BuyMeACoffeeIcon size={16} style={{ color: '#d97706' }} />
              <span>@{BUY_ME_A_COFFEE.handle}</span>
            </a>
          </Space>
        </div>

        <div
          style={{
            marginTop: 18,
            paddingTop: 16,
            borderTop: '1px solid var(--border-subtle)',
            fontSize: 12.5,
            color: 'var(--text-muted)',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <span>
            © {year} {BRAND_PROFILE.brandName}. Trang ủng hộ chính thức tại donate.khoadev.vn.
          </span>
          <span>Cảm ơn bạn đã luôn đồng hành cùng Khoa Dev!</span>
        </div>
      </div>
    </footer>
  );
}
