import { PART4_LESSONS_A } from "./part4a.js";
import { PART4_LESSONS_B } from "./part4b.js";

export default {
  partNumber: 4,
  title: "Văn nói tự nhiên vs Lịch sự",
  jumpQuiz: [
    {
      id: "p4-jq1",
      type: "situation",
      prompt:
        "Bạn thân cùng lớp nhắn dặn giờ hẹn đi ăn ramen. Bạn muốn đáp 'Hiểu rồi!' theo thể ngắn tự nhiên nhất giữa bạn bè:",
      mascotMood: "cheer",
      options: [
        {
          id: "a",
          romaji: "Wakarimashita",
          ja: "分かりました",
          vi: "Tôi hiểu rồi ạ (lịch sự với cấp trên)"
        },
        {
          id: "b",
          romaji: "Wakatta!",
          ja: "分かった！",
          vi: "Hiểu rồi! (thân mật với bạn bè)"
        },
        {
          id: "c",
          romaji: "Okaikei onegaishimasu",
          ja: "お会計お願いします",
          vi: "Cho tôi thanh toán ạ"
        }
      ],
      correctId: "b",
      explanation:
        "'Wakatta!' là thể quá khứ ngắn của 'Wakarimashita', dùng với bạn thân vừa gọn vừa gần gũi."
    },
    {
      id: "p4-jq2",
      type: "listening",
      prompt: "Nghe tin nhắn thoại sau — người nói đang báo điều gì?",
      audioText: "今向かってるよ！",
      displayRef: { romaji: "Ima mukatteru yo!", ja: "今向かってるよ！" },
      options: [
        { id: "a", label: "Mình đang trên đường tới rồi nè!" },
        { id: "b", label: "Hôm nay mình bận không đi được rồi!" },
        { id: "c", label: "Quý khách vui lòng đợi một lát ạ!" },
        { id: "d", label: "Cậu nghĩ mình nên làm sao đây?" }
      ],
      correctId: "a",
      explanation:
        "'Mukatteru' là dạng rút gọn văn nói của 'mukatte iru' (đang hướng tới điểm hẹn)."
    },
    {
      id: "p4-jq3",
      type: "situation",
      prompt:
        "Tan ca làm thêm cùng cậu bạn đồng nghiệp bằng tuổi, hai người vẫy tay chào nhau hẹn mai gặp lại. Câu nào tự nhiên nhất?",
      mascotMood: "happy",
      options: [
        {
          id: "a",
          romaji: "Moshimoshi, ima daijoubu?",
          ja: "もしもし、今大丈夫？",
          vi: "Alo, giờ nói chuyện tiện không?"
        },
        {
          id: "b",
          romaji: "Chotto mendokusai na",
          ja: "ちょっとめんどくさいな",
          vi: "Hơi phiền / lười ghê á"
        },
        {
          id: "c",
          romaji: "Otsukare! Mata ashita",
          ja: "お疲れ！また明日",
          vi: "Hôm nay vất vả rồi! Mai gặp nha"
        }
      ],
      correctId: "c",
      explanation:
        "'Otsukare! Mata ashita' là lời chào tạm biệt thân mật cực kỳ phổ biến sau giờ học hoặc giờ làm."
    }
  ],
  lessons: [...PART4_LESSONS_A, ...PART4_LESSONS_B]
};
