export interface LessonSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeBlock?: {
    label: string;
    content: string;
  };
  callout?: {
    type: 'tip' | 'warning' | 'theory';
    title: string;
    body: string;
  };
}

export interface PracticeDrill {
  id: string;
  title: string;
  duration: string;
  description: string;
}

export interface Lesson {
  slug: string;
  number: string;
  phaseId: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  estimatedWeek: string;
  dailyMinutes: number;
  difficulty: 'Cơ bản' | 'Nền tảng' | 'Trung cấp sớm' | 'Tự do';
  objectives: string[];
  chordIds: string[];
  sections: LessonSection[];
  drills: PracticeDrill[];
  commonMistakes: { mistake: string; fix: string }[];
  passCriteria: string[];
}

export interface Phase {
  id: number;
  code: string;
  title: string;
  weeks: string;
  badge: string;
  summary: string;
  goal: string;
  accent: string;
}

export const PHASES: Phase[] = [
  {
    id: 1,
    code: 'Giai đoạn 01',
    title: 'Khởi Đầu Vững Chắc',
    weeks: 'Tuần 1 – 3',
    badge: 'Tuyệt đối mới bắt đầu',
    summary:
      'Làm quen cây đàn, xây dựng tư thế đúng, luyện chai đầu ngón tay và chơi trọn vẹn những bài hát đầu tiên với 5 hợp âm mở dễ nhất.',
    goal: 'Chuyển mượt Em – Am – E – A – D đạt ≥ 30 lần/phút và đệm đều nhịp 4/4.',
    accent: '#C86D2D',
  },
  {
    id: 2,
    code: 'Giai đoạn 02',
    title: 'Kho Hợp Âm Mở & Quạt Chả Tự Nhiên',
    weeks: 'Tuần 4 – 7',
    badge: 'Đệm hát cơ bản',
    summary:
      'Hoàn thiện đủ 8 hợp âm mở cốt lõi (C, A, G, E, D, Am, Em, Dm), làm chủ điệu quạt "quốc dân", tập cùng Metronome, dùng Capo và nhịp 6/8.',
    goal: 'Tự tin đệm hát hàng chục bài Pop, Ballad, Indie Việt và US-UK đúng nhịp.',
    accent: '#9A5B25',
  },
  {
    id: 3,
    code: 'Giai đoạn 03',
    title: 'Rải Dây Fingerstyle & Chinh Phục Hợp Âm Chặn',
    weeks: 'Tuần 8 – 12',
    badge: 'Nâng tầm âm sắc',
    summary:
      'Chuyển từ quạt đơn điệu sang rải dây P-I-M-A mượt mà, đọc Guitar TAB, vượt qua nỗi ám ảnh hợp âm F chặn và thêm kỹ thuật chặt dây tạo sắc thái.',
    goal: 'Chơi mượt hợp âm F chặn, biết đọc TAB và kết hợp rải + quạt có cảm xúc.',
    accent: '#2E7D5B',
  },
  {
    id: 4,
    code: 'Giai đoạn 04',
    title: 'Tự Do Âm Nhạc & Độc Lập Chơi Đàn',
    weeks: 'Tuần 13 – 16',
    badge: 'Chuyển tiếp Trung cấp',
    summary:
      'Khám phá Power Chords, kỹ thuật Legato, âm giai Pentatonic để tự phiêu câu solo và nắm nhạc lý thực chiến để tự bắt hợp âm bất kỳ bài hát nào.',
    goal: 'Hiểu quy luật vòng hợp âm trong tông, tự tập bài mới không phụ thuộc hướng dẫn từng bước.',
    accent: '#5B4690',
  },
];

