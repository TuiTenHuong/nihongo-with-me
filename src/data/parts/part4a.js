export const PART4_LESSONS_A = [
  {
    id: "p4-l1",
    part: 4,
    order: 1,
    title: "Chuyển Desu/Masu sang Thể ngắn",
    shortLabel: "Thể ngắn",
    icon: "chat",
    xp: 25,
    introHeading: "5 cặp chuyển đổi Lịch sự ↔ Thân mật với bạn bè",
    intro: [
      {
        id: "p4l1-1",
        romaji: "Genki?",
        romajiChunked: "Gen-ki?",
        ja: "元気？",
        kana: "げんき？",
        vi: "Khỏe không? (Lịch sự: お元気ですか)",
        nuance:
          "Với bạn thân chỉ cần lược bỏ 'O-' và 'desu ka' rồi lên giọng ở cuối 'Genki?', còn gặp cấp trên hay người lớn tuổi mới giữ nguyên 'Ogenki desu ka'."
      },
      {
        id: "p4l1-2",
        romaji: "Wakatta!",
        romajiChunked: "Wa-kat-ta!",
        ja: "分かった！",
        kana: "わかった！",
        vi: "Hiểu rồi! (Lịch sự: 分かりました)",
        nuance:
          "Đây là thể quá khứ ngắn của 'Wakarimashita', dùng để đáp lời bạn bè hoặc người thân vừa gọn gàng vừa xóa bỏ khoảng cách khách sáo."
      },
      {
        id: "p4l1-3",
        romaji: "Ashita iku?",
        romajiChunked: "A-shi-ta · i-ku?",
        ja: "明日行く？",
        kana: "あしたいく？",
        vi: "Mai đi không? (Lịch sự: 行きますか)",
        nuance:
          "Chuyển 'ikimasu ka' về động từ nguyên mẫu 'iku?' kèm ngữ điệu lên giọng cuối câu là cách người Nhật hỏi ý bạn thân tự nhiên nhất."
      },
      {
        id: "p4l1-4",
        romaji: "Issho ni tabenai?",
        romajiChunked: "Is-sho ni · ta-be-na-i?",
        ja: "一緒に食べない？",
        kana: "いっしょにたべない？",
        vi: "Cùng ăn không? (Lịch sự: 食べませんか)",
        nuance:
          "Đuôi phủ định ngắn '-nai?' lên giọng chính là phiên bản thân mật của '-masen ka', cực kỳ phổ biến khi rủ bạn đi ăn trưa hay uống cà phê."
      },
      {
        id: "p4l1-5",
        romaji: "Sou da yo",
        romajiChunked: "Sou · da · yo",
        ja: "そうだよ",
        kana: "そうだよ",
        vi: "Đúng rồi đó! (Lịch sự: そうですよ)",
        nuance:
          "Thay 'desu' bằng 'da' trước trợ từ nhấn mạnh 'yo' giúp lời khẳng định với bạn bè nghe gần gũi và ấm áp hơn hẳn."
      }
    ],
    exercises: [
      {
        id: "p4l1-ex1",
        type: "listening",
        prompt: "Nghe câu hỏi thăm sau và chọn đúng nghĩa cùng sắc thái:",
        audioText: "元気？",
        displayRef: { romaji: "Genki?", ja: "元気？" },
        options: [
          { id: "a", label: "Quý khách dùng món gì ạ? (kính ngữ nhà hàng)" },
          { id: "b", label: "Khỏe không? (hỏi thăm thân mật với bạn bè)" },
          { id: "c", label: "Xin thất lễ tôi về trước ạ (với cấp trên)" },
          { id: "d", label: "Nhà ga ở hướng nào vậy ạ?" }
        ],
        correctId: "b",
        explanation:
          "'Genki?' lược bỏ cả 'O-' lẫn 'desu ka', lên giọng nhẹ ở cuối để hỏi thăm bạn thân thật tự nhiên."
      },
      {
        id: "p4l1-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Mai đi không?\"",
        hintVi: "Ngày mai (Ashita) + đi không ở thể ngắn (iku?)",
        audioText: "明日行く？",
        tokens: [
          { id: "t1", romaji: "Ashita", ja: "明日" },
          { id: "t2", romaji: "iku?", ja: "行く？" },
          { id: "t3", romaji: "ikimasu ka", ja: "行きますか" },
          { id: "t4", romaji: "desu", ja: "です" }
        ],
        correctOrder: ["t1", "t2"],
        explanation:
          "Ashita + iku? (明日行く？) là thể ngắn thân mật của 'Ashita ikimasu ka?'."
      },
      {
        id: "p4l1-ex3",
        type: "situation",
        prompt:
          "Bạn thân cùng lớp dặn: 'Sáng mai tập trung ở cổng trường lúc 8h nha!'. Bạn đáp lại ngắn gọn đúng kiểu bạn bè:",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Wakatta!", ja: "分かった！", vi: "Hiểu rồi! (thân mật)" },
          { id: "b", romaji: "Wakarimashita", ja: "分かりました", vi: "Tôi hiểu rồi ạ (lịch sự)" },
          { id: "c", romaji: "Ogenki desu ka", ja: "お元気ですか", vi: "Anh/chị khỏe không ạ?" }
        ],
        correctId: "a",
        explanation:
          "Giữa bạn thân cùng tuổi, nói 'Wakatta!' vừa năng động vừa tự nhiên hơn nhiều so với 'Wakarimashita'."
      },
      {
        id: "p4l1-ex4",
        type: "listening",
        prompt: "Nghe lời rủ rê sau và chọn nghĩa tiếng Việt chính xác:",
        audioText: "一緒に食べない？",
        displayRef: { romaji: "Issho ni tabenai?", ja: "一緒に食べない？" },
        options: [
          { id: "a", label: "Tôi không ăn món này được" },
          { id: "b", label: "Món này cay lắm phải không?" },
          { id: "c", label: "Cùng ăn không? (lời rủ thân mật)" },
          { id: "d", label: "Cho tôi thanh toán riêng ạ" }
        ],
        correctId: "c",
        explanation:
          "'Issho ni' = cùng nhau, 'tabenai?' (lên giọng) = ăn không?, tương đương câu lịch sự 'Issho ni tabemasen ka'."
      },
      {
        id: "p4l1-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Cùng ăn không?\"",
        hintVi: "Cùng nhau (Issho ni) + ăn không thể ngắn (tabenai?)",
        audioText: "一緒に食べない？",
        tokens: [
          { id: "t1", romaji: "Issho ni", ja: "一緒に" },
          { id: "t2", romaji: "tabenai?", ja: "食べない？" },
          { id: "t3", romaji: "tabemasen ka", ja: "食べませんか" },
          { id: "t4", romaji: "iku?", ja: "行く？" }
        ],
        correctOrder: ["t1", "t2"],
        explanation:
          "Issho ni + tabenai? (一緒に食べない？) là cách rủ bạn bè đi ăn trưa cực thân thiện!"
      },
      {
        id: "p4l1-ex6",
        type: "situation",
        prompt:
          "Giờ nghỉ trưa ở trường Nhật ngữ, thấy cô bạn thân đang mở hộp bento một mình, bạn cười và rủ ăn chung sao cho tự nhiên?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Ashita iku?", ja: "明日行く？", vi: "Mai đi không?" },
          { id: "b", romaji: "Issho ni tabenai?", ja: "一緒に食べない？", vi: "Cùng ăn không?" },
          { id: "c", romaji: "Sou da yo", ja: "そうだよ", vi: "Đúng rồi đó!" }
        ],
        correctId: "b",
        explanation:
          "'Issho ni tabenai?' lên giọng nhẹ ở cuối câu biến phủ định ngắn thành lời mời siêu dễ thương."
      },
      {
        id: "p4l1-ex7",
        type: "listening",
        prompt: "Nghe câu trả lời ngắn và chọn ý nghĩa đúng:",
        audioText: "そうだよ",
        displayRef: { romaji: "Sou da yo", ja: "そうだよ" },
        options: [
          { id: "a", label: "Không phải vậy đâu" },
          { id: "b", label: "Mai đi học không?" },
          { id: "c", label: "Xin lỗi tôi không biết" },
          { id: "d", label: "Đúng rồi đó! (khẳng định thân mật)" }
        ],
        correctId: "d",
        explanation:
          "'Sou da yo' là thể ngắn của 'Sou desu yo', dùng khẳng định thông tin với bạn bè rất tự nhiên."
      },
      {
        id: "p4l1-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Đúng rồi đó!\"",
        hintVi: "Đúng thế (Sou) + thể ngắn của desu (da) + trợ từ nhấn mạnh (yo)",
        audioText: "そうだよ",
        tokens: [
          { id: "t1", romaji: "Sou", ja: "そう" },
          { id: "t2", romaji: "da", ja: "だ" },
          { id: "t3", romaji: "yo", ja: "よ" },
          { id: "t4", romaji: "desu", ja: "です" },
          { id: "t5", romaji: "masu", ja: "ます" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation:
          "Sou + da + yo (そうだよ) — chuyển 'desu' thành 'da' là ra ngay chất văn nói bạn bè!"
      },
      {
        id: "p4l1-ex9",
        type: "situation",
        prompt:
          "Cậu bạn thân chỉ vào tiệm bánh hỏi: 'Quán bánh melonpan nổi tiếng cậu kể hôm qua là quán này hả?'. Bạn gật đầu xác nhận:",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Genki?", ja: "元気？", vi: "Khỏe không?" },
          { id: "b", romaji: "Ashita iku?", ja: "明日行く？", vi: "Mai đi không?" },
          { id: "c", romaji: "Sou da yo", ja: "そうだよ", vi: "Đúng rồi đó!" }
        ],
        correctId: "c",
        explanation:
          "Dùng 'Sou da yo' để xác nhận thông tin với bạn bè vừa dứt khoát vừa thân tình."
      }
    ]
  },
  {
    id: "p4-l2",
    part: 4,
    order: 2,
    title: "Từ đệm giúp nói giống người Nhật",
    shortLabel: "Từ đệm Aizuchi",
    icon: "spark",
    xp: 25,
    introHeading: "5 từ đệm cửa miệng giúp câu nói tự nhiên 200%",
    intro: [
      {
        id: "p4l2-1",
        romaji: "Eeto, chotto matte ne",
        romajiChunked: "Ee-to, · chot-to · mat-te ne",
        ja: "えーと、ちょっと待ってね",
        kana: "えーと、ちょっとまってね",
        vi: "Ờm, đợi mình chút nha",
        nuance:
          "Khi cần vài giây nhớ lại thông tin hoặc mở điện thoại tra cứu, đệm 'Eeto...' ở đầu câu giúp giữ nhịp hội thoại mượt mà thay vì im lặng."
      },
      {
        id: "p4l2-2",
        romaji: "Sokka, naruhodo ne",
        romajiChunked: "Sok-ka, · na-ru-ho-do ne",
        ja: "そっか、なるほどね",
        kana: "そっか、なるほどね",
        vi: "À ra vậy, hiểu rồi ha",
        nuance:
          "'Sokka' là biến âm đời thường của 'Sou ka' dùng gật gù với bạn bè cực hợp, nhưng lưu ý tránh nói 'naruhodo' trống không với cấp trên."
      },
      {
        id: "p4l2-3",
        romaji: "Yappari sou da yo ne",
        romajiChunked: "Yap-pa-ri · sou · da yo ne",
        ja: "やっぱりそうだよね",
        kana: "やっぱりそうだよね",
        vi: "Biết ngay mà, đúng là vậy nhỉ!",
        nuance:
          "'Yappari' xuất hiện dày đặc trong tiếng Nhật đời sống mỗi khi sự việc diễn ra đúng y như dự đoán hay linh cảm ban đầu của bạn."
      },
      {
        id: "p4l2-4",
        romaji: "Maa, daijoubu kana",
        romajiChunked: "Maa, · dai-jou-bu · ka-na",
        ja: "まあ、大丈夫かな",
        kana: "まあ、だいじょうぶかな",
        vi: "Chà, chắc là ổn thôi nhỉ",
        nuance:
          "Từ đệm 'Maa' làm dịu nỗi băn khoăn, đi cùng đuôi tự vấn 'kana' diễn tả cảm giác 'tạm thời chắc không sao đâu' rất đúng phong thái người Nhật."
      },
      {
        id: "p4l2-5",
        romaji: "Tashika ni sou kamo",
        romajiChunked: "Ta-shi-ka ni · sou · ka-mo",
        ja: "確かにそうかも",
        kana: "たしかにそうかも",
        vi: "Công nhận có khi đúng thế thật",
        nuance:
          "'Tashika ni' dùng để công nhận lý lẽ thuyết phục của người nói, kết hợp 'kamo' (rút từ kamoshirenai) giữ câu nói mềm mại và tinh tế."
      }
    ],
    exercises: [
      {
        id: "p4l2-ex1",
        type: "listening",
        prompt: "Nghe câu có từ đệm mở đầu và chọn nghĩa đúng:",
        audioText: "えーと、ちょっと待ってね",
        displayRef: { romaji: "Eeto, chotto matte ne", ja: "えーと、ちょっと待ってね" },
        options: [
          { id: "a", label: "Ờm, đợi mình chút nha" },
          { id: "b", label: "Biết ngay mà, đúng là vậy nhỉ!" },
          { id: "c", label: "Nhanh lên kẻo trễ tàu bây giờ" },
          { id: "d", label: "Mình về nhà trước đây nhé" }
        ],
        correctId: "a",
        explanation:
          "'Eeto' = ờm (từ đệm khi suy nghĩ), 'chotto matte ne' = đợi mình một chút nha."
      },
      {
        id: "p4l2-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Ờm, đợi mình chút nha\"",
        hintVi: "Ờm (Eeto,) + một chút (chotto) + đợi nha (matte ne)",
        audioText: "えーと、ちょっと待ってね",
        tokens: [
          { id: "t1", romaji: "Eeto,", ja: "えーと、" },
          { id: "t2", romaji: "chotto", ja: "ちょっと" },
          { id: "t3", romaji: "matte ne", ja: "待ってね" },
          { id: "t4", romaji: "kudasai", ja: "ください" },
          { id: "t5", romaji: "sokka", ja: "そっか" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation:
          "Eeto, + chotto + matte ne (えーと、ちょっと待ってね) — câu đệm xin chờ vài giây cực tự nhiên."
      },
      {
        id: "p4l2-ex3",
        type: "situation",
        prompt:
          "Bạn thắc mắc sao quán cà phê hôm nay đóng cửa, bạn thân giải thích: 'Thứ Tư hằng tuần quán nghỉ định kỳ đó'. Bạn gật gù vỡ lẽ:",
        mascotMood: "surprised",
        options: [
          {
            id: "a",
            romaji: "Eeto, chotto matte ne",
            ja: "えーと、ちょっと待ってね",
            vi: "Ờm, đợi mình chút nha"
          },
          {
            id: "b",
            romaji: "Sokka, naruhodo ne",
            ja: "そっか、なるほどね",
            vi: "À ra vậy, hiểu rồi ha"
          },
          {
            id: "c",
            romaji: "Maa, daijoubu kana",
            ja: "まあ、大丈夫かな",
            vi: "Chà, chắc là ổn thôi nhỉ"
          }
        ],
        correctId: "b",
        explanation:
          "Khi vừa nghe lời giải thích hợp lý và vỡ lẽ vấn đề, 'Sokka, naruhodo ne' là phản xạ aizuchi chuẩn người bản xứ!"
      },
      {
        id: "p4l2-ex4",
        type: "listening",
        prompt: "Nghe câu cảm thán đồng tình sau và chọn nghĩa đúng:",
        audioText: "やっぱりそうだよね",
        displayRef: { romaji: "Yappari sou da yo ne", ja: "やっぱりそうだよね" },
        options: [
          { id: "a", label: "Mình hoàn toàn không nghĩ vậy" },
          { id: "b", label: "Chà, chắc không ổn rồi" },
          { id: "c", label: "Ờm, để mình hỏi lại thầy giáo" },
          { id: "d", label: "Biết ngay mà, đúng là vậy nhỉ!" }
        ],
        correctId: "d",
        explanation:
          "'Yappari' = quả nhiên / biết ngay mà, 'sou da yo ne' = đúng là vậy nhỉ!"
      },
      {
        id: "p4l2-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Biết ngay mà, đúng là vậy nhỉ!\"",
        hintVi: "Biết ngay mà (Yappari) + đúng là vậy (sou da) + nhỉ (yo ne)",
        audioText: "やっぱりそうだよね",
        tokens: [
          { id: "t1", romaji: "Yappari", ja: "やっぱり" },
          { id: "t2", romaji: "sou da", ja: "そうだ" },
          { id: "t3", romaji: "yo ne", ja: "よね" },
          { id: "t4", romaji: "desu ka", ja: "ですか" },
          { id: "t5", romaji: "matte", ja: "待って" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation:
          "Yappari + sou da + yo ne (やっぱりそうだよね) — câu đồng tình cực sướng miệng khi đoán trúng!"
      },
      {
        id: "p4l2-ex6",
        type: "situation",
        prompt:
          "Trời hơi nhiều mây nhưng dự báo mưa chỉ 20%, bạn quyết định không mang ô dài cho đỡ vướng và tự nhủ nhẹ nhàng:",
        mascotMood: "happy",
        options: [
          {
            id: "a",
            romaji: "Sokka, naruhodo ne",
            ja: "そっか、なるほどね",
            vi: "À ra vậy, hiểu rồi ha"
          },
          {
            id: "b",
            romaji: "Yappari sou da yo ne",
            ja: "やっぱりそうだよね",
            vi: "Biết ngay mà, đúng là vậy nhỉ!"
          },
          {
            id: "c",
            romaji: "Maa, daijoubu kana",
            ja: "まあ、大丈夫かな",
            vi: "Chà, chắc là ổn thôi nhỉ"
          }
        ],
        correctId: "c",
        explanation:
          "'Maa, daijoubu kana' diễn tả đúng tâm trạng lạc quan vừa phải 'chà, chắc không sao đâu nhỉ'."
      },
      {
        id: "p4l2-ex7",
        type: "listening",
        prompt: "Nghe câu tán đồng mềm mại sau và chọn nghĩa tiếng Việt:",
        audioText: "確かにそうかも",
        displayRef: { romaji: "Tashika ni sou kamo", ja: "確かにそうかも" },
        options: [
          { id: "a", label: "Đợi mình một lát ở cửa ga nhé" },
          { id: "b", label: "Công nhận có khi đúng thế thật" },
          { id: "c", label: "Chắc chắn là sai hoàn toàn rồi" },
          { id: "d", label: "Hôm nay mình bận không đi được" }
        ],
        correctId: "b",
        explanation:
          "'Tashika ni' = quả thực / công nhận, 'sou kamo' = có khi đúng thế thật."
      },
      {
        id: "p4l2-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Công nhận có khi đúng thế thật\"",
        hintVi: "Công nhận (Tashika ni) + đúng thế (sou) + có lẽ (kamo)",
        audioText: "確かにそうかも",
        tokens: [
          { id: "t1", romaji: "Tashika ni", ja: "確かに" },
          { id: "t2", romaji: "sou", ja: "そう" },
          { id: "t3", romaji: "kamo", ja: "かも" },
          { id: "t4", romaji: "kana", ja: "かな" },
          { id: "t5", romaji: "masen", ja: "ません" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation:
          "Tashika ni + sou + kamo (確かにそうかも) — lời tán đồng tinh tế và cực kỳ tự nhiên."
      },
      {
        id: "p4l2-ex9",
        type: "situation",
        prompt:
          "Bạn thân góp ý: 'Giờ cao điểm bắt xe buýt dễ kẹt đường lắm, đi tàu điện ngầm có khi nhanh hơn á'. Ngẫm thấy rất có lý, bạn đáp:",
        mascotMood: "cheer",
        options: [
          {
            id: "a",
            romaji: "Tashika ni sou kamo",
            ja: "確かにそうかも",
            vi: "Công nhận có khi đúng thế thật"
          },
          {
            id: "b",
            romaji: "Eeto, chotto matte ne",
            ja: "えーと、ちょっと待ってね",
            vi: "Ờm, đợi mình chút nha"
          },
          {
            id: "c",
            romaji: "Maa, daijoubu kana",
            ja: "まあ、大丈夫かな",
            vi: "Chà, chắc là ổn thôi nhỉ"
          }
        ],
        correctId: "a",
        explanation:
          "Khi đối phương đưa ra góc nhìn thuyết phục, 'Tashika ni sou kamo' thể hiện sự lắng nghe và tán thành khéo léo."
      }
    ]
  },
  {
    id: "p4-l3",
    part: 4,
    order: 3,
    title: "Bày tỏ cảm xúc thật sống động",
    shortLabel: "Cảm xúc",
    icon: "heart",
    xp: 25,
    introHeading: "5 câu bọc lộ vui, bất ngờ, mệt, tiếc nuối",
    intro: [
      {
        id: "p4l3-1",
        romaji: "Meccha ureshii!",
        romajiChunked: "Mec-cha · u-re-shi-i!",
        ja: "めっちゃ嬉しい！",
        kana: "めっちゃうれしい！",
        vi: "Vui dã man luôn!",
        nuance:
          "'Meccha' vốn xuất phát từ phương ngữ Kansai nhưng nay người trẻ khắp nước Nhật đều dùng thay 'totemo' để bộc lộ niềm vui bùng nổ với bạn bè."
      },
      {
        id: "p4l3-2",
        romaji: "Uso! Hontou ni?",
        romajiChunked: "U-so! · Hon-tou ni?",
        ja: "うそ！本当に？",
        kana: "うそ！ほんとうに？",
        vi: "Đùa à! Thật không vậy?",
        nuance:
          "'Uso!' nghĩa gốc là 'nói dối', nhưng trong hội thoại bạn bè lại là tiếng thốt kinh ngạc kiểu 'Đùa hả!' chứ hoàn toàn không mang ý trách móc."
      },
      {
        id: "p4l3-3",
        romaji: "Kyou wa chotto tsukareta na",
        romajiChunked: "Kyou wa · chot-to · tsu-ka-re-ta na",
        ja: "今日はちょっと疲れたな",
        kana: "きょうはちょっとつかれたな",
        vi: "Hôm nay hơi mệt rồi đây",
        nuance:
          "Đệm thêm 'chotto' (hơi một chút) cùng trợ từ cảm thán 'na' giúp lời than mệt nghe nhẹ nhàng, tự sự mà không gây nặng nề cho người bên cạnh."
      },
      {
        id: "p4l3-4",
        romaji: "Zannen, mata kondo ne",
        romajiChunked: "Zan-nen, · ma-ta · kon-do ne",
        ja: "残念、また今度ね",
        kana: "ざんねん、またこんどね",
        vi: "Tiếc quá, để dịp khác nha",
        nuance:
          "Combo ứng xử tinh tế khi lỡ hẹn với bạn bè: vừa bày tỏ sự tiếc nuối thật lòng ('Zannen'), vừa mở lời hẹn lần tới ('mata kondo ne')."
      },
      {
        id: "p4l3-5",
        romaji: "Hotto shita!",
        romajiChunked: "Hot-to · shi-ta!",
        ja: "ほっとした！",
        kana: "ほっとした！",
        vi: "Thở phào nhẹ nhõm!",
        nuance:
          "Từ tượng thanh 'hotto' mô phỏng hơi thở trút bỏ gánh nặng, cực chuẩn để thốt lên khi tìm lại được đồ thất lạc hay vừa qua kỳ thi căng thẳng."
      }
    ],
    exercises: [
      {
        id: "p4l3-ex1",
        type: "listening",
        prompt: "Nghe câu bộc lộ cảm xúc sau và chọn nghĩa đúng:",
        audioText: "めっちゃ嬉しい！",
        displayRef: { romaji: "Meccha ureshii!", ja: "めっちゃ嬉しい！" },
        options: [
          { id: "a", label: "Hôm nay hơi mệt rồi đây" },
          { id: "b", label: "Tiếc quá, để dịp khác nha" },
          { id: "c", label: "Vui dã man luôn!" },
          { id: "d", label: "Món này cay quá đi mất!" }
        ],
        correctId: "c",
        explanation:
          "'Meccha' = cực kỳ / dã man (văn nói thân mật), 'ureshii' = vui sướng!"
      },
      {
        id: "p4l3-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Đùa à! Thật không vậy?\"",
        hintVi: "Đùa à! (Uso!) + thật không vậy? (Hontou ni?)",
        audioText: "うそ！本当に？",
        tokens: [
          { id: "t1", romaji: "Uso!", ja: "うそ！" },
          { id: "t2", romaji: "Hontou ni?", ja: "本当に？" },
          { id: "t3", romaji: "Zannen", ja: "残念" },
          { id: "t4", romaji: "desu ka", ja: "ですか" }
        ],
        correctOrder: ["t1", "t2"],
        explanation:
          "Uso! + Hontou ni? (うそ！本当に？) — phản xạ ngạc nhiên sống động như phim Nhật."
      },
      {
        id: "p4l3-ex3",
        type: "situation",
        prompt:
          "Bạn thân bất ngờ tặng bạn chiếc móc khóa linh vật phiên bản giới hạn mà bạn săn lùng mãi. Bạn reo lên sung sướng:",
        mascotMood: "cheer",
        options: [
          {
            id: "a",
            romaji: "Meccha ureshii!",
            ja: "めっちゃ嬉しい！",
            vi: "Vui dã man luôn!"
          },
          {
            id: "b",
            romaji: "Zannen, mata kondo ne",
            ja: "残念、また今度ね",
            vi: "Tiếc quá, để dịp khác nha"
          },
          {
            id: "c",
            romaji: "Kyou wa chotto tsukareta na",
            ja: "今日はちょっと疲れたな",
            vi: "Hôm nay hơi mệt rồi đây"
          }
        ],
        correctId: "a",
        explanation:
          "Nhận quà bất ngờ từ bạn thân mà reo lên 'Meccha ureshii!' thì người tặng cũng mát lòng hết cỡ!"
      },
      {
        id: "p4l3-ex4",
        type: "listening",
        prompt: "Nghe lời tâm sự cuối ngày sau và chọn nghĩa đúng:",
        audioText: "今日はちょっと疲れたな",
        displayRef: {
          romaji: "Kyou wa chotto tsukareta na",
          ja: "今日はちょっと疲れたな"
        },
        options: [
          { id: "a", label: "Đùa à! Thật không vậy?" },
          { id: "b", label: "Hôm nay hơi mệt rồi đây" },
          { id: "c", label: "Thở phào nhẹ nhõm!" },
          { id: "d", label: "Ngày mai đi chơi công viên nhé" }
        ],
        correctId: "b",
        explanation:
          "'Kyou wa' = hôm nay, 'chotto tsukareta na' = hơi mệt rồi đây (giọng tự sự nhẹ nhàng)."
      },
      {
        id: "p4l3-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Hôm nay hơi mệt rồi đây\"",
        hintVi: "Hôm nay (Kyou wa) + hơi (chotto) + mệt rồi đây (tsukareta na)",
        audioText: "今日はちょっと疲れたな",
        tokens: [
          { id: "t1", romaji: "Kyou wa", ja: "今日は" },
          { id: "t2", romaji: "chotto", ja: "ちょっと" },
          { id: "t3", romaji: "tsukareta na", ja: "疲れたな" },
          { id: "t4", romaji: "ureshii", ja: "嬉しい" },
          { id: "t5", romaji: "ashita", ja: "明日" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation:
          "Kyou wa + chotto + tsukareta na (今日はちょっと疲れたな) — câu cảm thán xả hơi cuối ngày rất tự nhiên."
      },
      {
        id: "p4l3-ex6",
        type: "situation",
        prompt:
          "Bạn rủ cậu bạn đi lễ hội pháo hoa tối thứ Bảy, nhưng bạn ấy báo hôm đó kẹt lịch làm thêm mất rồi. Bạn đáp lại sao cho ấm áp?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Uso! Hontou ni?", ja: "うそ！本当に？", vi: "Đùa à! Thật không vậy?" },
          { id: "b", romaji: "Hotto shita!", ja: "ほっとした！", vi: "Thở phào nhẹ nhõm!" },
          {
            id: "c",
            romaji: "Zannen, mata kondo ne",
            ja: "残念、また今度ね",
            vi: "Tiếc quá, để dịp khác nha"
          }
        ],
        correctId: "c",
        explanation:
          "'Zannen, mata kondo ne' vừa cho bạn thấy mình rất mong đi cùng, vừa không làm bạn áy náy vì bận việc."
      },
      {
        id: "p4l3-ex7",
        type: "listening",
        prompt: "Nghe câu cảm thán ngắn sau và chọn đúng tâm trạng:",
        audioText: "ほっとした！",
        displayRef: { romaji: "Hotto shita!", ja: "ほっとした！" },
        options: [
          { id: "a", label: "Giận sôi máu luôn!" },
          { id: "b", label: "Đói bụng quá chừng!" },
          { id: "c", label: "Tiếc đứt ruột luôn!" },
          { id: "d", label: "Thở phào nhẹ nhõm!" }
        ],
        correctId: "d",
        explanation:
          "'Hotto shita!' diễn tả cảm giác trút được gánh nặng lo âu, nhẹ cả người."
      },
      {
        id: "p4l3-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Tiếc quá, để dịp khác nha\"",
        hintVi: "Tiếc quá (Zannen,) + hẹn lại (mata) + dịp khác nha (kondo ne)",
        audioText: "残念、また今度ね",
        tokens: [
          { id: "t1", romaji: "Zannen,", ja: "残念、" },
          { id: "t2", romaji: "mata", ja: "また" },
          { id: "t3", romaji: "kondo ne", ja: "今度ね" },
          { id: "t4", romaji: "hotto", ja: "ほっと" },
          { id: "t5", romaji: "shita", ja: "した" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation:
          "Zannen, + mata + kondo ne (残念、また今度ね) — mẫu câu hẹn dịp khác cực kỳ thông dụng."
      },
      {
        id: "p4l3-ex9",
        type: "situation",
        prompt:
          "Tưởng đâu để quên hộ chiếu ở khách sạn, bạn hốt hoảng mở balo kiểm tra và thấy nó nằm ngay ngắn ở ngăn trong. Bạn thở phào:",
        mascotMood: "surprised",
        options: [
          {
            id: "a",
            romaji: "Kyou wa chotto tsukareta na",
            ja: "今日はちょっと疲れたな",
            vi: "Hôm nay hơi mệt rồi đây"
          },
          { id: "b", romaji: "Hotto shita!", ja: "ほっとした！", vi: "Thở phào nhẹ nhõm!" },
          {
            id: "c",
            romaji: "Zannen, mata kondo ne",
            ja: "残念、また今度ね",
            vi: "Tiếc quá, để dịp khác nha"
          }
        ],
        correctId: "b",
        explanation:
          "Khoảnh khắc thoát tim vì tìm thấy đồ quan trọng chính là lúc chuẩn nhất để thốt lên 'Hotto shita!'."
      }
    ]
  }
];
