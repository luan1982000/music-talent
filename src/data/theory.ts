export interface NoteInfo {
  letter: string;
  solfege: string;
  freq: number; // C4 octave reference
}

export interface NoteDuration {
  id: string;
  name: string;
  english: string;
  beats: string;
  subdivisionsPerBar: number; // in 4/4
  countExample: string;
  guitarUse: string;
  restName: string;
}

export interface TimeSignatureInfo {
  sig: string;
  name: string;
  beats: number;
  feel: string;
  pattern: ('strong' | 'medium' | 'weak')[];
  countText: string;
  examples: string;
  tempoBpm: number;
}

export interface KeyFamily {
  majorKey: string;
  relativeMinor: string;
  chords: [string, string, string, string, string, string]; // I ii iii IV V vi
  note: string;
}

export const NATURAL_NOTES: NoteInfo[] = [
  { letter: 'C', solfege: 'Đô', freq: 261.63 },
  { letter: 'D', solfege: 'Rê', freq: 293.66 },
  { letter: 'E', solfege: 'Mi', freq: 329.63 },
  { letter: 'F', solfege: 'Fa', freq: 349.23 },
  { letter: 'G', solfege: 'Sol', freq: 392.0 },
  { letter: 'A', solfege: 'La', freq: 440.0 },
  { letter: 'B', solfege: 'Si', freq: 493.88 },
];

export const CHROMATIC_NOTES = [
  'C',
  'C#',
  'D',
  'D#',
  'E',
  'F',
  'F#',
  'G',
  'G#',
  'A',
  'A#',
  'B',
] as const;

export const NOTE_DURATIONS: NoteDuration[] = [
  {
    id: 'whole',
    name: 'Nốt Tròn',
    english: 'Whole Note',
    beats: '4 phách',
    subdivisionsPerBar: 1,
    countExample: '1 — 2 — 3 — 4 (ngân hết cả ô nhịp 4/4)',
    guitarUse: 'Quạt 1 cái ở phách 1 và để dây vang dài hết ô nhịp (đoạn mở đầu êm ái hoặc tập chuyển hợp âm).',
    restName: 'Lặng tròn (nghỉ 4 phách)',
  },
  {
    id: 'half',
    name: 'Nốt Trắng',
    english: 'Half Note',
    beats: '2 phách',
    subdivisionsPerBar: 2,
    countExample: '1 — 2 | 3 — 4',
    guitarUse: 'Rất hay gặp khi 1 ô nhịp có 2 hợp âm chia đôi (mỗi hợp âm đánh 2 phách).',
    restName: 'Lặng trắng (nghỉ 2 phách)',
  },
  {
    id: 'quarter',
    name: 'Nốt Đen',
    english: 'Quarter Note',
    beats: '1 phách',
    subdivisionsPerBar: 4,
    countExample: '1  2  3  4',
    guitarUse: 'Mỗi tiếng "tách" của Metronome trong nhịp 4/4 tương ứng chính xác 1 nốt đen (4 quạt xuống đều).',
    restName: 'Lặng đen (nghỉ 1 phách)',
  },
  {
    id: 'eighth',
    name: 'Nốt Móc Đơn',
    english: 'Eighth Note',
    beats: '1/2 phách',
    subdivisionsPerBar: 8,
    countExample: '1 & 2 & 3 & 4 &',
    guitarUse: 'Nền tảng của hầu hết điệu quạt Guitar hiện đại! Các số 1-2-3-4 quạt Xuống, chữ "&" quạt Lên.',
    restName: 'Lặng móc đơn (nghỉ 1/2 phách)',
  },
  {
    id: 'sixteenth',
    name: 'Nốt Móc Kép',
    english: 'Sixteenth Note',
    beats: '1/4 phách',
    subdivisionsPerBar: 16,
    countExample: '1 e & a  2 e & a  3 e & a  4 e & a',
    guitarUse: 'Dùng cho quạt nhanh kiểu Funk/Pop, rải dây dày và chạy câu solo tốc độ cao.',
    restName: 'Lặng móc kép (nghỉ 1/4 phách)',
  },
];

