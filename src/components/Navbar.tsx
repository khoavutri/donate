import { Button, Space, Tooltip } from 'antd';
import {
  MoonOutlined,
  ShareAltOutlined,
  SunOutlined,
} from '@ant-design/icons';
import { BRAND_PROFILE } from '../config/ecosystem';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenShareModal: () => void;
}

export function Navbar({ isDark, onToggleTheme, onOpenShareModal }: NavbarProps) {
  return (
    <header className="site-navbar">
      <div className="page-container navbar-inner">
        <a href="#donate" className="brand-lockup">
          <div className="brand-avatar" aria-hidden="true">
            KD
          </div>
          <div style={{ lineHeight: 1.2, minWidth: 0 }}>
            <div style={{ fontWeight: 800, fontSize: 15, letterSpacing: '-0.02em' }}>
              {BRAND_PROFILE.brandName}
            </div>
            <div className="brand-subtitle">
              {BRAND_PROFILE.ecosystemName}
              <span className="hide-xs"> • Support Hub</span>
            </div>
          </div>
        </a>

        <nav className="nav-links" aria-label="Điều hướng chính">
          <a href="#donate" className="nav-link">
            Ủng hộ
          </a>
          <a href="#channels" className="nav-link">
            Hệ sinh thái kênh
          </a>
          <a href="#impact" className="nav-link">
            Minh bạch & Hỏi đáp
          </a>
        </nav>

        <Space size={8}>
          <Tooltip title="Xem và sao chép toàn bộ link chính thức của Khoa Dev">
            <Button
              icon={<ShareAltOutlined />}
              onClick={onOpenShareModal}
              shape="round"
              size="middle"
            >
              Link kênh
            </Button>
          </Tooltip>

          <Tooltip title={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}>
            <Button
              icon={isDark ? <SunOutlined /> : <MoonOutlined />}
              onClick={onToggleTheme}
              shape="circle"
              size="middle"
              aria-label="Đổi chế độ sáng tối"
            />
          </Tooltip>
        </Space>
      </div>
    </header>
  );
}
