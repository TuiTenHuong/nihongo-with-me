import { PART3_LESSONS_A } from './part3a.js';
import { PART3_LESSONS_B } from './part3b.js';

export default {
  partNumber: 3,
  title: "Đời sống & Kết bạn",
  jumpQuiz: [
    {
      id: "p3-jq1",
      type: "situation",
      prompt: "Trò chuyện hợp gu với một người bạn Nhật mới quen, bạn muốn rủ hôm nào đó hai người cùng đi ăn một bữa:",
      mascotMood: "cheer",
      options: [
        {
          id: "a",
          romaji: "Ie de yukkuri yasumimashita",
          ja: "家でゆっくり休みました",
          vi: "Tôi đã nghỉ ngơi thư thả ở nhà"
        },
        {
          id: "b",
          romaji: "Kondo issho ni gohan ni ikimasen ka",
          ja: "今度一緒にご飯に行きませんか",
          vi: "Hôm nào cùng đi ăn nhé?"
        },
        {
          id: "c",
          romaji: "Sukoshi kaze o hikimashita",
          ja: "少し風邪をひきました",
          vi: "Tôi hơi bị cảm một chút"
        }
      ],
      correctId: "b",
      explanation: "'Kondo issho ni gohan ni ikimasen ka' là lời rủ đi ăn lịch sự, tự nhiên đúng chuẩn người Nhật."
    },
    {
      id: "p3-jq2",
      type: "listening",
      prompt: "Nghe câu hỏi thăm sức khỏe / đời sống và chọn nghĩa đúng:",
      audioText: "お大事にしてください",
      displayRef: {
        romaji: "Odaiji ni shite kudasai",
        ja: "お大事にしてください"
      },
      options: [
        { id: "a", label: "Sở thích của tôi là du lịch" },
        { id: "b", label: "Thứ Bảy bạn có rảnh không?" },
        { id: "c", label: "Hãy giữ gìn sức khỏe / Chóng khỏe nhé!" },
        { id: "d", label: "Bộ đồ đó đẹp thật đấy!" }
      ],
      correctId: "c",
      explanation: "'Odaiji ni shite kudasai' là câu chúc mau bình phục không thể thiếu khi nghe bạn bè hay đồng nghiệp bị ốm."
    },
    {
      id: "p3-jq3",
      type: "situation",
      prompt: "Cuối buổi giao lưu, trước khi chia tay ở ga tàu, bạn muốn xin kết bạn LINE để giữ liên lạc lâu dài:",
      mascotMood: "happy",
      options: [
        {
          id: "a",
          romaji: "LINE o koukan shimasen ka",
          ja: "LINEを交換しませんか",
          vi: "Mình kết bạn trao đổi LINE nhé?"
        },
        {
          id: "b",
          romaji: "Koko wa hajimete desu ka",
          ja: "ここは初めてですか",
          vi: "Bạn đến đây lần đầu à?"
        },
        {
          id: "c",
          romaji: "Eiga o mini ikimashita",
          ja: "映画を見に行きました",
          vi: "Tôi đã đi xem phim"
        }
      ],
      correctId: "a",
      explanation: "'LINE o koukan shimasen ka' (Mình trao đổi LINE nhé?) là câu cửa miệng để kết bạn tại Nhật."
    }
  ],
  lessons: [...PART3_LESSONS_A, ...PART3_LESSONS_B]
};
