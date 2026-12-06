export interface ChordData {
  id: string;
  symbol: string;
  name: string;
  category: 'open-minor' | 'open-major' | 'seventh' | 'barre-bridge' | 'barre';
  categoryLabel: string;
  level: 1 | 2 | 3;
  /**
   * 6 strings from low E (string 6) to high e (string 1).
   * -1 = muted (X), 0 = open (O), >0 = fret number.
   */
  frets: [number, number, number, number, number, number];
  /**
   * Finger numbers for each string: 0 = none/open, 1 = index, 2 = middle, 3 = ring, 4 = pinky
   */
  fingers: [number, number, number, number, number, number];
  /** Optional barre info */
  barre?: {
    fret: number;
    fromString: number; // 1 (high e) to 6 (low E)
    toString: number;
  };
  baseFret?: number;
  bassString: number; // 6, 5, or 4
  tip: string;
  introducedIn: string; // lesson slug
}

/**
 * Standard tuning open-string frequencies (Hz) from String 6 (E2) to String 1 (E4).
 */
export const OPEN_STRING_FREQS = [82.41, 110.0, 146.83, 196.0, 246.94, 329.63] as const;

export function getChordFrequencies(frets: readonly number[]): number[] {
  const freqs: number[] = [];
  for (let i = 0; i < 6; i++) {
    const f = frets[i];
    if (f >= 0) {
      freqs.push(Number((OPEN_STRING_FREQS[i] * Math.pow(2, f / 12)).toFixed(2)));
    }
  }
  return freqs;
}

