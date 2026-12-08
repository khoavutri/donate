import type { BankAccountConfig } from '../config/ecosystem';

/**
 * Chuyển tiếng Việt có dấu sang không dấu chuẩn hóa cho nội dung chuyển khoản ngân hàng.
 */
export function removeVietnameseTones(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/[^a-zA-Z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Tạo nội dung chuyển khoản chuẩn hóa không dấu:
 * - Nếu người ủng hộ nhập lời chúc: chỉ dùng lời chúc (kèm tên nếu có), ẩn tiền tố mặc định UNG HO ...
 * - Nếu để trống lời chúc: dùng mặc định UNG HO <mã kênh> (kèm tên nếu có).
 */
export function buildTransferMemo(
  channelTransferCode: string,
  donorName: string,
  donorMessage: string
): string {
  const cleanName = removeVietnameseTones(donorName).toUpperCase().slice(0, 20).trim();
  const cleanMessage = removeVietnameseTones(donorMessage).slice(0, 60).trim();

  if (cleanMessage) {
    return (cleanName ? `${cleanName} - ${cleanMessage}` : cleanMessage).slice(0, 65).trim();
  }

  const defaultPrefix = `UNG HO ${removeVietnameseTones(channelTransferCode).toUpperCase()}`;
  return (cleanName ? `${defaultPrefix} - ${cleanName}` : defaultPrefix).slice(0, 65).trim();
}

export type VietQrTemplate = 'qr_only' | 'compact2' | 'compact' | 'print';

export interface VietQrParams {
  bank: BankAccountConfig;
  amount?: number | null;
  memo?: string;
  template?: VietQrTemplate;
}

/**
 * Sinh đường dẫn VietQR Quick Link hợp chuẩn NAPAS 247 cho Techcombank (và mọi ngân hàng VN).
 */
export function buildVietQrUrl({
  bank,
  amount,
  memo,
  template = 'qr_only',
}: VietQrParams): string {
  const base = `https://img.vietqr.io/image/${bank.bankCode}-${bank.accountNumber}-${template}.png`;
  const search = new URLSearchParams();

  if (amount && amount > 0) {
    search.set('amount', String(Math.round(amount)));
  }

  if (memo && memo.trim()) {
    search.set('addInfo', memo.trim());
  }

  if (bank.accountHolder) {
    search.set('accountName', bank.accountHolder);
  }

  const qs = search.toString();
  return qs ? `${base}?${qs}` : base;
}

export function formatVnd(amount: number): string {
  return `${new Intl.NumberFormat('vi-VN').format(amount)} ₫`;
}

export function formatNumberInput(value: string | number | undefined): string {
  if (value === undefined || value === null || value === '') return '';
  const digits = String(value).replace(/\D/g, '');
  if (!digits) return '';
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function parseNumberInput(value: string | undefined): number {
  if (!value) return 0;
  const digits = value.replace(/\D/g, '');
  return digits ? Number(digits) : 0;
}

export function buildChannelShareUrl(channelId: string): string {
  if (typeof window === 'undefined') return `/?c=${channelId}`;
  const url = new URL(window.location.href);
  if (channelId === 'all') {
    url.searchParams.delete('c');
    url.searchParams.delete('channel');
  } else {
    url.searchParams.set('c', channelId);
    url.searchParams.delete('channel');
  }
  return url.toString();
}
