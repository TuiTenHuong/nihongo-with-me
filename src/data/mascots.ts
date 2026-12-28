// Extensible mascot companion configuration for MochiGo.
// To add a new companion later: drop 1 (or 4) transparent PNG(s) into `public/mascot/`
// and append 1 entry to MASCOTS. Missing emotion sprites gracefully fall back to `images.idle`.

export type MascotState =
  | 'idle'
  | 'happy'
  | 'combo'
  | 'encourage'
  | 'celebrate'
  | 'tap';

export interface MascotImages {
  idle: string;
  happy?: string;
  encourage?: string;
  celebrate?: string;
}

export interface MascotConfig {
  id: string;
  name: string;
  shortName: string;
  title: string;
  image: string; // legacy alias for images.idle
  images: MascotImages;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  previewQuote: string;
  quotes: Record<MascotState, string[]>;
}

export const MASCOTS: MascotConfig[] = [
  {
    id: 'raiden',
    name: 'Raiden Shogun',
    shortName: 'Raiden',
    title: 'Lôi Thần Inazuma • Mê Dango',
    image: '/mascot/raiden.png',
    images: {
      idle: '/mascot/raiden.png',
      happy: '/mascot/raiden-happy.png',
      encourage: '/mascot/raiden-encourage.png',
      celebrate: '/mascot/raiden-celebrate.png'
    },
    accentColor: '#8B5CF6',
    accentBg: '#F5F3FF',
    accentBorder: '#C4B5FD',
    accentText: '#5B21B6',
    previewQuote: 'Sugoi! Xứng đáng nhận một xiên Dango!',
    quotes: {
      idle: [
        'Từng bước một, sự kiên trì là vĩnh cửu.',
        'Hôm nay nhớ luyện nghe 1 câu ngắn nhé.'
      ],
      happy: [
        'Tuyệt lắm! Xứng đáng nhận một xiên Dango!',
        'Sugoi! Giọng đọc rõ ràng và điềm tĩnh lắm.',
        'Rất chuẩn xác. Inazuma tự hào về bạn!'
      ],
      combo: [
        'Subarashii! Chuỗi đúng sắc như một tia sét!',
        'Không thể ngăn cản! Thêm 2 xiên Dango thưởng cho bạn!'
      ],
      encourage: [
        'Đừng vội, hít thở sâu rồi thử lại nào.',
        'Daijoubu! Sai một lần để nhớ lâu gấp đôi.',
        'Cứ chậm rãi nghe 0.75x nhé, ta đợi bạn.'
      ],
      celebrate: [
        'Otsukaresama! Một buổi học thật viên mãn.',
        'Tuyệt vời! Năng lực tiếng Nhật của bạn đang thăng hoa.'
      ],
      tap: [
        'Dango Sữa ngon lắm, học xong nhớ nghỉ ngơi nhé!',
        'Ganbatte! Tiếng Nhật thực ra rất dịu dàng.',
        'Nghe ta đọc chậm lại nào: "Yoroshiku ne".',
        'Khi mệt cứ nhấm nháp trà ấm rồi quay lại.'
      ]
    }
  },
  {
    id: 'hutao',
    name: 'Hu Tao',
    shortName: 'Hu Tao',
    title: 'Đường chủ Vãng Sinh Đường • Tinh nghịch',
    image: '/mascot/hutao.png',
    images: {
      idle: '/mascot/hutao.png',
      happy: '/mascot/hutao-happy.png',
      encourage: '/mascot/hutao-encourage.png',
      celebrate: '/mascot/hutao-celebrate.png'
    },
    accentColor: '#F97316',
    accentBg: '#FFF7ED',
    accentBorder: '#FDBA74',
    accentText: '#9A3412',
    previewQuote: 'Yahoo! Đỉnh quá đi mất, đúng chuẩn luôn!',
    quotes: {
      idle: [
        'Boo~ Sẵn sàng chinh phục câu mới chưa?',
        'Vừa học vừa chơi mới nhớ dai nha!'
      ],
      happy: [
        'Yahoo! Đỉnh quá đi mất, đúng chuẩn luôn!',
        'Yatta! Bạn nhanh trí như bướm lửa vậy!',
        'Chuẩn không cần chỉnh! Hi-ya~'
      ],
      combo: [
        'Oya oya! Combo cháy quá đi mất!',
        'Bái phục! Bé ma cũng phải vỗ tay rần rần nè!'
      ],
      encourage: [
        'Úi chà, suýt chút nữa thôi, đừng để bị đánh lừa nha!',
        'Đừng lo, thử lại phát nữa là trúng phóc!',
        'Mỗi lỗi sai chỉ là một bước đà nhảy cao thôi~'
      ],
      celebrate: [
        'Waaa! Xong bài rồi, quẩy nhẹ ăn mừng thôi!',
        'Omedetou! Bạn siêu đỉnh luôn đó!'
      ],
      tap: [
        'Này này, tập trung nghe mẫu 0.75x đi nào~',
        'Hilichurl còn chưa thuộc được câu này đâu, bạn giỏi đó!',
        'Chạm nhẹ thôi nha, bé ma đang ngủ gật đó~',
        'Gọi mình là Hu Tao-sensei đi nào! Ehehe!'
      ]
    }
  },
  {
    id: 'furina',
    name: 'Furina',
    shortName: 'Furina',
    title: 'Ngôi sao sân khấu Fontaine',
    image: '/mascot/furina.png',
    images: {
      idle: '/mascot/furina.png',
      happy: '/mascot/furina-happy.png',
      encourage: '/mascot/furina-encourage.png',
      celebrate: '/mascot/furina-celebrate.png'
    },
    accentColor: '#0EA5E9',
    accentBg: '#EEF9FF',
    accentBorder: '#7DD3FC',
    accentText: '#0369A1',
    previewQuote: 'Tuyệt tác! Một màn trình diễn không thể chê!',
    quotes: {
      idle: [
        'Ánh đèn sân khấu đã bật! Tỏa sáng nào!',
        'Sẵn sàng đọc to như ngôi sao chính chưa?'
      ],
      happy: [
        'Tuyệt tác! Một màn trình diễn không thể chê!',
        'Bravo! Khán giả đang đứng dậy vỗ tay rồi!',
        'Sasuga! Quá thanh lịch và chuẩn xác!'
      ],
      combo: [
        'Encore! Encore! Chuỗi Combo huy hoàng quá!',
        'Cả nhà hát Fontaine đang gọi tên bạn đấy!'
      ],
      encourage: [
        'Hừm, chỉ là một lỗi nhỏ trên sân khấu thôi, diễn lại nào!',
        'Ngôi sao nào cũng cần tập dượt. Thử lại nhé!',
        'Hít một hơi thật sâu, lần tới chắc chắn hoàn hảo!'
      ],
      celebrate: [
        'Cú hạ màn ngoạn mục! Bạn thật sự tỏa sáng!',
        'Otsukaresama! Buổi diễn hôm nay xứng đáng 10 điểm!'
      ],
      tap: [
        'Nhớ giữ ngữ điệu lên xuống mềm mại như sóng nước nhé!',
        'Mỗi ngày luyện 5 phút là đủ chinh phục cả sân khấu!',
        'Thưởng cho ta bánh ngọt đi, còn bạn thì nhận XP nha!',
        'Đừng ngại mở Mic — giọng của bạn rất có hồn đó!'
      ]
    }
  }
];

