import { useEffect, useMemo, useState } from 'react';
import { App as AntdApp, ConfigProvider, theme } from 'antd';
import viVN from 'antd/locale/vi_VN';
import { BRAND_PROFILE, CHANNELS } from './config/ecosystem';
import { Navbar } from './components/Navbar';
import {
  DonationWorkstation,
  type PaymentTab,
} from './components/DonationWorkstation';
import { EcosystemSection } from './components/EcosystemSection';
import { ImpactAndFaqSection } from './components/ImpactAndFaqSection';
import { Footer } from './components/Footer';
import { ThankYouModal, type DonationSummary } from './components/ThankYouModal';
import { ShareLinksModal } from './components/ShareLinksModal';

function getInitialChannelFromUrl(): string {
  if (typeof window === 'undefined') return BRAND_PROFILE.defaultChannelId;
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('c') || params.get('channel');
  if (!raw) return BRAND_PROFILE.defaultChannelId;
  if (raw === 'all') return 'all';
  const matched = CHANNELS.find((ch) => ch.id.toLowerCase() === raw.toLowerCase());
  return matched ? matched.id : BRAND_PROFILE.defaultChannelId;
}

function getInitialAmountFromUrl(): number | null {
  if (typeof window === 'undefined') return 50000;
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('amount');
  if (!raw) return 50000;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 1000 ? Math.round(parsed) : 50000;
}

function getInitialTabFromUrl(): PaymentTab {
  if (typeof window === 'undefined') return 'vietqr';
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('tab');
  return raw === 'coffee' ? 'coffee' : 'vietqr';
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('khoadev-donate-theme');
    return saved === 'dark';
  });

  const [selectedChannelId, setSelectedChannelId] = useState<string>(getInitialChannelFromUrl);
  const [paymentTab, setPaymentTab] = useState<PaymentTab>(getInitialTabFromUrl);
  const [amount, setAmount] = useState<number | null>(getInitialAmountFromUrl);
  const [donorName, setDonorName] = useState('');
  const [donorMessage, setDonorMessage] = useState('');

  const [thankYouSummary, setThankYouSummary] = useState<DonationSummary | null>(null);
  const [shareModalOpen, setShareModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    window.localStorage.setItem('khoadev-donate-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // Sync URL query param (?c=...) seamlessly without page reload so creators/fans can share exact channel links
  const handleSelectChannel = (channelId: string) => {
    setSelectedChannelId(channelId);
    const url = new URL(window.location.href);
    if (channelId === 'all') {
      url.searchParams.delete('c');
      url.searchParams.delete('channel');
    } else {
      url.searchParams.set('c', channelId);
      url.searchParams.delete('channel');
    }
    window.history.replaceState({}, '', url.toString());
  };

  const handleChooseChannelFromEcosystem = (channelId: string) => {
    handleSelectChannel(channelId);
    const el = document.getElementById('donate');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const antdTheme = useMemo(
    () => ({
      algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
      token: {
        colorPrimary: isDark ? '#F59E0B' : '#D97706',
        colorInfo: isDark ? '#F59E0B' : '#D97706',
        colorBgBase: isDark ? '#11100E' : '#FAF7F2',
        colorBgContainer: isDark ? '#1B1917' : '#FFFFFF',
        colorBorder: isDark ? 'rgba(255, 250, 240, 0.14)' : 'rgba(28, 25, 23, 0.12)',
        fontFamily:
          "'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        borderRadius: 12,
        borderRadiusLG: 16,
      },
      components: {
        Segmented: {
          trackBg: isDark ? '#24211D' : '#F3ECE1',
          itemSelectedBg: isDark ? '#1B1917' : '#FFFFFF',
          borderRadius: 14,
          borderRadiusSM: 10,
        },
        Modal: {
          borderRadiusLG: 22,
        },
        Button: {
          fontWeight: 600,
        },
      },
    }),
    [isDark]
  );

  return (
    <ConfigProvider locale={viVN} theme={antdTheme}>
      <AntdApp>
        <div className="app-shell">
          <Navbar
            isDark={isDark}
            onToggleTheme={() => setIsDark((prev) => !prev)}
            onOpenShareModal={() => setShareModalOpen(true)}
          />

          <main>
            <DonationWorkstation
              selectedChannelId={selectedChannelId}
              onSelectChannel={handleSelectChannel}
              paymentTab={paymentTab}
              onChangePaymentTab={setPaymentTab}
              amount={amount}
              onChangeAmount={setAmount}
              donorName={donorName}
              onChangeDonorName={setDonorName}
              donorMessage={donorMessage}
              onChangeDonorMessage={setDonorMessage}
              onConfirmDonated={(summary) => setThankYouSummary(summary)}
            />

            <EcosystemSection
              selectedChannelId={selectedChannelId}
              onChooseChannelToDonate={handleChooseChannelFromEcosystem}
              onOpenShareModal={() => setShareModalOpen(true)}
            />

            <ImpactAndFaqSection />
          </main>

          <Footer />

          <ThankYouModal
            open={Boolean(thankYouSummary)}
            summary={thankYouSummary}
            onClose={() => setThankYouSummary(null)}
          />

          <ShareLinksModal
            open={shareModalOpen}
            onClose={() => setShareModalOpen(false)}
          />
        </div>
      </AntdApp>
    </ConfigProvider>
  );
}
