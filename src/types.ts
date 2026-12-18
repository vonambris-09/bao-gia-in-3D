export interface Material {
  id: string;
  name: string;
  brand: string;
  pricePerKg: number;
  color: string;
  colorHex: string;
  category?: string;
  inStock?: boolean;
  imageUrl?: string;
  ownerId: string;
  createdAt?: any;
  updatedAt?: any;
  /**
   * Do app Kho nhựa (máy tính ở tiệm) tự ghi lên: tổng số gram còn của các cuộn đang gắn với vật liệu này,
   * số cuộn còn nhựa, và lúc số đó đổi lần cuối. Không có = vật liệu chưa gắn cuộn nào trong kho.
   * Kho cũng tự bật / tắt inStock theo số này (tắt được trong app Kho nhựa).
   */
  khoGram?: number;
  khoSoCuon?: number;
  khoCapNhat?: any;
}

import type { MayIn } from './lib/may-in';

export interface SystemSettings {
  machinePowerW: number;       // = công suất máy đang chọn (giữ cho luật Firestore)
  electricityPriceKwh: number;
  depreciationPerHour: number; // = khấu hao máy đang chọn
  /** Hệ số nhân từ giá vốn ra giá bán. Trước đây bị hard-code 2.25 trong code. */
  markupMultiplier?: number;
  serviceNotes?: string;
  heSoGia?: number;            // tên cũ của markupMultiplier ở bản offline 1.0.11, chỉ đọc để chuyển
  mayIn?: MayIn[];             // máy in của tiệm — chỉ lưu trong trình duyệt
  mayChon?: string;            // id máy đang chọn
}

/** Dùng khi settings chưa tải xong hoặc thiếu field (dữ liệu cũ). */
export const DEFAULT_MARKUP = 2.25;

export interface QuoteParams {
  materialId: string;
  days?: number;               // slicer ghi thời gian in kiểu "1d 3h 20m"; hồ sơ cũ không có
  hours: number;
  minutes: number;
  weightG: number;
  infillPercent: number;
  layerHeightMm: number;
  extraFee: number;
  note: string;
}

export interface CalculationResult {
  materialCost: number;
  electricityCost: number;
  depreciationCost: number;
  internalTotal: number;
  customerTotal: number;
}
