// Concise contextual onboarding tour steps shown ONCE per tab (each body < 120 chars)

export const TOUR_STEPS = {
  learn: [
    {
      id: 'learn-mode',
      target: 'display-mode',
      title: 'Chọn cách hiện chữ',
      body: 'Gạt nhanh giữa Chỉ Romaji, Song song hoặc Thuần Nhật trên toàn bộ ứng dụng.'
    },
    {
      id: 'learn-node',
      target: 'first-lesson',
      title: 'Học theo lộ trình',
      body: 'Bấm nút bài học để vào học nhanh. Hoàn thành đủ 3 bài sẽ mở rương báu +50 XP!'
    },
    {
      id: 'learn-cheat',
      target: 'cheat-sheet-btn',
      title: 'Phao giao tiếp 30s',
      body: 'Cần tra gấp câu sinh tồn, trợ từ hay từ đệm? Bấm nút phao cứu sinh này nhé!'
    }
  ],
  conversation: [
    {
      id: 'conv-missions',
      target: 'conv-missions',
      title: '3 Nhiệm vụ giao tiếp',
      body: 'Đi qua đúng các lượt thoại để tích xanh cả 3 mục tiêu và nhận thưởng +30 XP.'
    },
    {
      id: 'conv-sub',
      target: 'conv-subtitles',
      title: 'Bật/tắt phụ đề TV',
      body: 'Ẩn phụ đề tiếng Việt khi muốn rèn phản xạ nghe tự nhiên như người bản xứ.'
    },
    {
      id: 'conv-mic',
      target: 'conv-mic-area',
      title: 'Mic Pro & Yên lặng',
      body: 'Ghi âm so sánh giọng mẫu hoặc bấm "Không tiện nói?" để ghép câu yên lặng.'
    }
  ],
  review: [
    {
      id: 'rev-match',
      target: 'match-madness',
      title: 'Ghép đôi phản xạ',
      body: 'Chơi ghép 5 cặp Nhật–Việt tốc độ cao để rèn phản xạ và săn điểm kỷ lục 60s!'
    },
    {
      id: 'rev-srs',
      target: 'srs-levels',
      title: '5 cấp độ trí nhớ',
      body: 'Câu làm sai tự vào Sổ lỗi sai. Ôn đúng Thời điểm vàng để lên Cấp 5 đã thuộc.'
    }
  ],
  kana: [
    {
      id: 'kana-script',
      target: 'kana-script-switch',
      title: 'Đổi bảng chữ cái',
      body: 'Chuyển nhanh giữa 46 chữ Hiragana và 46 chữ Katakana kèm mẹo gợi nhớ Việt.'
    },
    {
      id: 'kana-canvas',
      target: 'kana-canvas',
      title: 'Tập viết mượt tay',
      body: 'Tô nét trực tiếp trên ô chữ mẫu bằng chuột hoặc ngón tay và bấm loa nghe âm.'
    }
  ]
};
