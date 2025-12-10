export interface Task {
  id: number;
  metin: string;
  gun: string; // YYYY-MM-DD format
  yapildi: boolean;
  saat: string;
  aciklama: string;
}

// Helper to format date as YYYY-MM-DD for storage consistency
export const formatDateKey = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getTodayKey = (): string => {
  return formatDateKey(new Date());
};