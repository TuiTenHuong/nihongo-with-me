import { PART5_LESSONS_A } from "./part5a.js";
import { PART5_LESSONS_B } from "./part5b.js";

export default {
  partNumber: 5,
  title: "Giao tiếp nâng cao & Công việc",
  jumpQuiz: [
    {
      id: "p5-jq1",
      type: "situation",
      prompt: "Trưởng phòng vừa giao chỉ thị chuẩn bị tài liệu cho cuộc họp với đối tác sáng mai. Bạn đáp lại thế nào đúng chuẩn kính ngữ công sở Nhật?",
      mascotMood: "cheer",
      options: [
        { id: "a", romaji: "Un, wakatta!", ja: "うん、わかった！", vi: "Ừ, hiểu rồi!" },
        { id: "b", romaji: "Shouchi itashimashita", ja: "承知いたしました", vi: "Vâng, tôi đã nắm rõ ạ" },
        { id: "c", romaji: "Osaki ni shitsurei shimasu", ja: "お先に失礼します", vi: "Tôi xin phép về trước ạ" }
      ],
      correctId: "b",
      explanation: "'Shouchi itashimashita' là khiêm nhường ngữ của 'Wakarimashita', thể hiện phong thái chuyên nghiệp khi nhận việc từ cấp trên hoặc khách hàng."
    },
    {
      id: "p5-jq2",
      type: "listening",
      prompt: "Nghe câu xin phép lịch thiệp trong công việc và chọn nghĩa tiếng Việt đúng:",
      audioText: "確認させていただけますか",
      displayRef: { romaji: "Kakunin sasete itadakemasu ka", ja: "確認させていただけますか" },
      options: [
        { id: "a", label: "Cho phép tôi kiểm tra lại được không ạ?" },
        { id: "b", label: "Do tàu trễ nên tôi sẽ đến muộn 10 phút ạ" },
        { id: "c", label: "Tương lai tôi muốn làm việc tại Nhật" },
        { id: "d", label: "Tôi xin phép về trước ạ" }
      ],
      correctId: "a",
      explanation: "'Kakunin sasete itadakemasu ka' (確認させていただけますか) là mẫu câu vàng khi muốn xin xác nhận lại thông tin với đối tác."
    },
    {
      id: "p5-jq3",
      type: "situation",
      prompt: "Trong buổi họp, bạn muốn ghi nhận ý kiến của đối tác là đúng nhưng đồng thời khéo léo giới thiệu thêm một phương án khác mà không làm mất lòng:",
      mascotMood: "happy",
      options: [
        { id: "a", romaji: "Ossharu toori desu ga, betsu no an mo arimasu", ja: "おっしゃる通りですが、別の案もあります", vi: "Đúng như anh/chị nói, nhưng cũng có một phương án khác ạ" },
        { id: "b", romaji: "Zettai muri desu!", ja: "絶対無理です！", vi: "Tuyệt đối không thể!" },
        { id: "c", romaji: "Densha no chien de juppun okuremasu", ja: "電車の遅延で10分遅れます", vi: "Do tàu trễ nên tôi sẽ đến muộn 10 phút ạ" }
      ],
      correctId: "a",
      explanation: "Mở đầu bằng tôn kính ngữ 'Ossharu toori desu ga...' giúp đối phương cảm thấy được tôn trọng trước khi lắng nghe phương án mới của bạn."
    }
  ],
  lessons: [...PART5_LESSONS_A, ...PART5_LESSONS_B]
};
