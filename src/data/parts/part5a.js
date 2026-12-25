export const PART5_LESSONS_A = [
  {
    id: "p5-l1",
    part: 5,
    order: 1,
    title: "Giao tiếp công sở (Hou-Ren-Sou)",
    shortLabel: "Công sở",
    icon: "briefcase",
    xp: 30,
    introHeading: "5 câu nền tảng trong môi trường công ty Nhật",
    intro: [
      {
        id: "p5l1-1",
        romaji: "Otsukaresama desu",
        romajiChunked: "O-tsu-ka-re-sa-ma · de-su",
        ja: "お疲れ様です",
        kana: "おつかれさまです",
        vi: "Anh/chị vất vả rồi ạ",
        nuance: "Câu chào 'vạn năng' số 1 tại công sở Nhật: dùng khi gặp đồng nghiệp ở hành lang, mở đầu tin nhắn nội bộ hay ghi nhận công sức của nhau suốt cả ngày."
      },
      {
        id: "p5l1-2",
        romaji: "Osaki ni shitsurei shimasu",
        romajiChunked: "O-sa-ki ni · shi-tsu-re-i · shi-ma-su",
        ja: "お先に失礼します",
        kana: "おさきにしつれいします",
        vi: "Tôi xin phép về trước ạ",
        nuance: "Luôn nói câu này kèm cúi đầu nhẹ trước khi rời văn phòng khi đồng nghiệp vẫn còn làm việc; người ở lại thường đáp 'Otsukaresama deshita!'."
      },
      {
        id: "p5l1-3",
        romaji: "Go-houkoku ga arimasu",
        romajiChunked: "Go-hou-ko-ku ga · a-ri-ma-su",
        ja: "ご報告があります",
        kana: "ごほうこくがあります",
        vi: "Tôi có việc cần báo cáo ạ",
        nuance: "Chữ 'Hou' (Báo cáo) đứng đầu quy tắc vàng Hou-Ren-Sou (Báo cáo - Liên lạc - Thảo luận), giúp cấp trên nắm tiến độ chủ động trước khi phải hỏi."
      },
      {
        id: "p5l1-4",
        romaji: "Soudan shitai koto ga arimasu",
        romajiChunked: "Sou-dan · shi-ta-i · ko-to ga · a-ri-ma-su",
        ja: "相談したいことがあります",
        kana: "そうだんしたいことがあります",
        vi: "Tôi có việc muốn xin ý kiến trao đổi",
        nuance: "Chữ 'Sou' (Thảo luận) trong Hou-Ren-Sou: khi gặp vướng mắc đừng tự ôm một mình quá lâu, hãy dùng câu này để xin 5–10 phút tham vấn cấp trên."
      },
      {
        id: "p5l1-5",
        romaji: "Shouchi itashimashita",
        romajiChunked: "Shou-chi · i-ta-shi-ma-shi-ta",
        ja: "承知いたしました",
        kana: "しょうちいたしました",
        vi: "Vâng, tôi đã nắm rõ ạ",
        nuance: "Kính ngữ khiêm nhường của 'Wakarimashita', cực kỳ chuẩn mực khi nhận chỉ thị từ cấp trên hoặc phản hồi yêu cầu của khách hàng, đối tác."
      }
    ],
    exercises: [
      {
        id: "p5l1-ex1",
        type: "listening",
        prompt: "Nghe câu chào công sở phổ biến nhất tại Nhật và chọn nghĩa đúng:",
        audioText: "お疲れ様です",
        displayRef: { romaji: "Otsukaresama desu", ja: "お疲れ様です" },
        options: [
          { id: "a", label: "Tôi xin phép về trước ạ" },
          { id: "b", label: "Anh/chị vất vả rồi ạ" },
          { id: "c", label: "Rất hân hạnh được gặp lần đầu" },
          { id: "d", label: "Tôi có việc cần báo cáo ạ" }
        ],
        correctId: "b",
        explanation: "'Otsukaresama desu' (お疲れ様です) là câu chào cửa miệng mọi lúc trong công ty Nhật, thể hiện sự trân trọng công sức của đồng nghiệp."
      },
      {
        id: "p5l1-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Tôi xin phép về trước ạ\"",
        hintVi: "Trước (Osaki ni) → thất lễ/xin phép (shitsurei) → làm (shimasu)",
        audioText: "お先に失礼します",
        tokens: [
          { id: "t1", romaji: "Osaki ni", ja: "お先に" },
          { id: "t2", romaji: "shitsurei", ja: "失礼" },
          { id: "t3", romaji: "shimasu", ja: "します" },
          { id: "t4", romaji: "Otsukaresama", ja: "お疲れ様" },
          { id: "t5", romaji: "arimasu", ja: "あります" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Chuẩn văn hóa tan ca Nhật Bản: お先に失礼します (Osaki ni shitsurei shimasu)."
      },
      {
        id: "p5l1-ex3",
        type: "situation",
        prompt: "Trưởng phòng vừa giao cho bạn chuẩn bị bảng số liệu trước buổi họp sáng mai. Bạn đáp lại thế nào để đúng chuẩn kính ngữ công sở nhất?",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Un, wakatta!", ja: "うん、わかった！", vi: "Ừ, biết rồi!" },
          { id: "b", romaji: "Shouchi itashimashita", ja: "承知いたしました", vi: "Vâng, tôi đã nắm rõ ạ" },
          { id: "c", romaji: "Osaki ni shitsurei shimasu", ja: "お先に失礼します", vi: "Tôi xin phép về trước ạ" }
        ],
        correctId: "b",
        explanation: "Với cấp trên và khách hàng, dùng khiêm nhường ngữ 'Shouchi itashimashita' thay cho 'Wakarimashita' giúp bạn ghi điểm chuyên nghiệp tuyệt đối."
      },
      {
        id: "p5l1-ex4",
        type: "listening",
        prompt: "Nghe câu mở lời với cấp trên và chọn ý nghĩa chính xác:",
        audioText: "ご報告があります",
        displayRef: { romaji: "Go-houkoku ga arimasu", ja: "ご報告があります" },
        options: [
          { id: "a", label: "Tôi xin phép nghỉ ngày mai" },
          { id: "b", label: "Vâng, tôi đã nắm rõ ạ" },
          { id: "c", label: "Tôi có việc cần báo cáo ạ" },
          { id: "d", label: "Anh/chị vất vả rồi ạ" }
        ],
        correctId: "c",
        explanation: "'Houkoku' (報告) là Báo cáo — chữ đầu tiên trong nguyên tắc làm việc Hou-Ren-Sou nổi tiếng của người Nhật."
      },
      {
        id: "p5l1-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Tôi có việc muốn xin ý kiến trao đổi\"",
        hintVi: "Muốn trao đổi (Soudan shitai) → việc (koto ga) → có (arimasu)",
        audioText: "相談したいことがあります",
        tokens: [
          { id: "t1", romaji: "Soudan shitai", ja: "相談したい" },
          { id: "t2", romaji: "koto ga", ja: "ことが" },
          { id: "t3", romaji: "arimasu", ja: "あります" },
          { id: "t4", romaji: "Go-houkoku", ja: "ご報告" },
          { id: "t5", romaji: "itashimashita", ja: "いたしました" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "相談したいことがあります (Soudan shitai koto ga arimasu) là mẫu câu mở lời lịch sự khi muốn xin lời khuyên từ leader hoặc senpai."
      },
      {
        id: "p5l1-ex6",
        type: "situation",
        prompt: "18h30 tối, bạn đã hoàn tất phần việc trong ngày trong khi các anh chị cùng nhóm vẫn đang ngồi làm. Trước khi rời văn phòng, bạn nói câu gì?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Osaki ni shitsurei shimasu", ja: "お先に失礼します", vi: "Tôi xin phép về trước ạ" },
          { id: "b", romaji: "Go-houkoku ga arimasu", ja: "ご報告があります", vi: "Tôi có việc cần báo cáo ạ" },
          { id: "c", romaji: "Shouchi itashimashita", ja: "承知いたしました", vi: "Vâng, tôi đã nắm rõ ạ" }
        ],
        correctId: "a",
        explanation: "Khi về trước đồng nghiệp, đừng lặng lẽ đi ra cửa mà hãy nói 'Osaki ni shitsurei shimasu' thật ấm áp nhé!"
      },
      {
        id: "p5l1-ex7",
        type: "listening",
        prompt: "Nghe câu phản hồi kính ngữ và chọn nghĩa tiếng Việt phù hợp:",
        audioText: "承知いたしました",
        displayRef: { romaji: "Shouchi itashimashita", ja: "承知いたしました" },
        options: [
          { id: "a", label: "Tôi có việc muốn xin ý kiến trao đổi" },
          { id: "b", label: "Tôi xin phép về trước ạ" },
          { id: "c", label: "Xin lỗi vì đã làm phiền" },
          { id: "d", label: "Vâng, tôi đã nắm rõ ạ" }
        ],
        correctId: "d",
        explanation: "'Shouchi itashimashita' (承知いたしました) là cách nói trang trọng hơn của 'Wakarimashita', dùng thường xuyên trong email và họp hành."
      },
      {
        id: "p5l1-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Tôi có việc cần báo cáo ạ\"",
        hintVi: "Việc báo cáo lịch sự (Go-houkoku) + trợ từ chỉ sự tồn tại (ga) + có (arimasu)",
        audioText: "ご報告があります",
        tokens: [
          { id: "t1", romaji: "Go-houkoku", ja: "ご報告" },
          { id: "t2", romaji: "ga", ja: "が" },
          { id: "t3", romaji: "arimasu", ja: "あります" },
          { id: "t4", romaji: "ni", ja: "に" },
          { id: "t5", romaji: "shimasu", ja: "します" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "ご報告があります (Go-houkoku ga arimasu) giúp sếp biết ngay bạn sắp trình bày thông tin quan trọng về tiến độ hoặc kết quả."
      },
      {
        id: "p5l1-ex9",
        type: "situation",
        prompt: "Bạn đang phân vân giữa hai hướng xử lý yêu cầu của khách và muốn xin 10 phút tham khảo ý kiến tiền bối theo đúng tinh thần Hou-Ren-Sou. Bạn mở lời ra sao?",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "Osaki ni shitsurei shimasu", ja: "お先に失礼します", vi: "Tôi xin phép về trước ạ" },
          { id: "b", romaji: "Otsukaresama deshita", ja: "お疲れ様でした", vi: "Anh/chị đã vất vả rồi ạ" },
          { id: "c", romaji: "Soudan shitai koto ga arimasu", ja: "相談したいことがあります", vi: "Tôi có việc muốn xin ý kiến trao đổi" }
        ],
        correctId: "c",
        explanation: "Chủ động nói 'Soudan shitai koto ga arimasu' sớm khi gặp khúc mắc giúp cả nhóm tránh được rủi ro sai hướng về sau."
      }
    ]
  },
  {
    id: "p5-l2",
    part: 5,
    order: 2,
    title: "Xin phép, Báo cáo & Hỏi lại",
    shortLabel: "Xin phép & Hỏi",
    icon: "help",
    xp: 30,
    introHeading: "5 mẫu câu hỏi lại & xin phép lịch thiệp tuyệt đối",
    intro: [
      {
        id: "p5l2-1",
        romaji: "Kakunin sasete itadakemasu ka",
        romajiChunked: "Ka-ku-nin · sa-se-te · i-ta-da-ke-ma-su ka",
        ja: "確認させていただけますか",
        kana: "かくにんさせていただけますか",
        vi: "Cho phép tôi kiểm tra lại được không ạ?",
        nuance: "Cấu trúc khiêm nhường '~sasete itadakemasu ka' giúp lời xin xác nhận lại lịch hẹn hay thông số với đối tác nghe cực kỳ tinh tế."
      },
      {
        id: "p5l2-2",
        romaji: "Mou ichido oshiete itadakemasu ka",
        romajiChunked: "Mou i-chi-do · o-shi-e-te · i-ta-da-ke-ma-su ka",
        ja: "もう一度教えていただけますか",
        kana: "もういちどおしえていただけますか",
        vi: "Anh/chị có thể chỉ lại giúp tôi một lần nữa không ạ?",
        nuance: "Lịch sự và khiêm tốn hơn hẳn 'Mou ichido itte kudasai' khi bạn chưa kịp nắm rõ lời hướng dẫn của tiền bối hay khách hàng."
      },
      {
        id: "p5l2-3",
        romaji: "Shiryou o kyouyuu shimasu",
        romajiChunked: "Shi-ryou o · kyou-yuu · shi-ma-su",
        ja: "資料を共有します",
        kana: "しりょうをきょうゆうします",
        vi: "Tôi xin chia sẻ tài liệu ạ",
        nuance: "Câu cửa miệng trong các cuộc họp trực tuyến (Zoom/Teams) trước khi chiếu màn hình hoặc khi gửi file báo cáo cho cả nhóm."
      },
      {
        id: "p5l2-4",
        romaji: "Ashita oyasumi o itadaite mo yoroshii desu ka",
        romajiChunked: "A-shi-ta · o-ya-su-mi o · i-ta-da-i-te mo · yo-ro-shii de-su ka",
        ja: "明日お休みをいただいてもよろしいですか",
        kana: "あしたおやすみをいただいてもよろしいですか",
        vi: "Ngày mai tôi xin phép nghỉ có được không ạ?",
        nuance: "Người Nhật xem ngày nghỉ phép là sự hỗ trợ từ tập thể nên dùng 'oyasumi o itadaku' (xin nhận ngày nghỉ) nghe rất khéo léo và biết điều."
      },
      {
        id: "p5l2-5",
        romaji: "Shoushou omachi itadakemasu ka",
        romajiChunked: "Shou-shou · o-ma-chi · i-ta-da-ke-ma-su ka",
        ja: "少々お待ちいただけますか",
        kana: "しょうしょうおまちいただけますか",
        vi: "Xin vui lòng chờ một chút được không ạ?",
        nuance: "Luôn dùng câu này trên điện thoại, ở quầy tiếp đón hoặc trong cuộc họp thay cho 'Chotto matte kudasai' để giữ sự trang trọng."
      }
    ],
    exercises: [
      {
        id: "p5l2-ex1",
        type: "listening",
        prompt: "Nghe câu xin phép trong cuộc họp và chọn nghĩa tiếng Việt đúng:",
        audioText: "確認させていただけますか",
        displayRef: { romaji: "Kakunin sasete itadakemasu ka", ja: "確認させていただけますか" },
        options: [
          { id: "a", label: "Cho phép tôi kiểm tra lại được không ạ?" },
          { id: "b", label: "Tôi xin chia sẻ tài liệu ạ" },
          { id: "c", label: "Ngày mai tôi xin phép nghỉ có được không ạ?" },
          { id: "d", label: "Anh/chị chỉ lại giúp tôi một lần nữa nhé" }
        ],
        correctId: "a",
        explanation: "'Kakunin' (確認) là xác nhận/kiểm tra lại, đi cùng 'sasete itadakemasu ka' tạo thành câu xin phép chuẩn mực bậc nhất."
      },
      {
        id: "p5l2-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Tôi xin chia sẻ tài liệu ạ\"",
        hintVi: "Tài liệu (Shiryou o) → chia sẻ (kyouyuu) → làm (shimasu)",
        audioText: "資料を共有します",
        tokens: [
          { id: "t1", romaji: "Shiryou o", ja: "資料を" },
          { id: "t2", romaji: "kyouyuu", ja: "共有" },
          { id: "t3", romaji: "shimasu", ja: "します" },
          { id: "t4", romaji: "kakunin", ja: "確認" },
          { id: "t5", romaji: "itadakemasu ka", ja: "いただけますか" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "資料を共有します (Shiryou o kyouyuu shimasu) — câu nói cực quen thuộc mỗi khi bật share screen hay gửi tài liệu họp."
      },
      {
        id: "p5l2-ex3",
        type: "situation",
        prompt: "Khách hàng gọi điện hỏi tình trạng hợp đồng và bạn cần khoảng 30 giây để mở hồ sơ tra cứu. Bạn nói câu nào để giữ phép lịch sự chuyên nghiệp?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Chotto matte!", ja: "ちょっと待って！", vi: "Đợi tí nhé!" },
          { id: "b", romaji: "Shoushou omachi itadakemasu ka", ja: "少々お待ちいただけますか", vi: "Xin vui lòng chờ một chút được không ạ?" },
          { id: "c", romaji: "Shiryou o kyouyuu shimasu", ja: "資料を共有します", vi: "Tôi xin chia sẻ tài liệu ạ" }
        ],
        correctId: "b",
        explanation: "Khi tiếp chuyện khách hàng qua điện thoại, 'Shoushou omachi itadakemasu ka' là câu chuẩn chỉnh giúp khách vui vẻ chờ đợi."
      },
      {
        id: "p5l2-ex4",
        type: "listening",
        prompt: "Nghe câu hỏi lại lịch sự và chọn nghĩa phù hợp:",
        audioText: "もう一度教えていただけますか",
        displayRef: { romaji: "Mou ichido oshiete itadakemasu ka", ja: "もう一度教えていただけますか" },
        options: [
          { id: "a", label: "Xin vui lòng chờ một chút được không ạ?" },
          { id: "b", label: "Tôi xin chia sẻ tài liệu ngay bây giờ" },
          { id: "c", label: "Ngày mai tôi xin phép nghỉ làm" },
          { id: "d", label: "Anh/chị có thể chỉ lại giúp tôi một lần nữa không ạ?" }
        ],
        correctId: "d",
        explanation: "'Mou ichido' = thêm một lần nữa, 'oshiete itadakemasu ka' = có thể chỉ dạy/cho tôi biết được không ạ."
      },
      {
        id: "p5l2-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Ngày mai tôi xin phép nghỉ có được không ạ?\"",
        hintVi: "Ngày mai (Ashita) → kỳ nghỉ (oyasumi o) → xin nhận (itadaite mo) → có được không ạ (yoroshii desu ka)",
        audioText: "明日お休みをいただいてもよろしいですか",
        tokens: [
          { id: "t1", romaji: "Ashita", ja: "明日" },
          { id: "t2", romaji: "oyasumi o", ja: "お休みを" },
          { id: "t3", romaji: "itadaite mo", ja: "いただいても" },
          { id: "t4", romaji: "yoroshii desu ka", ja: "よろしいですか" },
          { id: "t5", romaji: "oshiete", ja: "教えて" },
          { id: "t6", romaji: "shimasu", ja: "します" }
        ],
        correctOrder: ["t1", "t2", "t3", "t4"],
        explanation: "明日お休みをいただいてもよろしいですか — cách xin nghỉ phép tinh tế, thể hiện sự tôn trọng lịch làm việc chung của cả đội."
      },
      {
        id: "p5l2-ex6",
        type: "situation",
        prompt: "Trong cuộc họp trực tuyến trên Teams, đến lượt bạn trình bày và bạn chuẩn bị chiếu file báo cáo lên màn hình cho mọi người xem. Bạn nói câu nào?",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Shiryou o kyouyuu shimasu", ja: "資料を共有します", vi: "Tôi xin chia sẻ tài liệu ạ" },
          { id: "b", romaji: "Ashita oyasumi o itadaite mo yoroshii desu ka", ja: "明日お休みをいただいてもよろしいですか", vi: "Ngày mai tôi xin phép nghỉ có được không ạ?" },
          { id: "c", romaji: "Shoushou omachi itadakemasu ka", ja: "少々お待ちいただけますか", vi: "Xin vui lòng chờ một chút được không ạ?" }
        ],
        correctId: "a",
        explanation: "'Shiryou o kyouyuu shimasu' báo hiệu rõ ràng trước khi bạn bật màn hình chia sẻ tài liệu."
      },
      {
        id: "p5l2-ex7",
        type: "listening",
        prompt: "Nghe câu giao tiếp với khách hàng và chọn đáp án đúng:",
        audioText: "少々お待ちいただけますか",
        displayRef: { romaji: "Shoushou omachi itadakemasu ka", ja: "少々お待ちいただけますか" },
        options: [
          { id: "a", label: "Cho phép tôi kiểm tra lại được không ạ?" },
          { id: "b", label: "Xin vui lòng chờ một chút được không ạ?" },
          { id: "c", label: "Tôi xin phép về trước ạ" },
          { id: "d", label: "Tôi xin chia sẻ tài liệu ạ" }
        ],
        correctId: "b",
        explanation: "'Shoushou' là cách nói trang trọng của 'chotto', đi với 'omachi itadakemasu ka' nghe vô cùng lịch lãm."
      },
      {
        id: "p5l2-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Cho phép tôi kiểm tra lại được không ạ?\"",
        hintVi: "Kiểm tra/xác nhận (Kakunin) → cho phép tôi làm (sasete) → được không ạ (itadakemasu ka)",
        audioText: "確認させていただけますか",
        tokens: [
          { id: "t1", romaji: "Kakunin", ja: "確認" },
          { id: "t2", romaji: "sasete", ja: "させて" },
          { id: "t3", romaji: "itadakemasu ka", ja: "いただけますか" },
          { id: "t4", romaji: "omachi", ja: "お待ち" },
          { id: "t5", romaji: "kyouyuu", ja: "共有" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "確認させていただけますか (Kakunin sasete itadakemasu ka) giúp bạn tránh mọi hiểu lầm về số liệu và thời hạn bàn giao."
      },
      {
        id: "p5l2-ex9",
        type: "situation",
        prompt: "Tiền bối vừa chỉ dẫn các bước nhập liệu trên hệ thống nội bộ hơi nhanh nên bạn chưa kịp ghi lại bước cuối. Bạn nhờ tiền bối chỉ lại thế nào cho thật lễ phép?",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "Hayasugimasu yo!", ja: "速すぎますよ！", vi: "Nhanh quá đấy!" },
          { id: "b", romaji: "Shiryou o kyouyuu shimasu", ja: "資料を共有します", vi: "Tôi xin chia sẻ tài liệu ạ" },
          { id: "c", romaji: "Mou ichido oshiete itadakemasu ka", ja: "もう一度教えていただけますか", vi: "Anh/chị có thể chỉ lại giúp tôi một lần nữa không ạ?" }
        ],
        correctId: "c",
        explanation: "'Mou ichido oshiete itadakemasu ka' vừa thể hiện thái độ cầu thị muốn làm đúng ngay từ đầu, vừa tôn trọng người hướng dẫn."
      }
    ]
  },
  {
    id: "p5-l3",
    part: 5,
    order: 3,
    title: "Trình bày ý kiến & So sánh",
    shortLabel: "Nêu ý kiến",
    icon: "bulb",
    xp: 30,
    introHeading: "5 mẫu câu nêu quan điểm sắc sảo mà vẫn khiêm nhường",
    intro: [
      {
        id: "p5l3-1",
        romaji: "Watashi wa kono an ga yoi to omoimasu",
        romajiChunked: "Wa-ta-shi wa · ko-no an ga · yo-i to · o-mo-i-ma-su",
        ja: "私はこの案が良いと思います",
        kana: "わたしはこのあんがよいとおもいます",
        vi: "Tôi nghĩ phương án này tốt hơn ạ",
        nuance: "Dùng 'yoi' thay cho 'ii' và kết câu bằng '~to omoimasu' giúp ý kiến phát biểu trong phòng họp vừa đĩnh đạc vừa không mang tính áp đặt."
      },
      {
        id: "p5l3-2",
        romaji: "A yori B no hou ga kouritsuteki desu",
        romajiChunked: "A yo-ri · B no hou ga · kou-ri-tsu-te-ki · de-su",
        ja: "AよりBのほうが効率的です",
        kana: "エーよりビーのほうがこうりつてきです",
        vi: "B hiệu quả hơn so với A",
        nuance: "Khung so sánh kinh điển 'A yori B no hou ga...' đi kèm 'kouritsuteki' (hiệu quả) rất thuyết phục khi đánh giá công cụ hoặc quy trình làm việc."
      },
      {
        id: "p5l3-3",
        romaji: "Kojinteki niwa sansei desu",
        romajiChunked: "Ko-jin-te-ki · ni-wa · san-se-i · de-su",
        ja: "個人的には賛成です",
        kana: "こじんてきにはさんせいです",
        vi: "Về cá nhân thì tôi tán thành ạ",
        nuance: "Cụm 'Kojinteki niwa' khéo léo nêu góc nhìn riêng của bạn mà vẫn chừa không gian cho quyết định chung của tập thể."
      },
      {
        id: "p5l3-4",
        romaji: "Meritto to demeritto ga arimasu",
        romajiChunked: "Me-rit-to to · de-me-rit-to ga · a-ri-ma-su",
        ja: "メリットとデメリットがあります",
        kana: "メリットとデメリットがあります",
        vi: "Đều có ưu điểm và nhược điểm ạ",
        nuance: "Cặp từ Katakana 'meritto / demeritto' xuất hiện dày đặc trong các buổi họp dự án Nhật để phân tích khách quan hai mặt của vấn đề."
      },
      {
        id: "p5l3-5",
        romaji: "Hitokoto tsuika shitemo yoroshii desu ka",
        romajiChunked: "Hi-to-ko-to · tsu-i-ka · shi-te-mo · yo-ro-shii de-su ka",
        ja: "一言追加してもよろしいですか",
        kana: "ひとことついかしてもよろしいですか",
        vi: "Tôi xin bổ sung đôi lời được không ạ?",
        nuance: "Câu xin phép phát biểu nối tiếp cực kỳ tinh tế, giúp bạn bổ sung góc nhìn quan trọng mà không bị xem là ngắt lời đồng nghiệp."
      }
    ],
    exercises: [
      {
        id: "p5l3-ex1",
        type: "listening",
        prompt: "Nghe câu phát biểu trong cuộc họp và chọn nghĩa đúng:",
        audioText: "私はこの案が良いと思います",
        displayRef: { romaji: "Watashi wa kono an ga yoi to omoimasu", ja: "私はこの案が良いと思います" },
        options: [
          { id: "a", label: "Đều có ưu điểm và nhược điểm ạ" },
          { id: "b", label: "Tôi xin bổ sung đôi lời được không ạ?" },
          { id: "c", label: "Tôi nghĩ phương án này tốt hơn ạ" },
          { id: "d", label: "Về cá nhân thì tôi phản đối ạ" }
        ],
        correctId: "c",
        explanation: "'Kono an' (この案) nghĩa là phương án/đề xuất này; 'yoi to omoimasu' là cách nêu đánh giá tích cực rất trang nhã."
      },
      {
        id: "p5l3-ex2",
        type: "builder",
        prompt: "Ghép câu: \"B hiệu quả hơn so với A\"",
        hintVi: "So với A (A yori) → phía B (B no hou ga) → hiệu quả (kouritsuteki desu)",
        audioText: "AよりBのほうが効率的です",
        tokens: [
          { id: "t1", romaji: "A yori", ja: "Aより" },
          { id: "t2", romaji: "B no hou ga", ja: "Bのほうが" },
          { id: "t3", romaji: "kouritsuteki desu", ja: "効率的です" },
          { id: "t4", romaji: "sansei desu", ja: "賛成です" },
          { id: "t5", romaji: "arimasu", ja: "あります" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Mẫu 'AよりBのほうが...' (So với A thì B hơn...) là cấu trúc so sánh cốt lõi cần nắm chắc khi thuyết trình công việc."
      },
      {
        id: "p5l3-ex3",
        type: "situation",
        prompt: "Đồng nghiệp vừa báo cáo xong, bạn chợt nhớ một dữ kiện quan trọng cần nói thêm để cả phòng nắm đủ thông tin trước khi chốt. Bạn xin phép thế nào?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Hitokoto tsuika shitemo yoroshii desu ka", ja: "一言追加してもよろしいですか", vi: "Tôi xin bổ sung đôi lời được không ạ?" },
          { id: "b", romaji: "Meritto to demeritto ga arimasu", ja: "メリットとデメリットがあります", vi: "Đều có ưu điểm và nhược điểm ạ" },
          { id: "c", romaji: "Chotto kiite!", ja: "ちょっと聞いて！", vi: "Nghe này một chút!" }
        ],
        correctId: "a",
        explanation: "'Hitokoto tsuika shitemo yoroshii desu ka' mở đường rất duyên dáng trước khi bạn đóng góp thêm thông tin vào cuộc thảo luận."
      },
      {
        id: "p5l3-ex4",
        type: "listening",
        prompt: "Nghe nhận xét khách quan về dự án và chọn nghĩa tiếng Việt đúng:",
        audioText: "メリットとデメリットがあります",
        displayRef: { romaji: "Meritto to demeritto ga arimasu", ja: "メリットとデメリットがあります" },
        options: [
          { id: "a", label: "B hiệu quả hơn hẳn so với A" },
          { id: "b", label: "Đều có ưu điểm và nhược điểm ạ" },
          { id: "c", label: "Về cá nhân thì tôi tán thành ạ" },
          { id: "d", label: "Tôi nghĩ phương án này tốt hơn ạ" }
        ],
        correctId: "b",
        explanation: "'Meritto' (merit = ưu điểm/lợi ích) và 'Demeritto' (demerit = nhược điểm/bất cập) là cặp từ cực kỳ thông dụng tại công sở Nhật."
      },
      {
        id: "p5l3-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Về cá nhân thì tôi tán thành ạ\"",
        hintVi: "Về mặt cá nhân (Kojinteki niwa) → tán thành (sansei) → lịch sự (desu)",
        audioText: "個人的には賛成です",
        tokens: [
          { id: "t1", romaji: "Kojinteki niwa", ja: "個人的には" },
          { id: "t2", romaji: "sansei", ja: "賛成" },
          { id: "t3", romaji: "desu", ja: "です" },
          { id: "t4", romaji: "tsuika", ja: "追加" },
          { id: "t5", romaji: "omoimasu", ja: "思います" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "個人的には賛成です (Kojinteki niwa sansei desu) bày tỏ sự đồng thuận rõ ràng mà vẫn giữ phong thái khiêm nhường."
      },
      {
        id: "p5l3-ex6",
        type: "situation",
        prompt: "Trong buổi họp duyệt giao diện mới, trưởng nhóm hỏi ý kiến bạn về bản thiết kế đang chiếu trên màn hình. Bạn muốn ủng hộ phương án này một cách điềm đạm, lịch sự:",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Zettai kore shika nai!", ja: "絶対これしかない！", vi: "Chắc chắn chỉ có cái này thôi!" },
          { id: "b", romaji: "Watashi wa kono an ga yoi to omoimasu", ja: "私はこの案が良いと思います", vi: "Tôi nghĩ phương án này tốt hơn ạ" },
          { id: "c", romaji: "Hitokoto tsuika shitemo yoroshii desu ka", ja: "一言追加してもよろしいですか", vi: "Tôi xin bổ sung đôi lời được không ạ?" }
        ],
        correctId: "b",
        explanation: "Dùng 'Watashi wa kono an ga yoi to omoimasu' vừa khẳng định chính kiến rõ ràng vừa tôn trọng các ý kiến khác trong phòng họp."
      },
      {
        id: "p5l3-ex7",
        type: "listening",
        prompt: "Nghe câu xin phát biểu trong cuộc họp và chọn đáp án đúng:",
        audioText: "一言追加してもよろしいですか",
        displayRef: { romaji: "Hitokoto tsuika shitemo yoroshii desu ka", ja: "一言追加してもよろしいですか" },
        options: [
          { id: "a", label: "Tôi xin bổ sung đôi lời được không ạ?" },
          { id: "b", label: "Về cá nhân thì tôi tán thành ạ" },
          { id: "c", label: "Đều có ưu điểm và nhược điểm ạ" },
          { id: "d", label: "B hiệu quả hơn so với A" }
        ],
        correctId: "a",
        explanation: "'Hitokoto' = một lời/đôi lời, 'tsuika' = bổ sung thêm — câu nói rất lịch thiệp khi muốn góp thêm ý trong buổi họp."
      },
      {
        id: "p5l3-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Đều có ưu điểm và nhược điểm ạ\"",
        hintVi: "Ưu điểm và (Meritto to) → nhược điểm (demeritto ga) → có (arimasu)",
        audioText: "メリットとデメリットがあります",
        tokens: [
          { id: "t1", romaji: "Meritto to", ja: "メリットと" },
          { id: "t2", romaji: "demeritto ga", ja: "デメリットが" },
          { id: "t3", romaji: "arimasu", ja: "あります" },
          { id: "t4", romaji: "kono an ga", ja: "この案が" },
          { id: "t5", romaji: "desu ka", ja: "ですか" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "メリットとデメリットがあります (Meritto to demeritto ga arimasu) thường dùng để mở đầu phần phân tích so sánh hai phương án."
      },
      {
        id: "p5l3-ex9",
        type: "situation",
        prompt: "Nhóm đang cân nhắc giữa cách nhập liệu thủ công A và công cụ tự động hóa B. Bạn muốn thuyết phục nhóm rằng giải pháp B tối ưu hiệu suất hơn A. Bạn nói sao?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Hitokoto tsuika shitemo yoroshii desu ka", ja: "一言追加してもよろしいですか", vi: "Tôi xin bổ sung đôi lời được không ạ?" },
          { id: "b", romaji: "Meritto to demeritto ga arimasu", ja: "メリットとデメリットがあります", vi: "Đều có ưu điểm và nhược điểm ạ" },
          { id: "c", romaji: "A yori B no hou ga kouritsuteki desu", ja: "AよりBのほうが効率的です", vi: "B hiệu quả hơn so với A" }
        ],
        correctId: "c",
        explanation: "'A yori B no hou ga kouritsuteki desu' nêu bật lợi thế về tính hiệu quả (効率的), là lý lẽ cực kỳ có sức nặng trong doanh nghiệp Nhật."
      }
    ]
  }
];