export const LESSONS: Lesson[] = [
  // ================= PHASE 1 =================
  {
    slug: 'bai-01-lam-quen-guitar-va-len-day',
    number: '01',
    phaseId: 1,
    title: 'Làm quen Guitar, Tư thế chuẩn & Lên dây E-A-D-G-B-E',
    shortTitle: 'Tư thế & Lên dây chuẩn',
    subtitle:
      'Bước đi đầu tiên quyết định 50% tốc độ tiến bộ của bạn: hiểu cấu tạo đàn, cầm đàn thoải mái và luôn giữ dây đúng cao độ.',
    estimatedWeek: 'Tuần 1 (Ngày 1–3)',
    dailyMinutes: 20,
    difficulty: 'Cơ bản',
    objectives: [
      'Nắm rõ tên các bộ phận quan trọng của đàn Guitar và thứ tự 6 dây từ dây 6 (to nhất) đến dây 1 (mảnh nhất).',
      'Ngồi ôm đàn đúng tư thế, thả lỏng vai và đặt ngón cái tay trái đúng vị trí sau cần đàn.',
      'Tự lên dây chuẩn (Standard Tuning: E - A - D - G - B - E) trước mỗi buổi tập.',
      'Biết cách đọc biểu đồ hợp âm (Chord Box) và quy ước đánh số ngón tay 1-2-3-4.',
    ],
    chordIds: [],
    sections: [
      {
        heading: '1. Ghi nhớ 6 dây đàn & quy ước ngón tay',
        paragraphs: [
          'Guitar tiêu chuẩn có 6 dây, được đếm từ dưới lên trên: dây 1 là dây mảnh nhất nằm gần sàn nhà nhất, dây 6 là dây trầm to nhất nằm gần trần nhà nhất.',
          'Để không bao giờ quên thứ tự dây từ dây 6 xuống dây 1 (E - A - D - G - B - E), hãy thuộc câu thần chú kinh điển: "Em Anh Đừng Giận Bạn Em" (hoặc tiếng Anh: Eddie Ate Dynamite, Good Bye Eddie).',
        ],
        codeBlock: {
          label: 'Thứ tự 6 dây chuẩn (Standard Tuning)',
          content: `Dây 6 (trầm nhất): E2  (Mi trầm)   — 82.4 Hz
Dây 5:             A2  (La)        — 110.0 Hz
Dây 4:             D3  (Rê)        — 146.8 Hz
Dây 3:             G3  (Sol)       — 196.0 Hz
Dây 2:             B3  (Si)        — 246.9 Hz
Dây 1 (mảnh nhất): E4  (Mi cao)    — 329.6 Hz`,
        },
        bullets: [
          'Tay trái (tay bấm phím): Ngón trỏ = 1, Ngón giữa = 2, Ngón áp út = 3, Ngón út = 4. Ngón cái ký hiệu T (Thumb).',
          'Móng tay trái cần cắt ngắn sát để có thể nhấn thẳng bằng phần thịt đầu ngón tay vuông góc với mặt phím.',
        ],
      },
      {
        heading: '2. Tư thế ngồi & cầm đàn không đau mỏi',
        paragraphs: [
          'Người mới thường có xu hướng cúi gập cổ nhìn mặt phím và ôm đàn quá sát khiến cổ tay trái bị gập góc 90 độ. Hãy ngồi trên ghế không có tay vịn, lưng thẳng tự nhiên.',
          'Đặt eo đàn lên đùi phải (tư thế Acoustic thông dụng), thân đàn dựng thẳng đứng gần như vuông góc với mặt đất — đừng ngửa mặt đàn lên trời để soi phím, hãy tập thói quen chỉ liếc nhẹ xuống cạnh trên cần đàn (nơi có các chấm trắng định vị ngăn 3, 5, 7, 9, 12).',
        ],
        callout: {
          type: 'tip',
          title: 'Mẹo cầm phím gảy (Pick) chuẩn cho người mới',
          body: 'Hãy chọn phím mỏng 0.46mm – 0.71mm bằng nylon để quạt êm và ít bị vướng dây. Nắm hờ bàn tay phải như cử chỉ "like", đặt phím lên cạnh ngón trỏ rồi ép nhẹ đầu ngón cái xuống giữ chặt với đầu nhọn hướng vuông góc vào dây.',
        },
      },
      {
        heading: '3. Cách đọc Biểu đồ Hợp âm (Chord Box)',
        paragraphs: [
          'Biểu đồ hợp âm giống như bạn đang dựng đứng cây đàn trước mặt và nhìn thẳng vào cần đàn:',
        ],
        bullets: [
          '6 đường kẻ dọc tượng trưng cho 6 dây đàn: ngoài cùng bên trái là dây 6 (E trầm), ngoài cùng bên phải là dây 1 (E cao).',
          'Các đường kẻ ngang là thanh sắt chia ngăn phím (fret). Thanh ngang đậm trên cùng là lược đàn (nut).',
          'Chấm tròn có số (1, 2, 3, 4) chỉ vị trí đặt ngón tay tương ứng.',
          'Ký hiệu "O" ở trên đầu dây nghĩa là đánh dây buông (Open); ký hiệu "X" nghĩa là không đánh dây đó.',
        ],
      },
      {
        heading: '4. Lên dây đàn mỗi ngày',
        paragraphs: [
          'Đàn Guitar rất nhạy với nhiệt độ và độ ẩm nên dây sẽ hơi chùng sau mỗi ngày. Tập trên một cây đàn sai dây sẽ làm tai bạn quen với âm thanh lệch cao độ. Hãy dùng Tuner kẹp đầu cần, ứng dụng GuitarTuna, hoặc bộ âm mẫu chuẩn ở trang Công cụ luyện tập trên website này.',
        ],
        callout: {
          type: 'warning',
          title: 'Quy tắc vàng khi vặn khóa lên dây',
          body: 'Luôn vặn khóa theo hướng CHÙNG xuống một chút rồi mới vặn CĂNG lên đúng nốt. Cách này giúp dây không bị trượt tụt tông khi bạn bắt đầu quạt mạnh.',
        },
      },
    ],
    drills: [
      {
        id: 'b01-d1',
        title: 'Lên dây 6 dây đàn bằng Tuner',
        duration: '5 phút',
        description: 'Gảy từng dây từ 6 xuống 1 và căn chỉnh chính xác về E-A-D-G-B-E.',
      },
      {
        id: 'b01-d2',
        title: 'Bài tập "Nhện bò" 1-2-3-4 chậm rãi',
        duration: '8 phút',
        description: 'Đặt lần lượt ngón 1-2-3-4 vào ngăn 1-2-3-4 trên dây 1, gảy từng nốt vang tròn không rè, sau đó lên dây 2 → 6.',
      },
      {
        id: 'b01-d3',
        title: 'Quạt dây buông thả lỏng cổ tay phải',
        duration: '7 phút',
        description: 'Quạt xuống nhẹ nhàng qua cả 6 dây theo nhịp đếm đều 1 - 2 - 3 - 4, giữ vai và khuỷu tay hoàn toàn thư giãn.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Ngửa cần đàn lên trời để nhìn ngón bấm.',
        fix: 'Giữ thân đàn dựng thẳng, cổ tay trái thoải mái, chỉ liếc cạnh trên của cần đàn để định vị ngăn.',
      },
      {
        mistake: 'Bấm chính giữa hoặc sát mép trái ngăn phím khiến dây bị rè (buzz).',
        fix: 'Đưa đầu ngón tay tiến sát về phía thanh phím sắt bên phải (gần thùng đàn hơn) — lực bấm sẽ nhẹ đi một nửa mà tiếng vẫn trong vắt!',
      },
    ],
    passCriteria: [
      'Tự lên đúng dây E-A-D-G-B-E trong dưới 2 phút.',
      'Gảy bài tập 1-2-3-4 trên ít nhất 3 dây dưới mà không bị tiếng rè/tịt.',
      'Hiểu rõ cách đọc biểu đồ hợp âm (dây 6 bên trái, X không đánh, O dây buông).',
    ],
  },
  {
    slug: 'bai-02-ba-hop-am-dau-tien',
    number: '02',
    phaseId: 1,
    title: '3 Hợp Âm Mở Đầu Tiên (Em, Am, E) & Kỹ Thuật Bấm Sạch',
    shortTitle: 'Hợp âm Em, Am, E',
    subtitle:
      'Làm quen với 3 hợp âm thân thiện nhất cho tay người mới và phương pháp luyện phản xạ chuyển hợp âm trong 1 phút (One-Minute Changes).',
    estimatedWeek: 'Tuần 1 – 2',
    dailyMinutes: 20,
    difficulty: 'Cơ bản',
    objectives: [
      'Bấm đúng và vang tròn 3 hợp âm mở đầu tiên: Em, Am, E.',
      'Hiểu nguyên tắc kiểm tra từng dây (Arpeggio check) để phát hiện dây bị tịt.',
      'Áp dụng bài tập "Chuyển hợp âm 1 phút" (One-Minute Changes) đạt mốc ≥ 30 lần/phút.',
    ],
    chordIds: ['em', 'am', 'e'],
    sections: [
      {
        heading: '1. Tại sao bắt đầu với Em, Am và E?',
        paragraphs: [
          'Ba hợp âm này chia sẻ cấu trúc hình học cực kỳ thông minh: Em chỉ dùng 2 ngón (2 và 3), thêm ngón 1 vào dây 3 ngăn 1 là biến ngay thành E trưởng, và bê nguyên cụm 3 ngón của E trưởng dịch xuống 1 dây là thành Am!',
          'Học theo cụm có liên kết như vậy giúp não bộ ghi nhớ hình dạng tay nhanh gấp 3 lần thay vì học từng ngón rời rạc.',
        ],
        callout: {
          type: 'tip',
          title: 'Đừng lo nếu đầu ngón tay đau trong 2 tuần đầu!',
          body: 'Đây là giai đoạn ai chơi Guitar cũng trải qua. Đầu ngón tay đang hình thành lớp chai mỏng bảo vệ. Hãy tập đều 15–20 phút mỗi ngày thay vì tập 2 tiếng một ngày rồi nghỉ cả tuần.',
        },
      },
      {
        heading: '2. Kỹ thuật kiểm tra hợp âm sạch tiếng',
        paragraphs: [
          'Sau khi đặt ngón vào thế Em, Am hoặc E, đừng vội quạt ào qua. Hãy gảy chậm từng dây một từ dây Bass của hợp âm xuống dây 1:',
        ],
        bullets: [
          'Nếu nghe tiếng "bụp" (tịt dây): phần bụng của một ngón tay bên trên đang vô tình chạm nhẹ vào dây dưới. Hãy dựng ngón tay đứng hơn nữa (cong đốt ngón gần móng).',
          'Nếu nghe tiếng "rè rè" (buzz): ngón bấm chưa đủ lực hoặc đặt quá xa thanh sắt phím. Dịch nhẹ ngón tay sát lại thanh phím sắt.',
        ],
      },
      {
        heading: '3. Bí quyết luyện chuyển nhanh: One-Minute Changes (OMC)',
        paragraphs: [
          'Đây là bài tập nổi tiếng nhất của JustinGuitar giúp hàng triệu người mới thoát cảnh "khựng tay" khi chuyển hợp âm. Cách làm cực đơn giản:',
        ],
        bullets: [
          'Mở đồng hồ đếm ngược 60 giây (có sẵn trong mục Công cụ trên web này).',
          'Chọn 1 cặp hợp âm, ví dụ Em ↔ Am. Quạt 1 cái ở Em, chuyển sang Am quạt 1 cái (tính là 1 lần chuyển), quay lại Em (tính 2)...',
          'Đếm tổng số lần chuyển trong 1 phút và ghi lại kỷ lục mỗi ngày. Ban đầu bạn có thể chỉ đạt 15–20 lần — hoàn toàn bình thường! Mục tiêu để sẵn sàng chơi nhạc mượt là 30–40 lần/phút.',
        ],
      },
    ],
    drills: [
      {
        id: 'b02-d1',
        title: 'Bấm – Nhả – Bấm lại (Chord Perfect)',
        duration: '5 phút',
        description: 'Bấm Em thật sạch, kiểm tra từng dây, nhấc tay khỏi cần đàn chạm xuống đùi rồi bấm lại. Lặp lại 5 lần cho mỗi hợp âm Em, Am, E.',
      },
      {
        id: 'b02-d2',
        title: 'Chuyển 1 phút: Em ↔ Am',
        duration: '5 phút',
        description: 'Bấm đồng hồ 60 giây, đếm số lần chuyển qua lại giữa Em và Am. Mục tiêu ≥ 30 lần/phút.',
      },
      {
        id: 'b02-d3',
        title: 'Chuyển 1 phút: Am ↔ E',
        duration: '5 phút',
        description: 'Tập nhấc cả cụm 3 ngón di chuyển đồng bộ giữa Am và E thay vì đặt từng ngón một.',
      },
      {
        id: 'b02-d4',
        title: 'Chơi vòng lặp 4 nhịp chậm',
        duration: '5 phút',
        description: 'Đếm đều 1-2-3-4 cho mỗi hợp âm: Em (4 quạt xuống) → Am (4 quạt xuống) → E (4 quạt xuống) → Am.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Đặt từng ngón rời rạc theo thứ tự 1 rồi mới tới 2, rồi 3.',
        fix: 'Tập tạo hình hợp âm ngay trên không trung trước khi cả 3 ngón chạm xuống dây gần như cùng lúc.',
      },
      {
        mistake: 'Dây 1 (Mi cao) trong hợp âm Am luôn bị tịt.',
        fix: 'Hạ thấp cổ tay trái về phía trước một chút và dựng thẳng đầu ngón trỏ (ngón 1) thay vì nằm bẹt.',
      },
    ],
    passCriteria: [
      'Cả 3 hợp âm Em, Am, E khi gảy từng dây đều vang trong, không tịt dây 1.',
      'Đạt ít nhất 30 lần chuyển/phút cho cặp Em ↔ Am và Am ↔ E.',
    ],
  },
  {
    slug: 'bai-03-nhip-dieu-va-bai-hat-dau-tien',
    number: '03',
    phaseId: 1,
    title: 'Nhịp Điệu 4/4, Hợp Âm A – D & Chơi Bài Hát Đầu Tiên',
    shortTitle: 'Hợp âm A, D & Nhịp 4/4',
    subtitle:
      'Bổ sung hai hợp âm trưởng kinh điển A và D, nắm bí thuật "Ngón Trụ" (Anchor Finger) và cảm nhận niềm vui chơi nhạc thực sự.',
    estimatedWeek: 'Tuần 2 – 3',
    dailyMinutes: 20,
    difficulty: 'Cơ bản',
    objectives: [
      'Bấm chuẩn hợp âm A trưởng và D trưởng (chú ý đánh đúng dây bass: dây 5 cho A, dây 4 cho D).',
      'Thành thục kỹ thuật Ngón Trụ (Anchor Finger) bằng ngón trỏ (ngón 1) trên dây 3 khi chuyển giữa A, D và E.',
      'Giữ nhịp 4/4 đều đặn không dừng tay phải khi chuyển hợp âm.',
    ],
    chordIds: ['a', 'd', 'e'],
    sections: [
      {
        heading: '1. Kỹ thuật "Ngón Trụ" (Anchor Finger) — Chìa khóa chuyển siêu nhanh',
        paragraphs: [
          'Nếu bạn bấm hợp âm A theo kiểu JustinGuitar (ngón 1 ở dây 3 ngăn 2, ngón 2 ở dây 4 ngăn 2, ngón 3 ở dây 2 ngăn 2), một điều kỳ diệu xảy ra: ngón 1 của bạn ở dây 3 ngăn 2 GIỮ NGUYÊN vị trí khi bạn chuyển từ A sang D!',
          'Tương tự, khi chuyển từ A hoặc D sang E, ngón 1 vẫn ở nguyên trên dây 3, chỉ cần trượt nhẹ từ ngăn 2 xuống ngăn 1 mà không cần nhấc khỏi mặt dây. Đó chính là Ngón Trụ — giúp tay bạn có điểm tựa và không bao giờ bị "lạc đường".',
        ],
        callout: {
          type: 'theory',
          title: 'Tại sao A – D – E lại hợp tai đến thế?',
          body: 'Trong âm nhạc, A – D – E chính là vòng bậc I – IV – V của tông La trưởng (Key of A). Hàng trăm bài Rock & Roll, Folk và Country nổi tiếng thế giới được viết chỉ xoay quanh 3 hợp âm này!',
        },
      },
      {
        heading: '2. Quy tắc vàng của Nhịp Điệu: Tay phải KHÔNG BAO GIỜ dừng lại',
        paragraphs: [
          'Lỗi lớn nhất của người mới khi tập bài hát là dừng hẳn nhịp đếm để chờ tay trái đặt xong hợp âm mới rồi mới quạt tiếp. Trong âm nhạc, giữ nhịp quan trọng hơn đánh trúng 100% mọi nốt.',
          'Hãy bắt đầu bằng mẫu quạt dễ nhất nhưng cực kỳ hiệu quả: quạt xuống 1 lần vào phách 1 (để ngân 4 phách) rồi tăng dần lên quạt xuống đều cả 4 phách:',
        ],
        codeBlock: {
          label: 'Mẫu tập nhịp 4/4 với vòng A → D → E → A',
          content: `Đếm nhịp:   1   2   3   4  |  1   2   3   4  |  1   2   3   4  |  1   2   3   4
Hợp âm:     A                 D                 E                 A
Cấp độ 1:   ↓   -   -   -  |  ↓   -   -   -  |  ↓   -   -   -  |  ↓   -   -   -
Cấp độ 2:   ↓   ↓   ↓   ↓  |  ↓   ↓   ↓   ↓  |  ↓   ↓   ↓   ↓  |  ↓   ↓   ↓   ↓`,
        },
      },
    ],
    drills: [
      {
        id: 'b03-d1',
        title: 'Chuyển 1 phút: A ↔ D (giữ ngón 1 làm trụ)',
        duration: '5 phút',
        description: 'Tập chuyển liên tục A và D mà không nhấc ngón trỏ khỏi dây 3 ngăn 2. Mục tiêu ≥ 35 lần/phút.',
      },
      {
        id: 'b03-d2',
        title: 'Chuyển 1 phút: D ↔ E (trượt ngón 1 trên dây 3)',
        duration: '5 phút',
        description: 'Trượt nhẹ ngón 1 giữa ngăn 2 (D) và ngăn 1 (E) trên dây 3. Mục tiêu ≥ 30 lần/phút.',
      },
      {
        id: 'b03-d3',
        title: 'Tập chơi vòng bài hát đầu tiên',
        duration: '10 phút',
        description: 'Mở Metronome ở 65 BPM, quạt đều 4 phách xuống qua vòng A → D → E → A hoặc thử bài "A Horse With No Name" (Em → D) trong mục Bài hát.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Quạt hết cả 6 dây khi bấm D trưởng làm âm thanh bị đục.',
        fix: 'D trưởng có dây bass là dây 4 (D). Tập ngắm phím bắt đầu chạm từ dây 4 trở xuống.',
      },
      {
        mistake: 'Bấm hợp âm A theo kiểu xếp hàng dọc 1-2-3 làm ngón tay bị chèn chật ở ngăn 2.',
        fix: 'Dùng thế 2-1-3 (ngón 1 kẹp vào giữa ở dây 3) giúp các ngón gọn hơn và tận dụng tối đa ngón trụ.',
      },
    ],
    passCriteria: [
      'Chuyển A ↔ D, D ↔ E, A ↔ E đạt ít nhất 30 lần/phút.',
      'Chơi liên tục 2 phút vòng A → D → E → A theo Metronome 65 BPM không bị rớt nhịp.',
    ],
  },

  // ================= PHASE 2 =================
  {
    slug: 'bai-04-bo-tu-hop-am-bat-bai',
    number: '04',
    phaseId: 2,
    title: 'Bộ Tứ Hợp Âm "Bất Bại" (G, C, D, Em) & Kỹ Thuật Quạt Lên',
    shortTitle: 'Bộ tứ G, C, D, Em & Quạt lên',
    subtitle:
      'Mở khóa kho tàng hàng nghìn ca khúc Pop/Ballad chỉ với 4 hợp âm G – D – Em – C và thêm chiều quạt lên (Up-Strum) cho tay phải.',
    estimatedWeek: 'Tuần 4',
    dailyMinutes: 20,
    difficulty: 'Nền tảng',
    objectives: [
      'Bấm chuẩn và vang tròn hai hợp âm "xương sống" của nhạc nhẹ: G trưởng và C trưởng.',
      'Tập chuyển siêu mượt giữa bộ 4 hợp âm kinh điển: G – D – Em – C (và Am ↔ C).',
      'Làm quen với nhịp móc đơn (1 & 2 & 3 & 4 &) và kỹ thuật quạt lên nhẹ nhàng không vướng dây.',
    ],
    chordIds: ['g', 'c', 'd', 'em'],
    sections: [
      {
        heading: '1. Mẹo bấm C và G nhanh hơn gấp đôi',
        paragraphs: [
          'Hợp âm C trưởng nhìn có vẻ kéo giãn 3 ngăn phím, nhưng thực tế nó chỉ cách hợp âm Am đúng 1 ngón tay! Hãy bấm Am trước, sau đó giữ nguyên ngón 1 và ngón 2, chỉ nhấc ngón 3 (áp út) đưa lên dây 5 ngăn 3 — bạn đã có hợp âm C hoàn hảo.',
          'Với hợp âm G trưởng, nhiều người mới thích dùng thế Folk 4 ngón (ngón 2 dây 6 ngăn 3, ngón 1 dây 5 ngăn 2, ngón 3 dây 2 ngăn 3, ngón 4 dây 1 ngăn 3) vì ngón 3 luôn cắm cố định ở dây 2 ngăn 3 làm ngón trụ khi sang D hoặc Em7.',
        ],
      },
      {
        heading: '2. Kỹ thuật quạt lên (Up-Strum) — Nhẹ, gọn và đều như con lắc',
        paragraphs: [
          'Khi quạt xuống (D), tay đi từ dây 6 xuống dây 1. Khi quạt lên (U), bạn KHÔNG cần gảy hết ngược lại cả 6 dây — chỉ cần lướt nhẹ qua 3–4 dây mỏng bên dưới (dây 1, 2, 3, 4) với cổ tay nghiêng nhẹ phím theo chiều chuyển động.',
          'Hãy tưởng tượng cánh tay phải của bạn là một con lắc đồng hồ: xuống ở các số 1, 2, 3, 4 và lên ở các chữ "&" (đọc là "và").',
        ],
        codeBlock: {
          label: 'Luyện quạt lên ở phách 4 & (nhịp 4/4)',
          content: `Đếm:     1   &   2   &   3   &   4   &
Tay:     ↓       ↓       ↓       ↓   ↑
Ghi chú: Đều đặn 4 quạt xuống, thêm 1 quạt lên nhẹ ở chữ "&" cuối cùng`,
        },
        callout: {
          type: 'tip',
          title: 'Bí kíp quạt lên không bị mắc dây',
          body: 'Thả lỏng lực kẹp phím xuống 30% (chỉ đủ để không rơi phím). Khi phím hơi nghiêng góc 20–30 độ, đầu phím sẽ lướt qua dây mượt như lụa thay vì "cào" vào dây.',
        },
      },
    ],
    drills: [
      {
        id: 'b04-d1',
        title: 'Chuyển 1 phút: Am ↔ C và G ↔ C',
        duration: '6 phút',
        description: 'G ↔ C là cặp chuyển hay gây khó khăn nhất ở Giai đoạn 2. Luyện đều 1 phút mỗi cặp cho tới khi đạt ≥ 30 lần.',
      },
      {
        id: 'b04-d2',
        title: 'Chuyển 1 phút: G ↔ D và C ↔ D',
        duration: '5 phút',
        description: 'Tập di chuyển đồng thời các ngón tay, ưu tiên ngón đặt ở dây trầm chạm xuống trước một tích tắc.',
      },
      {
        id: 'b04-d3',
        title: 'Đệm vòng G → D → Em → C với quạt lên',
        duration: '9 phút',
        description: 'Áp dụng mẫu D - D - D - D U (70 BPM). Thử hát theo điệp khúc bài "Đi Về Nhà" hoặc "Stand By Me".',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Quạt lên dùng lực quá mạnh làm tiếng 3 dây treble chói gắt.',
        fix: 'Quạt lên chỉ đóng vai trò tiếng đệm nhỏ (ghost/light brush), chỉ lướt qua 3 dây dưới thật êm.',
      },
      {
        mistake: 'Khi bấm C trưởng, dây 1 (Mi cao) bị thịt ngón 1 chạm vào làm tịt.',
        fix: 'Kiểm tra lại độ cong của ngón trỏ và hạ nhẹ ngón cái xuống giữa lưng cần đàn.',
      },
    ],
    passCriteria: [
      'Bấm sạch C và G không rè/tịt dây nào.',
      'Chuyển G ↔ C, G ↔ D, C ↔ D đạt ≥ 30 lần/phút.',
      'Quạt đều mẫu D - D - D - D U liên tục trên vòng G - D - Em - C.',
    ],
  },
  {
    slug: 'bai-05-dieu-quat-quoc-dan-va-metronome',
    number: '05',
    phaseId: 2,
    title: 'Điệu Quạt "Quốc Dân" (D - D U - U D U) & Tập Với Metronome',
    shortTitle: 'Điệu quạt Quốc dân 4/4',
    subtitle:
      'Làm chủ mẫu quạt 4/4 quyền năng nhất mọi thời đại (Old Faithful / Pop Strumming) dùng được cho 70% ca khúc bạn yêu thích.',
    estimatedWeek: 'Tuần 5',
    dailyMinutes: 20,
    difficulty: 'Nền tảng',
    objectives: [
      'Thuộc lòng cảm giác nhịp của mẫu quạt D - D U - U D U (Xuống - Xuống Lên - Lên Xuống Lên).',
      'Giữ tay phải đánh "gió" (air strum) ở phách 3 để không bao giờ bị đảo chiều quạt.',
      'Tập luyện mượt mà cùng Metronome tăng dần từ 65 → 95 BPM.',
    ],
    chordIds: ['g', 'em', 'c', 'd'],
    sections: [
      {
        heading: '1. Giải mã mẫu quạt "Quốc Dân": D - D U - (nhịp gió) U D U',
        paragraphs: [
          'Mẫu quạt này được các tay guitar gọi là "Old Faithful" bởi sự linh hoạt kỳ diệu của nó: chậm lại thành Ballad, nhanh lên thành Pop/Acoustic cực bắt tai. Bí mật để đánh không bị rối là TUYỆT ĐỐI giữ tay phải chuyển động lên-xuống liên tục như con lắc, kể cả ở những nhịp KHÔNG chạm vào dây!',
        ],
        codeBlock: {
          label: 'Sơ đồ mẫu quạt D - D U - U D U (Nhịp 4/4)',
          content: `Đếm nhịp:    1    &    2    &    3    &    4    &
Chiều tay:   ↓    ↑    ↓    ↑    ↓    ↑    ↓    ↑
Chạm dây:    D   (.)   D    U   (.)   U    D    U
             ▲         ▲    ▲         ▲    ▲    ▲
Đọc miệng:  XUỐNG    XUỐNG LÊN  (hụt) LÊN XUỐNG LÊN`,
        },
        callout: {
          type: 'tip',
          title: 'Mẹo học nhanh trong 5 phút',
          body: 'Đặt tay trái che nhẹ lên 6 dây cho tắt tiếng (muted strings) để không phải lo bấm hợp âm. Chỉ tập trung miệng đọc "Xuống - Xuống Lên - Nghỉ - Lên Xuống Lên" và tay phải lắc đều. Khi tay phải đã tự động hoàn toàn rồi mới ghép hợp âm vào!',
        },
      },
      {
        heading: '2. Cách tập cùng Metronome để lên trình nhanh nhất',
        paragraphs: [
          'Metronome (máy đếm nhịp) là người thầy công bằng nhất của mọi nhạc công. Hãy mở công cụ Metronome trên website này ở 65 BPM (nhịp 4/4):',
        ],
        bullets: [
          'Mỗi tiếng "tách" là một phách 1, 2, 3, 4 (tương ứng với các lần tay đi XUỐNG).',
          'Khi bạn quạt đúng 4 vòng liên tiếp không vấp ở 65 BPM, tăng lên 75 BPM, rồi 85 BPM, rồi 95 BPM.',
          'Mẹo chuyển hợp âm kịp nhịp: ở phách "4 &" (nhát quạt Lên cuối cùng), bạn được phép thả nhẹ tay trái ra để bắt đầu bay sang hợp âm mới — tai người nghe sẽ thấy tự nhiên hoàn toàn!',
        ],
      },
    ],
    drills: [
      {
        id: 'b05-d1',
        title: 'Quạt tắt dây (Muted Strum) cùng Metronome 70 BPM',
        duration: '5 phút',
        description: 'Che nhẹ dây bằng tay trái, chỉ luyện tay phải đánh chuẩn D - D U - (gió) U D U trong 5 phút không sai chiều.',
      },
      {
        id: 'b05-d2',
        title: 'Ghép vòng G → Em → C → D ở 75 BPM',
        duration: '8 phút',
        description: 'Mỗi hợp âm đánh trọn 1 ô nhịp (1 lần mẫu D - D U - U D U), thử kỹ thuật thả nhẹ ngón ở nhát U cuối cùng để kịp chuyển.',
      },
      {
        id: 'b05-d3',
        title: 'Thử sức tăng tốc lên 90 BPM',
        duration: '7 phút',
        description: 'Tăng Metronome lên 90 BPM và chơi trọn bài "Đi Về Nhà" hoặc "Stand By Me" trong mục Bài hát.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Dừng tay ở phách 3 rồi quạt XUỐNG thay vì quạt LÊN ở "3 &".',
        fix: 'Luôn để tay đi xuống "hụt" qua không trung ở phách 3 — lúc đó bàn tay đã nằm ở dưới và việc quạt LÊN ở "3 &" trở nên cực kỳ tự nhiên.',
      },
      {
        mistake: 'Vội vàng đẩy tốc độ lên 110 BPM khi tay vẫn còn gồng cứng.',
        fix: 'Đánh chậm 65 BPM mà đều, đẹp và thư giãn có giá trị gấp 10 lần đánh nhanh mà vấp nhịp.',
      },
    ],
    passCriteria: [
      'Đánh mẫu D - D U - U D U liên tục 2 phút ở 85 BPM mà không phải suy nghĩ về tay phải.',
      'Chuyển mượt giữa G – Em – C – D mà không bị khựng lại ở phách 1.',
    ],
  },
  {
    slug: 'bai-06-dm-capo-va-nhip-6-8',
    number: '06',
    phaseId: 2,
    title: 'Hợp Âm Dm, Sử Dụng Capo & Đệm Nhịp 6/8 (Slow Rock / Ballad)',
    shortTitle: 'Dm, Capo & Nhịp 6/8',
    subtitle:
      'Hoàn thiện 8 hợp âm mở cốt lõi, làm chủ chiếc Capo để hát vừa mọi quãng giọng và chinh phục điệu Slow Rock 6/8 lãng mạn.',
    estimatedWeek: 'Tuần 6 – 7',
    dailyMinutes: 20,
    difficulty: 'Nền tảng',
    objectives: [
      'Bấm chuẩn hợp âm Dm (và mở rộng E7) để hoàn tất bộ 8 hợp âm mở thiết yếu: C, A, G, E, D, Am, Em, Dm.',
      'Hiểu nguyên lý hoạt động của Capo và cách kẹp Capo đúng kỹ thuật không làm lệch dây.',
      'Cảm nhận và quạt mượt mà nhịp 6/8 (đếm 1-2-3-4-5-6, nhấn mạnh phách 1 và 4).',
    ],
    chordIds: ['dm', 'am', 'e7', 'c'],
    sections: [
      {
        heading: '1. Hoàn thiện 8 hợp âm mở nền tảng & vòng nhạc trữ tình Am',
        paragraphs: [
          'Với Dm, bạn đã nắm trong tay đủ 8 hợp âm mở quan trọng nhất thế giới Guitar: 5 hợp âm Trưởng (C, A, G, E, D — viết tắt là hệ CAGED) và 3 hợp âm Thứ (Am, Em, Dm).',
          'Hãy thử chơi vòng kinh điển của nhạc Việt buồn: Am → Dm → E7 → Am. Bạn sẽ lập tức nhận ra giai điệu quen thuộc của hàng loạt bản tình ca Acoustic!',
        ],
      },
      {
        heading: '2. Capo — "Cây đũa thần" của người đệm hát',
        paragraphs: [
          'Capo là chiếc kẹp giúp nâng cao độ toàn bộ 6 dây đàn lên từng nửa cung (1 ngăn = +1 nửa cung). Nhờ Capo, bạn có thể chơi những thế tay dễ như C, G, Am, Em nhưng âm thanh phát ra lại khớp hoàn toàn với giọng hát cao hơn của bạn hoặc bản gốc của ca sĩ.',
        ],
        bullets: [
          'Ví dụ: Kẹp Capo ngăn 2 và bấm thế hợp âm G → âm thanh thực tế vang lên là tông A trưởng!',
          'Vị trí kẹp chuẩn: đặt thanh cao su của Capo song song và sát ngay sau thanh sắt phím (giống vị trí đầu ngón tay bấm), tránh kẹp giữa ngăn dễ làm rè dây hoặc kéo dây bị phô.',
          'Sau khi kẹp Capo, hãy gảy từng dây một kiểm tra độ trong trước khi chơi.',
        ],
      },
      {
        heading: '3. Nhịp 6/8 (Slow Rock / Ballad ngọt ngào)',
        paragraphs: [
          'Rất nhiều bài hát cực hay như "Perfect" (Ed Sheeran), "Nothing Else Matters", "Có Chàng Trai Viết Lên Cây" được viết ở nhịp 6/8. Thay vì đếm 1-2-3-4, ta đếm 6 nhịp đều tạo cảm giác đung đưa như sóng biển: MỘT - hai - ba - BỐN - năm - sáu.',
        ],
        codeBlock: {
          label: 'Mẫu quạt nhịp 6/8 cơ bản (Nhấn phách 1 & phách 4)',
          content: `Đếm nhịp:   1     2     3     4     5     6
Cường độ:   MẠNH  nhẹ   nhẹ   VỪA   nhẹ   nhẹ
Mẫu 1:      D     d     d     D     d     d     (D = quạt dày, d = lướt nhẹ 3 dây dưới)
Mẫu 2:      D     -     d     D     d     u     (mềm mại, hiện đại hơn)`,
        },
      },
    ],
    drills: [
      {
        id: 'b06-d1',
        title: 'Chuyển 1 phút: Am ↔ Dm và Dm ↔ E7',
        duration: '5 phút',
        description: 'Tập giữ cổ tay gọn, chú ý ngón 3 ở Dm không chạm làm tịt dây 1. Mục tiêu ≥ 30 lần/phút.',
      },
      {
        id: 'b06-d2',
        title: 'Quạt nhịp 6/8 với Metronome chế độ 6/8',
        duration: '8 phút',
        description: 'Chuyển Metronome sang nhịp 6/8 (80–95 BPM), tập nhấn rõ phách 1 (dây bass) và phách 4 trên vòng G → Em → C → D ("Perfect").',
      },
      {
        id: 'b06-d3',
        title: 'Thực hành kẹp Capo ngăn 2 và chơi vòng Am – Dm – E7 – Am',
        duration: '7 phút',
        description: 'Cảm nhận sự khác biệt về độ căng dây và khoảng cách ngăn phím khi chơi có Capo.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Đánh cả 6 phách trong nhịp 6/8 to bằng nhau nghe như hành khúc.',
        fix: 'Phách 1 quạt sâu dây bass, phách 2-3 chỉ quẹt thật nhẹ vào dây treble, phách 4 nhấn vừa phải.',
      },
      {
        mistake: 'Kẹp Capo chéo làm kéo lệch dây xuống dưới khiến dây bị phô (sharp).',
        fix: 'Kẹp vuông góc thẳng xuống cần đàn, sát ngay phía sau thanh sắt phím.',
      },
    ],
    passCriteria: [
      'Thuộc và bấm sạch cả 8 hợp âm mở (C, A, G, E, D, Am, Em, Dm).',
      'Quạt đúng sắc thái nhấn nhá của nhịp 6/8 trên trọn vẹn vòng hợp âm bài "Perfect".',
    ],
  },

  // ================= PHASE 3 =================
  {
    slug: 'bai-07-rai-day-fingerpicking-va-doc-tab',
    number: '07',
    phaseId: 3,
    title: 'Rải Dây Cơ Bản (Fingerpicking P-I-M-A) & Cách Đọc Guitar TAB',
    shortTitle: 'Rải dây P-I-M-A & Đọc TAB',
    subtitle:
      'Đặt phím gảy xuống và khám phá âm sắc ấm áp, tinh tế của từng đầu ngón tay phải — cùng kỹ năng đọc Guitar TAB để tự học mọi câu Intro.',
    estimatedWeek: 'Tuần 8 – 9',
    dailyMinutes: 25,
    difficulty: 'Trung cấp sớm',
    objectives: [
      'Nắm vững quy tắc phân công 4 ngón tay phải P - I - M - A (Ngón cái lo 3 dây bass, 3 ngón dưới lo 3 dây treble).',
      'Đánh thành thục 3 mẫu rải dây kinh điển cho Ballad 4/4, V-Pop và nhịp 3/4 – 6/8.',
      'Đọc hiểu thành thạo bản nhạc Guitar TAB (6 dòng kẻ, số ngăn, hợp âm đồng thời).',
    ],
    chordIds: ['c', 'g', 'am', 'em'],
    sections: [
      {
        heading: '1. Quy tắc vàng P – I – M – A cho tay phải',
        paragraphs: [
          'Trong kỹ thuật Fingerpicking (rải dây), mỗi ngón tay phải có "lãnh địa" riêng để tay bạn không bao giờ bị rối hay vấp:',
        ],
        bullets: [
          'P (Pulgar — Ngón cái): phụ trách đánh 3 dây trầm (Dây 6, Dây 5, Dây 4) tùy theo dây Bass của hợp âm.',
          'I (Índice — Ngón trỏ): luôn trực sẵn ở Dây 3 (G).',
          'M (Medio — Ngón giữa): luôn trực sẵn ở Dây 2 (B).',
          'A (Anular — Ngón áp út): luôn trực sẵn ở Dây 1 (E cao).',
        ],
        callout: {
          type: 'tip',
          title: 'Xác định dây Bass của hợp âm siêu nhanh',
          body: 'Dây 6 (E): dùng cho E, Em, E7, G, F chặn. Dây 5 (A): dùng cho A, Am, A7, C, Bm. Dây 4 (D): dùng cho D, Dm, D7, Fmaj7, F-mini.',
        },
      },
      {
        heading: '2. Cách đọc Guitar TAB trong 60 giây',
        paragraphs: [
          'Guitar TAB gồm 6 đường ngang đại diện cho 6 dây đàn. Lưu ý quan trọng: dòng TRÊN CÙNG là dây 1 (mảnh nhất, âm cao nhất), dòng DƯỚI CÙNG là dây 6 (to nhất, âm trầm nhất) — giống như khi bạn cúi xuống nhìn cây đàn trên đùi mình!',
          'Con số nằm trên dòng nào nghĩa là bạn bấm ở ngăn đó của dây ấy. Số 0 nghĩa là gảy dây buông. Các số xếp thẳng hàng dọc nghĩa là gảy cùng lúc.',
        ],
        codeBlock: {
          label: 'Mẫu rải Ballad "Thần Thánh" (P - i - m - a - m - i) viết bằng TAB trên hợp âm Am → C',
          content: `   Am (Bass dây 5)              C (Bass dây 5)
e|---------0-----------0------|---------0-----------0------|
B|-----1-------1-----1---1----|-----1-------1-----1---1----|
G|---2---2-------2------------|---0---0-------0------------|
D|----------------------------|----------------------------|
A|-0--------------------------|-3--------------------------|
E|----------------------------|----------------------------|
   P  i  m  a  m  i  m  i       P  i  m  a  m  i  m  i`,
        },
      },
      {
        heading: '3. Mẫu rải "Bùm - 3 - 2 1 - 3" (Chập dây cực hay cho V-Pop)',
        paragraphs: [
          'Nếu bạn thích đệm nhạc Vũ., Hà Anh Tuấn hay Hoàng Dũng, hãy luyện thêm mẫu rải chập dây 1+2 cùng lúc (ngón M và A móc đồng thời): Bass → 3 → (1+2) → 3 → 2 → 3. Âm thanh lập tức đầy đặn và giàu cảm xúc hơn hẳn!',
        ],
      },
    ],
    drills: [
      {
        id: 'b07-d1',
        title: 'Rải dây buông (chưa bấm tay trái)',
        duration: '5 phút',
        description: 'Tập lặp mẫu P(6) - i(3) - m(2) - a(1) - m(2) - i(3), sau đó đổi Bass sang dây 5 rồi dây 4 thật đều tiếng.',
      },
      {
        id: 'b07-d2',
        title: 'Rải vòng Canon tông C: C → G → Am → Em',
        duration: '10 phút',
        description: 'Chú ý đổi đúng dây Bass (C: dây 5, G: dây 6, Am: dây 5, Em: dây 6) trong khi 3 ngón i-m-a giữ nguyên vị trí.',
      },
      {
        id: 'b07-d3',
        title: 'Thực hành bài "Lạ Lùng" (Vũ.) chậm 70 BPM',
        duration: '10 phút',
        description: 'Áp dụng mẫu rải P-i-m-a-m-i với vòng C → G → Am → Em → Fmaj7 → Dm → G.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Dùng mỗi ngón cái hoặc ngón trỏ gảy tất cả mọi dây.',
        fix: 'Kiên trì chia đúng việc P-I-M-A ngay từ đầu — sau 1 tuần tay sẽ tự chạy mượt mà không cần nhìn dây phải.',
      },
      {
        mistake: 'Móc dây giật mạnh hướng ra ngoài làm dây đập vào phím đánh "tạch".',
        fix: 'Gảy nhẹ hướng chéo vào lòng bàn tay, thả lỏng cổ tay và đặt ngón cái hơi chếch về phía trước ngón trỏ để 2 ngón không đụng nhau.',
      },
    ],
    passCriteria: [
      'Đánh đều mẫu rải P-i-m-a-m-i ở 75 BPM không nhìn tay phải.',
      'Chuyển đúng dây bass (6/5/4) khi đi qua vòng C – G – Am – Em – Dm – G.',
    ],
  },
  {
    slug: 'bai-08-chinh-phuc-hop-am-f',
    number: '08',
    phaseId: 3,
    title: 'Lộ Trình Chinh Phục Hợp Âm F (Từ Fmaj7 đến F Chặn Chuẩn)',
    shortTitle: 'Chinh phục hợp âm F chặn',
    subtitle:
      'Vượt qua "cửa ải" khiến nhiều người bỏ cuộc nhất bằng lộ trình 3 bậc khoa học — không dùng sức bóp cứng, chỉ dùng đúng cơ học bàn tay.',
    estimatedWeek: 'Tuần 9 – 10',
    dailyMinutes: 25,
    difficulty: 'Trung cấp sớm',
    objectives: [
      'Hiểu rõ lộ trình 3 bước: Fmaj7 (dễ) → F-Mini (chặn 2 dây) → F Barre đầy đủ (chặn 6 dây).',
      'Nắm đúng kỹ thuật cơ học của hợp âm chặn: xoay cạnh ngón trỏ, hạ thấp cổ tay, tận dụng trọng lượng cánh tay.',
      'Chuyển được C ↔ F và G ↔ F sạch tiếng trong bài hát thực tế.',
    ],
    chordIds: ['fmaj7', 'f-mini', 'f', 'c'],
    sections: [
      {
        heading: '1. Ba bậc thang chinh phục hợp âm F',
        paragraphs: [
          'Đừng ép tay bấm F chặn đầy đủ ngay ngày đầu tiên rồi nản chí! Hãy đi lần lượt qua 3 bậc thang, mỗi bậc vẫn chơi được nhạc rất hay:',
        ],
        bullets: [
          'Bậc 1 — Fmaj7 (x-x-3-2-1-0): Không cần chặn, để buông dây 1. Dùng tốt cho hầu hết bài Ballad tông C.',
          'Bậc 2 — F Mini (x-x-3-2-1-1): Nằm nhẹ đốt đầu ngón trỏ để chặn 2 dây 1 & 2 ở ngăn 1. Rất gọn, tiếng sáng và chuyển cực nhanh từ C.',
          'Bậc 3 — F Barre (1-3-3-2-1-1): Chặn cả 6 dây ở ngăn 1 — một khi bạn làm chủ được thế tay này, bạn có thể dịch nó lên bất kỳ ngăn nào trên cần đàn để tạo ra F#, G, G#, A, Bb, B!',
        ],
      },
      {
        heading: '2. 4 bí mật cơ học để bấm F chặn KHÔNG ĐAU TAY',
        paragraphs: [
          'Nhiều người nghĩ bấm F chặn cần lực bóp cực khỏe từ ngón cái — hoàn toàn sai lầm! Nếu bạn bóp như cái kìm, cổ tay sẽ mỏi rã rời sau 30 giây. Hãy áp dụng 4 điều chỉnh nhỏ sau:',
        ],
        bullets: [
          '1. Dùng CẠNH XƯƠNG ngoài của ngón trỏ: thay vì úp phần thịt mềm thẳng mặt phím, hãy xoay nhẹ ngón trỏ ra phía đầu đàn khoảng 20–30 độ để phần cạnh cứng hơn ép lên dây.',
          '2. Đặt ngón trỏ thật sát thanh phím sắt ngăn 1 (nhưng không đè lên thanh sắt).',
          '3. Kéo nhẹ cánh tay trái về phía thân người trong khi tay phải giữ nhẹ thùng đàn — lực đòn bẩy tự nhiên giúp ngón cái gần như không phải gồng!',
          '4. Tập chặn ở ngăn 5 (hợp âm A chặn) trước vài ngày: dây ở ngăn 5 mềm và dễ bấm hơn ngăn 1 rất nhiều. Khi đã vang sạch ở ngăn 5, dịch dần về ngăn 3 → ngăn 2 → ngăn 1.',
        ],
        callout: {
          type: 'warning',
          title: 'Kiểm tra Action đàn của bạn!',
          body: 'Nếu dây đàn ở ngăn 1 cao quá mức (trên 1.5mm) hoặc dây quá nặng (cỡ .013), bấm F chặn sẽ cực kỳ vất vả. Hãy dùng dây cỡ nhẹ (.010 hoặc .011) cho đàn Acoustic khi mới tập.',
        },
      },
    ],
    drills: [
      {
        id: 'b08-d1',
        title: 'Thử nghiệm chặn ngăn 5 → lùi dần về ngăn 1',
        duration: '6 phút',
        description: 'Bấm thế F barre ở ngăn 5 (hợp âm A), gảy từng dây cho trong, sau đó lùi xuống ngăn 3 (G) và ngăn 1 (F).',
      },
      {
        id: 'b08-d2',
        title: 'Luyện riêng sức bền ngón trỏ (Mini-Barre)',
        duration: '5 phút',
        description: 'Bấm F-Mini (chặn dây 1 & 2) và chuyển qua lại C ↔ F-Mini trong 1 phút. Nghỉ ngay nếu thấy căng cơ cổ tay.',
      },
      {
        id: 'b08-d3',
        title: 'Tập bài "Let It Be" (C → G → Am → F)',
        duration: '14 phút',
        description: 'Áp dụng F-Mini hoặc F Barre đầy đủ ở tốc độ chậm 65 BPM, chú ý để dây 1 và dây 2 vang rõ tiếng.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Dây 2 và dây 3 bị tịt khi bấm F chặn.',
        fix: 'Đẩy nhẹ ngón trỏ lên cao thêm 2–3mm để khớp nối giữa các đốt ngón không rơi trúng vào dây 2.',
      },
      {
        mistake: 'Cố tập bấm F chặn liên tục 30 phút khiến chuột rút ngón cái.',
        fix: 'Chia nhỏ 3 lần × 3 phút trong ngày. Cơ bàn tay cần thời gian phục hồi và quen dần sau 2–3 tuần.',
      },
    ],
    passCriteria: [
      'Bấm sạch F-Mini và chuyển C ↔ F-Mini đạt ≥ 30 lần/phút.',
      'Bấm được F Barre đầy đủ (tối thiểu 5/6 dây vang trong, dây 6 và dây 1 kêu rõ).',
    ],
  },
  {
    slug: 'bai-09-chat-day-palm-mute-va-sac-thai',
    number: '09',
    phaseId: 3,
    title: 'Kỹ Thuật Chặt Dây (Chuck), Palm Muting & Kiểm Soát Sắc Thái',
    shortTitle: 'Chặt dây & Sắc thái đệm hát',
    subtitle:
      'Biến phần đệm của bạn nghe sống động như có cả bộ trống đi kèm với kỹ thuật đập/chặt dây Acoustic và kiểm soát Dynamic.',
    estimatedWeek: 'Tuần 11 – 12',
    dailyMinutes: 25,
    difficulty: 'Trung cấp sớm',
    objectives: [
      'Thực hiện được tiếng chặt dây percussive (Chuck / Slap) sạch và chắc nhịp vào phách 2 và 4.',
      'Áp dụng Palm Muting (hãm dây bằng cạnh bàn tay phải) để tạo đoạn Verse gọn gàng, trầm ấm.',
      'Biết cách xây dựng cấu trúc Dynamic cho một bài hát: nhỏ nhẹ ở Verse → đẩy lực ở Pre-Chorus → mở bung ở Chorus.',
    ],
    chordIds: ['g', 'd', 'em', 'c'],
    sections: [
      {
        heading: '1. Chặt dây Acoustic (Chuck / Percussive Slap) vào phách 2 & 4',
        paragraphs: [
          'Trong hầu hết nhạc Pop, Funk, Acoustic hiện đại, tiếng trống snare đập mạnh vào phách 2 và phách 4. Khi chơi Guitar một mình, kỹ thuật chặt dây giúp bạn mô phỏng chính tiếng trống snare đó!',
          'Cách làm: khi tay phải quạt xuống ở phách 2 và 4, cạnh bàn tay (phần má ngoài gần ngón út hoặc cạnh ngón cái) đồng thời chạm nhẹ xuống các dây gần ngựa đàn ngay tích tắc phím chạm dây, tạo ra tiếng "chách!" gọn gàng thay vì tiếng dây ngân.',
        ],
        codeBlock: {
          label: 'Mẫu quạt Pop có chặt dây (X = Chặt dây vào phách 2 & 4)',
          content: `Đếm nhịp:   1   &   2   &   3   &   4   &
Mẫu quạt:   D       X   U       U   X   U
Cảm giác:  Bùm    CHÁCH lên    lên CHÁCH lên`,
        },
      },
      {
        heading: '2. Palm Muting (Hãm dây) — Vũ khí cho đoạn Phiên khúc (Verse)',
        paragraphs: [
          'Đặt nhẹ phần cạnh mềm bàn tay phải (chỗ tiếp giáp cổ tay phía ngón út) đè khẽ ngay phía trên lược ngựa đàn (bridge saddle) nơi dây bắt đầu rung. Khi bạn quạt xuống đều các dây trầm, âm thanh sẽ trở nên trầm đục, chắc nịch "bùm-bùm-bùm" cực kỳ cuốn hút.',
        ],
        callout: {
          type: 'tip',
          title: 'Kiểm tra vị trí Palm Mute chuẩn',
          body: 'Nếu đặt tay quá xa ngựa đàn (về phía lỗ thoát âm), dây sẽ bị tắt hẳn không còn cao độ. Hãy dịch tay lùi sát về ngựa đàn cho đến khi bạn nghe thấy nốt nhạc vẫn có cao độ nhưng ngắn gọn và ấm.',
        },
      },
      {
        heading: '3. Nghệ thuật Dynamic — Bí quyết nghe như dân chuyên',
        paragraphs: [
          'Điểm khác biệt lớn nhất giữa người mới tập và tay guitar lâu năm không nằm ở việc bấm hợp âm khó, mà ở Sắc Thái (Dynamics). Nếu cả bài bạn đều quạt to 100% lực từ đầu đến cuối, người nghe sẽ rất nhanh mệt tai. Hãy thử công thức 3 tầng:',
        ],
        bullets: [
          'Verse (Đoạn kể chuyện): Rải dây nhẹ hoặc quạt Palm Mute ở mức âm lượng 40%.',
          'Pre-Chorus (Đoạn dẫn): Quạt đều 8th-note tăng dần lực từ 50% → 80% để tạo cảm giác hồi hộp.',
          'Chorus (Điệp khúc): Mở tay hoàn toàn, quạt mẫu D - D U - U D U hoặc chặt dây đầy năng lượng ở 100%.',
        ],
      },
    ],
    drills: [
      {
        id: 'b09-d1',
        title: 'Luyện riêng tiếng Chặt (X) nhịp chậm 70 BPM',
        duration: '7 phút',
        description: 'Đánh luân phiên phách 1 quạt mở (G) – phách 2 chặt (X) – phách 3 quạt mở – phách 4 chặt (X).',
      },
      {
        id: 'b09-d2',
        title: 'Ghép mẫu D - X U - U X U trên vòng G – D – Em – C',
        duration: '10 phút',
        description: 'Tập chậm ở 75 BPM rồi tăng lên 90 BPM, giữ cổ tay phải nảy tự nhiên.',
      },
      {
        id: 'b09-d3',
        title: 'Thực hành 3 tầng Dynamic với bài "Nàng Thơ" hoặc "Zombie"',
        duration: '8 phút',
        description: 'Chơi 4 ô nhịp Verse thật nhẹ (Palm Mute hoặc rải dây), rồi bùng nổ 4 ô nhịp Chorus quạt mở hết cỡ.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Đập tay quá mạnh vào thùng đàn làm mất nhịp quạt lên ngay sau đó.',
        fix: 'Tiếng chặt đến từ việc áp nhẹ cạnh tay lên DÂY đàn, không cần vỗ rầm vào mặt gỗ.',
      },
      {
        mistake: 'Đánh xong đoạn Palm Mute quên nhấc cạnh tay phải lên khi vào Chorus.',
        fix: 'Luyện phản xạ nhấc cổ tay cách dây 1cm ngay ở phách 1 của đoạn Điệp khúc.',
      },
    ],
    passCriteria: [
      'Quạt đều mẫu D - X U - U X U rõ tiếng chặt ở phách 2 và 4.',
      'Chuyển mượt giữa quạt Palm Mute nhỏ và quạt mở mạnh mà không thay đổi tốc độ BPM.',
    ],
  },

  // ================= PHASE 4 =================
  {
    slug: 'bai-10-power-chords-va-legato',
    number: '10',
    phaseId: 4,
    title: 'Power Chords & Kỹ Thuật Legato (Hammer-On, Pull-Off, Slide)',
    shortTitle: 'Power Chords & Legato',
    subtitle:
      'Giải phóng bàn tay khỏi 3 ngăn đầu cần đàn! Làm chủ hợp âm 5 (Power Chords) di chuyển tự do và tô điểm câu đàn bằng Hammer-on, Pull-off, Slide.',
    estimatedWeek: 'Tuần 13',
    dailyMinutes: 25,
    difficulty: 'Tự do',
    objectives: [
      'Nắm thế tay Power Chord (hợp âm 5) trên dây 6 và dây 5 để chơi mọi điệu Rock/Pop-Punk.',
      'Thực hiện mượt mà 3 kỹ thuật diễn cảm cốt lõi: Hammer-On (h), Pull-Off (p) và Slide (/).',
      'Biết cách chèn Hammer-On tinh tế vào ngay các hợp âm mở (C, G, Am, D) để câu đệm sinh động hơn.',
    ],
    chordIds: ['a7', 'em', 'g', 'c'],
    sections: [
      {
        heading: '1. Power Chords (Hợp âm 5) — 1 thế tay chơi khắp cần đàn',
        paragraphs: [
          'Power Chord chỉ gồm 2 nốt chính: nốt Chủ âm (Root) và nốt Bậc 5 (Fifth) — thường thêm nốt Quãng 8 cho dày tiếng. Vì không chứa bậc 3 nên Power Chord không phân biệt Trưởng hay Thứ, cực kỳ mạnh mẽ và dễ dịch chuyển dọc cần đàn.',
          'Thế tay: Ngón 1 bấm dây 6 (hoặc 5) ở bất kỳ ngăn nào, Ngón 3 bấm dây ngay bên dưới cách lên 2 ngăn (và tùy chọn Ngón 4 bấm dây dưới nữa cùng ngăn ngón 3). Nhớ để bụng ngón 1 chạm hờ làm tắt các dây mảnh bên dưới.',
        ],
        codeBlock: {
          label: 'Vòng Power Chords "Zombie" (E5 → C5 → G5 → F#5)',
          content: `     E5          C5          G5          F#5
e|---------------------------------------------|
B|---------------------------------------------|
G|---------------5-----------------------------|
D|---2-----------5-----------5-----------4-----|
A|---2-----------3-----------5-----------4-----|
E|---0-----------------------3-----------2-----|`,
        },
      },
      {
        heading: '2. Hammer-On (h), Pull-Off (p) và Slide (/)',
        paragraphs: [
          'Đây là 3 kỹ thuật tạo nên "chất người" trong tiếng đàn Guitar, giúp giai điệu liền lạc như giọng hát:',
        ],
        bullets: [
          'Hammer-On (h — Đập ngón): Gảy 1 nốt rồi dùng ngón tay trái khác gõ dứt khoát như búa nhỏ xuống ngăn cao hơn trên cùng dây đó mà không cần tay phải gảy lại.',
          'Pull-Off (p — Búng dây): Ngược lại, đặt sẵn cả 2 ngón, gảy nốt cao hơn rồi kéo nhẹ ngón trên móc nhẹ xuống dưới (không phải nhấc thẳng lên!) để nốt thấp hơn tự vang lên rõ ràng.',
          'Slide (/ hoặc \\ — Trượt): Gảy nốt đầu rồi giữ nguyên lực bấm trượt dọc theo dây đến ngăn đích.',
        ],
        codeBlock: {
          label: 'Câu trang trí Acoustic cực đẹp bằng Hammer-On (kiểu "Wish You Were Here")',
          content: `e|------------------------------------|
B|------------------------------------|
G|----------------0-------------------|
D|---------0h2--------2p0-------------|
A|----0h2-------------------2---0-----|
E|-3--------------------------------3-|
   (Nhấn dứt khoát tại ký hiệu h và móc nhẹ tại p)`,
        },
      },
    ],
    drills: [
      {
        id: 'b10-d1',
        title: 'Luyện Power Chords dọc dây 6 (G5 → A5 → B5 → C5)',
        duration: '7 phút',
        description: 'Giữ nguyên khoảng cách hình khung ngón 1–3 khi trượt giữa ngăn 3, 5, 7, 8, kết hợp Palm Muting.',
      },
      {
        id: 'b10-d2',
        title: 'Luyện Hammer-On & Pull-Off từng cặp ngón',
        duration: '8 phút',
        description: 'Tập 0h2, 2p0 rồi 5h7, 7p5 trên dây 3 và dây 2 sao cho âm lượng nốt thứ 2 vang ngang bằng nốt gảy đầu tiên.',
      },
      {
        id: 'b10-d3',
        title: 'Trang trí hợp âm mở Am và C bằng Hammer-On',
        duration: '10 phút',
        description: 'Khi bấm C hoặc Am, thử nhấc ngón 2 (dây 4 ngăn 2) rồi đập Hammer-on xuống trong lúc đang quạt đệm.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Khi làm Pull-Off chỉ nhấc thẳng ngón tay lên khiến nốt sau gần như không kêu.',
        fix: 'Hơi gẩy móc nhẹ ngón tay xuống phía sàn nhà khi rời khỏi dây — giống như tay trái đang tự gảy dây vậy.',
      },
      {
        mistake: 'Khi trượt Slide nhả lực bấm quá sớm làm tiếng đứt quãng giữa đường.',
        fix: 'Duy trì lực ép ổn định trong suốt quãng trượt từ ngăn xuất phát tới ngăn đích.',
      },
    ],
    passCriteria: [
      'Chơi sạch vòng Power Chords không bị vang lẫn các dây mảnh bên dưới.',
      'Đánh rõ ràng câu TAB 0h2 – 2p0 và tự chèn được Hammer-On vào hợp âm C/Am khi đệm hát.',
    ],
  },
  {
    slug: 'bai-11-am-giai-pentatonic-va-solo',
    number: '11',
    phaseId: 4,
    title: 'Âm Giai Pentatonic Thứ & Bước Đầu Tự Phiêu Solo',
    shortTitle: 'Scale Pentatonic & Solo',
    subtitle:
      'Bước vào thế giới Lead Guitar! Học thế tay Box 1 của Âm giai La Thứ Ngũ Cung (Am Pentatonic) — bản đồ của 90% câu solo Rock, Blues và Pop.',
    estimatedWeek: 'Tuần 14',
    dailyMinutes: 25,
    difficulty: 'Tự do',
    objectives: [
      'Thuộc lòng sơ đồ thế tay Box 1 của âm giai Am Pentatonic (ngăn 5–8).',
      'Áp dụng kỹ thuật Alternate Picking (gảy xuống – lên xen kẽ đều đặn) để tăng tốc độ chạy ngón.',
      'Biết cách tự sáng tạo câu giai điệu ngắn (Licks) có điểm dừng nghỉ trên nền nhạc Backing Track tông Am.',
    ],
    chordIds: ['am', 'dm', 'em'],
    sections: [
      {
        heading: '1. Bản đồ Am Pentatonic — Box 1 (Ngăn 5 đến Ngăn 8)',
        paragraphs: [
          'Pentatonic nghĩa là âm giai 5 nốt (ngũ cung): trong tông Am gồm 5 nốt A - C - D - E - G. Điểm tuyệt vời của âm giai này là gần như KHÔNG CÓ nốt nào bị "chỏi tai" khi bạn chơi trên nền nhạc tông La thứ (Am) hoặc Đô trưởng (C)!',
          'Quy tắc xếp ngón cực kỳ logic: Ngón 1 phụ trách tất cả nốt ở ngăn 5, Ngón 3 bấm ngăn 7, Ngón 4 (ngón út) bấm ngăn 8.',
        ],
        codeBlock: {
          label: 'TAB Âm giai Am Pentatonic (Box 1) — Đánh xuôi từ dây 6 xuống dây 1 rồi ngược lại',
          content: `e|-----------------------------------------5--8--|
B|----------------------------------5--8---------|
G|---------------------------5--7----------------|
D|--------------------5--7-----------------------|
A|-------------5--7------------------------------|
E|------5--8-------------------------------------|
Ngón:   1  4   1  3   1  3   1  3   1  4   1  4
(Các nốt Chủ âm A nằm ở: Dây 6 ngăn 5, Dây 4 ngăn 7, Dây 1 ngăn 5)`,
        },
      },
      {
        heading: '2. Kỹ thuật Alternate Picking (Gảy Xuống – Lên xen kẽ)',
        paragraphs: [
          'Khi chạy nốt đơn, đừng chỉ gảy xuống liên tục. Hãy tập nguyên tắc Down – Up – Down – Up xen kẽ đều đặn. Cách này giúp giảm một nửa quãng đường di chuyển của tay phải và giữ nhịp cực kỳ chính xác.',
        ],
      },
      {
        heading: '3. Bí quyết tập "phiêu" (Improvisation) không bị nghe như bài tập chạy ngón',
        paragraphs: [
          'Rất nhiều người thuộc âm giai nhưng khi bật nhạc nền lại chỉ đánh lên xuống đều tăm tắp nghe rất máy móc. Để tạo ra ÂM NHẠC thực thụ, hãy thử 3 mẹo nhỏ sau:',
        ],
        bullets: [
          'Chỉ chọn 3–4 nốt trên dây 3 và dây 2 trước (ngăn 5, 7, 8) để tập tạo câu ngắn như đang nói chuyện.',
          'Chừa khoảng thở (Rest)! Giữa các câu solo hãy nghỉ 2–3 phách như ca sĩ lấy hơi.',
          'Kết thúc câu ở nốt Chủ âm A (dây 4 ngăn 7 hoặc dây 1 ngăn 5) và thêm một cú Slide hoặc Hammer-On.',
        ],
      },
    ],
    drills: [
      {
        id: 'b11-d1',
        title: 'Chạy xuôi – ngược Am Pentatonic với Alternate Picking',
        duration: '8 phút',
        description: 'Bật Metronome 70 BPM (1 nốt = 1 tiếng tách), đánh xuôi từ dây 6 xuống dây 1 rồi đi ngược lên, đảm bảo luân phiên Xuống – Lên.',
      },
      {
        id: 'b11-d2',
        title: 'Luyện 3 câu Lick ngắn kết hợp Hammer-On & Slide',
        duration: '7 phút',
        description: 'Thử câu: Dây 3 (5h7) → Dây 2 (5) → Dây 3 (7 → 5) → Dây 4 (7 ngân dài).',
      },
      {
        id: 'b11-d3',
        title: 'Tự phiêu trên YouTube "Am Slow Backing Track"',
        duration: '10 phút',
        description: 'Tìm một backing track tông Am chậm trên YouTube và tự do tạo giai điệu của riêng bạn bằng Box 1!',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Né không dùng ngón út (ngón 4) mà cố vươn ngón áp út sang ngăn 8.',
        fix: 'Dùng đúng ngón 4 ở ngăn 8 ngay từ ngày đầu — ngón út sẽ khỏe lên rất nhanh chỉ sau 10 ngày.',
      },
      {
        mistake: 'Đánh quá nhiều nốt liên tục không có điểm dừng.',
        fix: 'Hãy tưởng tượng bạn đang huýt sáo một giai điệu: ngắn gọn, có nhấn nhá và có khoảng lặng.',
      },
    ],
    passCriteria: [
      'Thuộc lòng sơ đồ Am Pentatonic Box 1 không cần nhìn giấy.',
      'Chạy xuôi và ngược đều nhịp với Alternate Picking ở 80 BPM.',
      'Tự chơi được ít nhất 3 câu giai điệu đơn giản trên nền vòng Am – F – C – G.',
    ],
  },
  {
    slug: 'bai-12-nhac-ly-thuc-chien-va-dem-hat',
    number: '12',
    phaseId: 4,
    title: 'Nhạc Lý Thực Chiến: Bộ Hợp Âm Trong Tông & Tự Tin Vừa Đàn Vừa Hát',
    shortTitle: 'Nhạc lý tông & Tự đệm hát',
    subtitle:
      'Mảnh ghép cuối cùng biến bạn từ "người tập bấm hợp âm" thành "người chơi nhạc độc lập": hiểu vòng hợp âm trong tông, bắt đầu hợp âm chặn Bm và vừa đàn vừa hát khớp nhịp.',
    estimatedWeek: 'Tuần 15 – 16',
    dailyMinutes: 25,
    difficulty: 'Tự do',
    objectives: [
      'Nắm vững quy luật 6 hợp âm đi cùng nhau trong 2 tông phổ biến nhất: Đô trưởng / La thứ (C/Am) và Sol trưởng / Mi thứ (G/Em).',
      'Nhận diện các vòng hợp âm "kinh điển" (Canon, Vòng 4 hợp âm Pop, Vòng Ballad thứ) để tự mò hợp âm bằng tai.',
      'Nắm quy trình 4 bước giúp vừa đàn vừa hát mượt mà không bị quên lời hoặc rối tay.',
      'Xây dựng kế hoạch luyện tập dài hạn sau khi tốt nghiệp khóa Beginner.',
    ],
    chordIds: ['bm', 'g7', 'd7', 'c'],
    sections: [
      {
        heading: '1. Bảng "Gia Đình Hợp Âm" (Chords in a Key) — Học 1 lần dùng cả đời',
        paragraphs: [
          'Bạn có bao giờ thắc mắc vì sao bài hát nào tông C cũng quanh quẩn C, Dm, Em, F, G, Am chứ không tự nhiên nhảy sang F#m? Bởi vì mỗi tông nhạc đều có một "gia đình" gồm 6 hợp âm chính hòa hợp tuyệt đối với nhau theo công thức bậc: I (Trưởng) – ii (Thứ) – iii (Thứ) – IV (Trưởng) – V (Trưởng) – vi (Thứ).',
        ],
        codeBlock: {
          label: 'Hai bộ tông bạn sẽ dùng cho 85% các bài hát (kết hợp Capo để đổi mọi tông)',
          content: `Bậc:                 I      ii     iii    IV     V      vi
-------------------------------------------------------------
Tông C / Am:         C      Dm     Em     F      G      Am
Tông G / Em:         G      Am     Bm     C      D      Em

Các vòng hợp âm huyền thoại:
• Pop 4 hợp âm (I - V - vi - IV):     C → G → Am → F   (hoặc G → D → Em → C)
• Ballad thứ (vi - IV - I - V):       Am → F → C → G   (hoặc Em → C → G → D)
• Canon bất hủ:                       C → G → Am → Em → F → C → Dm → G`,
        },
        callout: {
          type: 'theory',
          title: 'Bí quyết dùng bảng này để tự "mò" bài hát bằng tai',
          body: 'Khi nghe một bài hát yêu thích, hãy tìm hợp âm kết thúc câu nghe "êm và trọn vẹn nhất" (đó là bậc I hoặc vi). Sau đó thử lần lượt 5 hợp âm còn lại trong cùng gia đình — bạn sẽ đoán đúng tới 90% bài nhạc Pop mà không cần lên mạng tra hợp âm!',
        },
      },
      {
        heading: '2. Làm sao để vừa đàn vừa hát không bị "đơ" tay?',
        paragraphs: [
          'Bộ não của chúng ta không thể tập trung có ý thức vào hai việc khó cùng lúc. Vì vậy, bí quyết vừa đàn vừa hát là đưa tay phải + tay trái về chế độ "lái tự động" trước khi mở miệng hát:',
        ],
        bullets: [
          'Bước 1: Đệm bài hát từ đầu đến cuối với chỉ 1 quạt xuống ở mỗi lần đổi hợp âm, vừa quạt vừa hát chậm rãi để biết chính xác chữ nào rơi vào lúc đổi hợp âm.',
          'Bước 2: Luyện mẫu quạt của bài trong 3 phút đến khi bạn có thể vừa quạt vừa nói chuyện bình thường (chứng tỏ tay phải đã tự động).',
          'Bước 3: Hát ngân nga giai điệu ("la la la") khớp với mẫu quạt trước khi ghép lời thật.',
          'Bước 4: Đánh chậm hơn tốc độ gốc 15% rồi mới tăng dần về tốc độ chuẩn.',
        ],
      },
      {
        heading: '3. Lộ trình tiếp theo sau khi tốt nghiệp khóa Beginner',
        paragraphs: [
          'Chúc mừng bạn đã đi hết 16 tuần nền tảng! Từ đây, cánh cửa Guitar rộng mở theo 3 hướng để bạn tự chọn phong cách yêu thích:',
        ],
        bullets: [
          'Hướng Đệm hát Acoustic nâng cao: Học thêm hợp âm màu (sus2, sus4, add9, maj7), hợp âm chặn dáng A (Bm, Cm, C#m) và các điệu nâng cao (Bossa Nova, Funk, Ballad hiện đại).',
          'Hướng Fingerstyle Solo: Tập kết hợp vừa đánh giai điệu vừa giữ nhịp Bass và kỹ thuật gõ thùng (Percussive Fingerstyle).',
          'Hướng Lead & Electric Guitar: Học đủ 5 thế tay Pentatonic, hệ thống CAGED toàn cần đàn, Bending, Vibrato và cảm âm solo.',
        ],
      },
    ],
    drills: [
      {
        id: 'b12-d1',
        title: 'Luyện chuyển hợp âm chặn Bm trong tông G',
        duration: '8 phút',
        description: 'Tập vòng G → D → Em → Bm → C → G → Am → D chậm ở 65 BPM.',
      },
      {
        id: 'b12-d2',
        title: 'Thử thách "Tự mò 1 đoạn điệp khúc"',
        duration: '7 phút',
        description: 'Bật 1 bài V-Pop nhẹ bạn thích, thử xác định nó thuộc gia đình C/Am hay G/Em và tìm ra 4 hợp âm điệp khúc.',
      },
      {
        id: 'b12-d3',
        title: 'Quay video tự kiểm tra (Graduation Song)',
        duration: '10 phút',
        description: 'Chọn 1 bài hát bạn yêu thích nhất (ví dụ "Nàng Thơ", "Đi Về Nhà" hoặc "Có Chàng Trai Viết Lên Cây"), vừa đàn vừa hát trọn bài và quay lại để lắng nghe sự tiến bộ của chính mình!',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Cố ghép điệu quạt phức tạp ngay lần đầu tiên thử vừa đàn vừa hát.',
        fix: 'Luôn đi từ Bước 1 (chỉ quạt 1 nhát ở mỗi chỗ đổi hợp âm) để não khóa vị trí chữ hát khớp với hợp âm trước.',
      },
      {
        mistake: 'Bỏ qua việc tự quay video/ghi âm lại khi tập.',
        fix: 'Ghi âm bằng điện thoại giúp bạn nghe cực rõ lỗi nhịp hoặc dây rè mà lúc đang tập trung bấm bạn không nhận ra.',
      },
    ],
    passCriteria: [
      'Thuộc lòng bộ 6 hợp âm trong tông C/Am và G/Em.',
      'Chơi trọn vẹn ít nhất 3 bài hát từ đầu đến cuối đúng nhịp (có thể kèm hát hoặc chơi cùng bản gốc).',
    ],
  },
];

export function getLessonsByPhase(phaseId: number): Lesson[] {
  return LESSONS.filter((l) => l.phaseId === phaseId);
}

export function getLessonBySlug(slug: string): Lesson | undefined {
  return LESSONS.find((l) => l.slug === slug);
}

export function getAdjacentLessons(slug: string): { prev?: Lesson; next?: Lesson } {
  const index = LESSONS.findIndex((l) => l.slug === slug);
  return {
    prev: index > 0 ? LESSONS[index - 1] : undefined,
    next: index >= 0 && index < LESSONS.length - 1 ? LESSONS[index + 1] : undefined,
  };
}