export const DEFAULT_MASCOT_ID = 'raiden';

export function getMascotById(id?: string | null): MascotConfig {
  if (!id) return MASCOTS[0];
  return MASCOTS.find((m) => m.id === id) || MASCOTS[0];
}

export function getMascotImage(mascot: MascotConfig, state: MascotState = 'idle'): string {
  const imgs = mascot.images || { idle: mascot.image };
  if (state === 'happy') return imgs.happy || imgs.idle || mascot.image;
  if (state === 'encourage') return imgs.encourage || imgs.idle || mascot.image;
  if (state === 'combo' || state === 'celebrate') {
    return imgs.celebrate || imgs.happy || imgs.idle || mascot.image;
  }
  return imgs.idle || mascot.image;
}

const preloadedUrls = new Set<string>();

export function preloadMascotImages(mascot?: MascotConfig | null): void {
  if (typeof window === 'undefined' || !mascot) return;
  const urls = [
    mascot.images?.idle,
    mascot.images?.happy,
    mascot.images?.encourage,
    mascot.images?.celebrate,
    mascot.image
  ].filter((u): u is string => Boolean(u));

  for (const url of urls) {
    if (preloadedUrls.has(url)) continue;
    preloadedUrls.add(url);
    const img = new window.Image();
    img.decoding = 'async';
    img.src = url;
  }
}

export function pickMascotQuote(
  mascot: MascotConfig,
  state: MascotState,
  previousQuote = ''
): string {
  const list = mascot.quotes[state] || mascot.quotes.tap || mascot.quotes.idle;
  if (!list.length) return '';
  if (list.length === 1) return list[0];
  const filtered = list.filter((q) => q !== previousQuote);
  const pool = filtered.length > 0 ? filtered : list;
  return pool[Math.floor(Math.random() * pool.length)];
}
