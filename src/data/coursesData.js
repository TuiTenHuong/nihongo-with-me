export const COURSES_DATA = [
  {
    id: 'comm-zero',
    title: 'Giao tiếp thực chiến',
    shortTitle: 'Giao tiếp thực chiến',
    subtitle: 'Từ 0 đến Nâng cao (30 bài)',
    badge: 'Khóa mặc định',
    emoji: '🗣️',
    description:
      'Lộ trình 30 bài thực chiến từ con số 0 đến môi trường công việc tại Nhật. Ưu tiên nghe – nói – phản xạ tự nhiên trước mặt chữ!',
    totalParts: 5,
    targetTab: 'learn',
    parts: [
      {
        number: 1,
        title: 'Sinh tồn & Chào hỏi',
        subtitle: 'Chào hỏi, Cảm ơn/Xin lỗi, Nhờ khẩn cấp, Làm quen, Số & Giờ, Đồng ý/Từ chối',
        unlockedByDefault: true,
        guideTip:
          "Ở Nhật, 'Sumimasen' là câu thần chú đa năng nhất: vừa là xin lỗi nhẹ, vừa là gọi nhân viên, vừa là lời mở đầu lịch sự khi muốn hỏi đường hay nhờ vả.",
        lessonIds: ['p1-l1', 'p1-l2', 'p1-l3', 'p1-l4', 'p1-l5', 'p1-l6']
      },
      {
        number: 2,
        title: 'Ăn uống & Mua sắm',
        subtitle: 'Gọi món, Yêu cầu riêng, Hỏi giá/Tính tiền, Konbini, Đi tàu, Xử lý sự cố',
        unlockedByDefault: true,
        guideTip:
          "Khi vào quán ăn ở Nhật, chỉ tay vào hình trên menu và nói 'Kore o kudasai' là bạn gọi được món chuẩn xác. Muốn bỏ nguyên liệu gì chỉ cần gắn '[Tên món] + nuki de onegaishimasu'.",
        lessonIds: ['p2-l1', 'p2-l2', 'p2-l3', 'p2-l4', 'p2-l5', 'p2-l6']
      },
      {
        number: 3,
        title: 'Đời sống & Kết bạn',
        subtitle: 'Sở thích/Quê quán, Cuối tuần, Hẹn đi chơi, Khen ngợi, Sức khỏe, Giữ liên lạc',
        unlockedByDefault: false,
        guideTip:
          'Người Nhật rất thích bắt chuyện nhẹ nhàng qua thời tiết, đồ ăn hoặc lời khen tinh tế trước khi xin trao đổi LINE kết bạn.',
        lessonIds: ['p3-l1', 'p3-l2', 'p3-l3', 'p3-l4', 'p3-l5', 'p3-l6']
      },
      {
        number: 4,
        title: 'Văn nói tự nhiên vs Lịch sự',
        subtitle: 'Thể ngắn bạn bè, Từ đệm Aizuchi, Cảm xúc, Lời khuyên, Nhắn tin, Văn nói trẻ',
        unlockedByDefault: false,
        guideTip:
          "Thêm các từ đệm (Aizuchi) như 'Eeto', 'Sokka', 'Naruhodo', 'Yappari' đúng nhịp sẽ giúp tiếng Nhật của bạn nghe tự nhiên và truyền cảm hơn hẳn.",
        lessonIds: ['p4-l1', 'p4-l2', 'p4-l3', 'p4-l4', 'p4-l5', 'p4-l6']
      },
      {
        number: 5,
        title: 'Giao tiếp nâng cao & Công việc',
        subtitle: 'Hou-Ren-Sou, Xin phép/Hỏi lại, Nêu ý kiến, Phản biện khéo, Sự cố, Kế hoạch tương lai',
        unlockedByDefault: false,
        guideTip:
          "Trong môi trường công sở Nhật, nguyên tắc vàng là Hou-Ren-Sou (Báo cáo – Liên lạc – Thảo luận) và luôn làm mềm ý kiến phản biện bằng 'Ossharu toori desu ga...' hoặc 'Chotto muzukashii kamoshiremasen'.",
        lessonIds: ['p5-l1', 'p5-l2', 'p5-l3', 'p5-l4', 'p5-l5', 'p5-l6']
      }
    ]
  },
  {
    id: 'hiragana',
    title: 'Bảng chữ cái Hiragana',
    shortTitle: 'Hiragana (46 chữ)',
    subtitle: '3–5 chữ/bài • Mnemonics Việt',
    badge: 'Khóa phụ • Chữ mềm',
    emoji: '🌸',
    description:
      'Trọn bộ 46 chữ Hiragana cơ bản chia nhóm 3–5 chữ/bài kèm hình gợi nhớ tiếng Việt dễ thuộc và từ giao tiếp quen thuộc.',
    totalParts: 4,
    targetTab: 'learn',
    parts: []
  },
  {
    id: 'katakana',
    title: 'Bảng chữ cái Katakana',
    shortTitle: 'Katakana (46 chữ)',
    subtitle: '3–5 chữ/bài • Từ mượn thực tế',
    badge: 'Khóa phụ • Từ mượn',
    emoji: '🍜',
    description:
      'Trọn bộ 46 chữ Katakana cơ bản chia nhóm 3–5 chữ/bài kèm mẹo hình ảnh tiếng Việt và các từ mượn tiếng Anh gặp hằng ngày.',
    totalParts: 4,
    targetTab: 'learn',
    parts: []
  }
];

export default COURSES_DATA;