export const CHORDS: ChordData[] = [
  {
    id: 'em',
    symbol: 'Em',
    name: 'Mi Thứ (E Minor)',
    category: 'open-minor',
    categoryLabel: 'Hợp âm thứ mở',
    level: 1,
    frets: [0, 2, 2, 0, 0, 0],
    fingers: [0, 2, 3, 0, 0, 0],
    bassString: 6,
    tip: 'Hợp âm dễ nhất để bắt đầu! Dùng ngón 2 (giữa) và ngón 3 (áp út) để sau này trượt xuống E hoặc Am cực nhanh.',
    introducedIn: 'bai-02-ba-hop-am-dau-tien',
  },
  {
    id: 'am',
    symbol: 'Am',
    name: 'La Thứ (A Minor)',
    category: 'open-minor',
    categoryLabel: 'Hợp âm thứ mở',
    level: 1,
    frets: [-1, 0, 2, 2, 1, 0],
    fingers: [0, 0, 2, 3, 1, 0],
    bassString: 5,
    tip: 'Cong tròn các đốt ngón tay để dây 1 (Mi cao) không bị thịt ngón trỏ chạm vào làm tịt tiếng. Tránh quạt dây 6.',
    introducedIn: 'bai-02-ba-hop-am-dau-tien',
  },
  {
    id: 'e',
    symbol: 'E',
    name: 'Mi Trưởng (E Major)',
    category: 'open-major',
    categoryLabel: 'Hợp âm trưởng mở',
    level: 1,
    frets: [0, 2, 2, 1, 0, 0],
    fingers: [0, 2, 3, 1, 0, 0],
    bassString: 6,
    tip: 'Thế tay giống hệt Am nhưng dịch lên trên 1 dây! Hãy luyện chuyển qua lại giữa Am và E theo cụm cả 3 ngón cùng lúc.',
    introducedIn: 'bai-02-ba-hop-am-dau-tien',
  },
  {
    id: 'a',
    symbol: 'A',
    name: 'La Trưởng (A Major)',
    category: 'open-major',
    categoryLabel: 'Hợp âm trưởng mở',
    level: 1,
    frets: [-1, 0, 2, 2, 2, 0],
    fingers: [0, 0, 2, 1, 3, 0],
    bassString: 5,
    tip: 'Mẹo JustinGuitar: dùng ngón 1 bấm dây 3 (ngăn 2), ngón 2 bấm dây 4, ngón 3 bấm dây 2 giúp gom gọn ngón và tạo ngón trụ khi chuyển sang D hoặc E.',
    introducedIn: 'bai-03-nhip-dieu-va-bai-hat-dau-tien',
  },
  {
    id: 'd',
    symbol: 'D',
    name: 'Rê Trưởng (D Major)',
    category: 'open-major',
    categoryLabel: 'Hợp âm trưởng mở',
    level: 1,
    frets: [-1, -1, 0, 2, 3, 2],
    fingers: [0, 0, 0, 1, 3, 2],
    bassString: 4,
    tip: 'Chỉ quạt từ dây 4 trở xuống. Ngón 3 (áp út) trên dây 2 ngăn 3 đóng vai trò ngón trụ cực tốt khi chuyển sang G.',
    introducedIn: 'bai-03-nhip-dieu-va-bai-hat-dau-tien',
  },
  {
    id: 'g',
    symbol: 'G',
    name: 'Sol Trưởng (G Major)',
    category: 'open-major',
    categoryLabel: 'Hợp âm trưởng mở',
    level: 1,
    frets: [3, 2, 0, 0, 0, 3],
    fingers: [2, 1, 0, 0, 0, 3],
    bassString: 6,
    tip: 'Có thể bấm kiểu 3 ngón (2-1-3) hoặc kiểu Folk 4 ngón (2-1-3-4 thêm ngón 3 ở dây 2 ngăn 3) để chuyển sang D, Cadd9, Em7 cực mượt.',
    introducedIn: 'bai-04-bo-tu-hop-am-bat-bai',
  },
  {
    id: 'c',
    symbol: 'C',
    name: 'Đô Trưởng (C Major)',
    category: 'open-major',
    categoryLabel: 'Hợp âm trưởng mở',
    level: 1,
    frets: [-1, 3, 2, 0, 1, 0],
    fingers: [0, 3, 2, 0, 1, 0],
    bassString: 5,
    tip: 'Từ Am sang C chỉ cần nhấc mỗi ngón áp út (ngón 3) đưa lên dây 5 ngăn 3! Giữ nguyên ngón 1 và ngón 2 làm trụ.',
    introducedIn: 'bai-04-bo-tu-hop-am-bat-bai',
  },
  {
    id: 'dm',
    symbol: 'Dm',
    name: 'Rê Thứ (D Minor)',
    category: 'open-minor',
    categoryLabel: 'Hợp âm thứ mở',
    level: 1,
    frets: [-1, -1, 0, 2, 3, 1],
    fingers: [0, 0, 0, 2, 3, 1],
    bassString: 4,
    tip: 'Hợp âm mang màu sắc sâu lắng, rất hay gặp trong nhạc Việt tông Am. Chú ý ngón 3 không chạm vào dây 1.',
    introducedIn: 'bai-06-dm-capo-va-nhip-6-8',
  },
  {
    id: 'fmaj7',
    symbol: 'Fmaj7',
    name: 'Fa Trưởng 7 (Bước đệm F)',
    category: 'barre-bridge',
    categoryLabel: 'Bước đệm hợp âm chặn',
    level: 2,
    frets: [-1, -1, 3, 2, 1, 0],
    fingers: [0, 0, 3, 2, 1, 0],
    bassString: 4,
    tip: 'Thế tay bậc thang giống C nhưng dịch xuống 1 dây. Rất êm tai và là bước đệm số 1 trước khi bấm F chặn.',
    introducedIn: 'bai-08-chinh-phuc-hop-am-f',
  },
  {
    id: 'f-mini',
    symbol: 'F (Mini)',
    name: 'Fa Trưởng Rút Gọn',
    category: 'barre-bridge',
    categoryLabel: 'Bước đệm hợp âm chặn',
    level: 2,
    frets: [-1, -1, 3, 2, 1, 1],
    fingers: [0, 0, 3, 2, 1, 1],
    barre: { fret: 1, fromString: 1, toString: 2 },
    bassString: 4,
    tip: 'Ngón 1 nằm hơi nghiêng ra mép ngoài (phía ngón cái) để chặn gọn 2 dây 1 & 2 ở ngăn 1. Quạt từ dây 4 trở xuống.',
    introducedIn: 'bai-08-chinh-phuc-hop-am-f',
  },
  {
    id: 'f',
    symbol: 'F',
    name: 'Fa Trưởng Chặn (F Barre)',
    category: 'barre',
    categoryLabel: 'Hợp âm chặn (Barre)',
    level: 3,
    frets: [1, 3, 3, 2, 1, 1],
    fingers: [1, 3, 4, 2, 1, 1],
    barre: { fret: 1, fromString: 1, toString: 6 },
    bassString: 6,
    tip: 'Đặt ngón trỏ sát thanh phím sắt ngăn 1, xoay nhẹ cạnh xương ngón trỏ áp vào dây. Dùng lực kéo nhẹ cánh tay thay vì bóp cứng ngón cái.',
    introducedIn: 'bai-08-chinh-phuc-hop-am-f',
  },
  {
    id: 'bm',
    symbol: 'Bm',
    name: 'Si Thứ Chặn (B Minor)',
    category: 'barre',
    categoryLabel: 'Hợp âm chặn (Barre)',
    level: 3,
    frets: [-1, 2, 4, 4, 3, 2],
    fingers: [0, 1, 3, 4, 2, 1],
    barre: { fret: 2, fromString: 1, toString: 5 },
    bassString: 5,
    tip: 'Thế tay Am dịch lên 2 ngăn và dùng ngón trỏ chặn 5 dây ở ngăn 2. Rất phổ biến trong các bài nhạc Việt tông D trưởng hoặc G trưởng.',
    introducedIn: 'bai-12-nhac-ly-thuc-chien-va-dem-hat',
  },
  {
    id: 'a7',
    symbol: 'A7',
    name: 'La 7 (A Dominant 7)',
    category: 'seventh',
    categoryLabel: 'Hợp âm 7 (Màu sắc)',
    level: 2,
    frets: [-1, 0, 2, 0, 2, 0],
    fingers: [0, 0, 2, 0, 3, 0],
    bassString: 5,
    tip: 'Chỉ cần 2 ngón tay! Tạo cảm giác dẫn dắt rất mượt khi chuẩn bị quay về hợp âm D hoặc Dm.',
    introducedIn: 'bai-10-power-chords-va-legato',
  },
  {
    id: 'e7',
    symbol: 'E7',
    name: 'Mi 7 (E Dominant 7)',
    category: 'seventh',
    categoryLabel: 'Hợp âm 7 (Màu sắc)',
    level: 2,
    frets: [0, 2, 0, 1, 0, 0],
    fingers: [0, 2, 0, 1, 0, 0],
    bassString: 6,
    tip: 'Nhấc ngón 3 khỏi hợp âm E trưởng là ra E7. "Vũ khí bí mật" của nhạc trữ tình & Bolero/Ballad tông Am.',
    introducedIn: 'bai-06-dm-capo-va-nhip-6-8',
  },
  {
    id: 'd7',
    symbol: 'D7',
    name: 'Rê 7 (D Dominant 7)',
    category: 'seventh',
    categoryLabel: 'Hợp âm 7 (Màu sắc)',
    level: 2,
    frets: [-1, -1, 0, 2, 1, 2],
    fingers: [0, 0, 0, 2, 1, 3],
    bassString: 4,
    tip: 'Hình tam giác ngược so với D trưởng. Dẫn cực đẹp về hợp âm G trưởng.',
    introducedIn: 'bai-12-nhac-ly-thuc-chien-va-dem-hat',
  },
  {
    id: 'g7',
    symbol: 'G7',
    name: 'Sol 7 (G Dominant 7)',
    category: 'seventh',
    categoryLabel: 'Hợp âm 7 (Màu sắc)',
    level: 2,
    frets: [3, 2, 0, 0, 0, 1],
    fingers: [3, 2, 0, 0, 0, 1],
    bassString: 6,
    tip: 'Hợp âm át bậc V7 của tông Đô trưởng, tạo sức hút mạnh mẽ quay về hợp âm C.',
    introducedIn: 'bai-12-nhac-ly-thuc-chien-va-dem-hat',
  },
];

export const CHORD_MAP: Record<string, ChordData> = Object.fromEntries(
  CHORDS.map((c) => [c.id, c])
);