export const TIME_SIGNATURES: TimeSignatureInfo[] = [
  {
    sig: '4/4',
    name: 'Nhịp 4/4 (Phổ biến nhất)',
    beats: 4,
    feel: 'Mỗi ô nhịp gồm 4 phách, mỗi phách bằng 1 nốt đen. Cảm giác vững vàng, cân đối.',
    pattern: ['strong', 'weak', 'medium', 'weak'],
    countText: 'MỘT (mạnh) – hai (nhẹ) – BA (mạnh vừa) – bốn (nhẹ)',
    examples: 'Đi Về Nhà, Hơn Cả Yêu, Stand By Me, Let It Be (~80% nhạc Pop/Rock/Ballad)',
    tempoBpm: 92,
  },
  {
    sig: '3/4',
    name: 'Nhịp 3/4 (Điệu Waltz / Van)',
    beats: 3,
    feel: 'Mỗi ô nhịp gồm 3 phách, tạo cảm giác xoay tròn, bồng bềnh như khiêu vũ.',
    pattern: ['strong', 'weak', 'weak'],
    countText: 'MỘT (mạnh) – hai (nhẹ) – ba (nhẹ)',
    examples: 'Happy Birthday, Nhật Ký Của Mẹ, Chúc Mừng Sinh Nhật, nhạc trữ tình nhẹ nhàng',
    tempoBpm: 100,
  },
  {
    sig: '6/8',
    name: 'Nhịp 6/8 (Slow Rock / Ballad)',
    beats: 6,
    feel: 'Mỗi ô nhịp gồm 6 phách móc đơn chia thành 2 cụm 3, tạo cảm giác đung đưa sâu lắng.',
    pattern: ['strong', 'weak', 'weak', 'medium', 'weak', 'weak'],
    countText: 'MỘT (mạnh) – hai – ba – BỐN (mạnh vừa) – năm – sáu',
    examples: 'Perfect (Ed Sheeran), Có Chàng Trai Viết Lên Cây, Nothing Else Matters',
    tempoBpm: 120,
  },
  {
    sig: '2/4',
    name: 'Nhịp 2/4 (Hành khúc / Trẻ trung)',
    beats: 2,
    feel: 'Mỗi ô nhịp gồm 2 phách nhanh gọn, dứt khoát và rộn ràng.',
    pattern: ['strong', 'weak'],
    countText: 'MỘT (mạnh) – hai (nhẹ)',
    examples: 'Nhạc thiếu nhi, hành khúc, nhiều bài nhạc Việt sôi động & Bolero biến thể',
    tempoBpm: 104,
  },
];

export const KEY_FAMILIES: KeyFamily[] = [
  {
    majorKey: 'C Trưởng',
    relativeMinor: 'Am (La thứ)',
    chords: ['C', 'Dm', 'Em', 'F', 'G', 'Am'],
    note: 'Tông dễ học nhất, không có dấu thăng/giáng. Dùng cực nhiều trong V-Pop & Ballad.',
  },
  {
    majorKey: 'G Trưởng',
    relativeMinor: 'Em (Mi thứ)',
    chords: ['G', 'Am', 'Bm', 'C', 'D', 'Em'],
    note: 'Âm thanh sáng và vang trên đàn Acoustic, chỉ có 1 hợp âm chặn (Bm).',
  },
  {
    majorKey: 'D Trưởng',
    relativeMinor: 'Bm (Si thứ)',
    chords: ['D', 'Em', 'F#m', 'G', 'A', 'Bm'],
    note: 'Rất hợp với nhạc Acoustic Country, Folk và các ca khúc giọng nam trung.',
  },
  {
    majorKey: 'A Trưởng',
    relativeMinor: 'F#m (Fa# thứ)',
    chords: ['A', 'Bm', 'C#m', 'D', 'E', 'F#m'],
    note: 'Mẹo: có thể kẹp Capo ngăn 2 và đánh theo bộ tông G Trưởng cho nhẹ tay!',
  },
];

export const CAPO_TRANSPOSITION = [
  { openShape: 'C / Am', capo1: 'C# / A#m', capo2: 'D / Bm', capo3: 'Eb / Cm', capo4: 'E / C#m', capo5: 'F / Dm' },
  { openShape: 'G / Em', capo1: 'Ab / Fm', capo2: 'A / F#m', capo3: 'Bb / Gm', capo4: 'B / G#m', capo5: 'C / Am' },
  { openShape: 'D / Bm', capo1: 'Eb / Cm', capo2: 'E / C#m', capo3: 'F / Dm', capo4: 'F# / D#m', capo5: 'G / Em' },
];
