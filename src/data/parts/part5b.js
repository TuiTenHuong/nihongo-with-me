export const PART5_LESSONS_B = [
  {
    id: "p5-l4",
    part: 5,
    order: 4,
    title: "Phản biện lịch sự & Đưa đề xuất",
    shortLabel: "Phản biện",
    icon: "spark",
    xp: 30,
    introHeading: "5 cách góp ý ngược chiều không làm mất lòng đối tác",
    intro: [
      {
        id: "p5l4-1",
        romaji: "Ossharu toori desu ga, betsu no an mo arimasu",
        romajiChunked: "Os-sha-ru · too-ri de-su ga, · be-tsu no an mo · a-ri-ma-su",
        ja: "おっしゃる通りですが、別の案もあります",
        kana: "おっしゃるとおりですが、べつのあんもあります",
        vi: "Đúng như anh/chị nói, nhưng cũng có một phương án khác ạ",
        nuance: "Nghệ thuật phản biện kiểu Nhật: luôn ghi nhận góc nhìn của đối phương trước bằng tôn kính ngữ 'Ossharu toori' rồi mới mở ra phương án thay thế."
      },
      {
        id: "p5l4-2",
        romaji: "Kono houhou wa ikaga deshou ka",
        romajiChunked: "Ko-no · hou-hou wa · i-ka-ga · de-shou ka",
        ja: "この方法はいかがでしょうか",
        kana: "このほうほうはいかがでしょうか",
        vi: "Cách làm này anh/chị thấy thế nào ạ?",
        nuance: "Đuôi 'ikaga deshou ka' biến lời đề xuất thành câu hỏi tham khảo ý kiến đầy tôn trọng, giúp cấp trên và đối tác dễ dàng gật đầu."
      },
      {
        id: "p5l4-3",
        romaji: "Chotto muzukashii kamoshiremasen",
        romajiChunked: "Chot-to · mu-zu-ka-shii · ka-mo-shi-re-ma-sen",
        ja: "ちょっと難しいかもしれません",
        kana: "ちょっとむずかしいかもしれません",
        vi: "E là hơi khó thực hiện một chút ạ",
        nuance: "Cách từ chối khéo kinh điển trong đàm phán Nhật: đệm thêm 'kamoshiremasen' (có lẽ) để giảm va chạm thay vì nói thẳng 'Dekimasen'."
      },
      {
        id: "p5l4-4",
        romaji: "Mou sukoshi kentou sasete kudasai",
        romajiChunked: "Mou su-ko-shi · ken-tou · sa-se-te · ku-da-sa-i",
        ja: "もう少し検討させてください",
        kana: "もうすこしけんとうさせてください",
        vi: "Xin hãy cho chúng tôi cân nhắc thêm một chút",
        nuance: "Câu đệm vàng khi chưa thể chốt quyết định ngay tại bàn họp, vừa giữ thế chủ động bàn bạc nội bộ vừa thể hiện sự nghiêm túc."
      },
      {
        id: "p5l4-5",
        romaji: "Kono you ni kaizen shitara dou deshou ka",
        romajiChunked: "Ko-no you ni · ka-i-zen · shi-ta-ra · dou de-shou ka",
        ja: "このように改善したらどうでしょうか",
        kana: "このようにかいぜんしたらどうでしょうか",
        vi: "Nếu cải tiến theo hướng này thì sao ạ?",
        nuance: "Tinh thần 'Kaizen' (cải tiến liên tục) luôn được đánh giá rất cao ở công ty Nhật khi bạn nêu vấn đề kèm ngay giải pháp gợi mở."
      }
    ],
    exercises: [
      {
        id: "p5l4-ex1",
        type: "listening",
        prompt: "Nghe câu phản biện khéo léo trong cuộc họp và chọn nghĩa đúng:",
        audioText: "おっしゃる通りですが、別の案もあります",
        displayRef: { romaji: "Ossharu toori desu ga, betsu no an mo arimasu", ja: "おっしゃる通りですが、別の案もあります" },
        options: [
          { id: "a", label: "Xin hãy cho chúng tôi cân nhắc thêm một chút" },
          { id: "b", label: "Đúng như anh/chị nói, nhưng cũng có một phương án khác ạ" },
          { id: "c", label: "Cách làm này anh/chị thấy thế nào ạ?" },
          { id: "d", label: "Tôi hoàn toàn không đồng ý với phương án đó" }
        ],
        correctId: "b",
        explanation: "'Ossharu toori desu' là tôn kính ngữ công nhận lời đối phương rất đúng, giúp phần đề xuất 'betsu no an' phía sau được lắng nghe thiện cảm."
      },
      {
        id: "p5l4-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Cách làm này anh/chị thấy thế nào ạ?\"",
        hintVi: "Cách làm này (Kono houhou wa) → thấy thế nào [trang trọng] (ikaga + deshou ka)",
        audioText: "この方法はいかがでしょうか",
        tokens: [
          { id: "t1", romaji: "Kono houhou wa", ja: "この方法は" },
          { id: "t2", romaji: "ikaga", ja: "いかが" },
          { id: "t3", romaji: "deshou ka", ja: "でしょうか" },
          { id: "t4", romaji: "muzukashii", ja: "難しい" },
          { id: "t5", romaji: "kudasai", ja: "ください" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "この方法はいかがでしょうか (Kono houhou wa ikaga deshou ka) là mẫu câu đưa ra giải pháp mềm mỏng và chuyên nghiệp bậc nhất."
      },
      {
        id: "p5l4-ex3",
        type: "situation",
        prompt: "Đối tác muốn đẩy lịch bàn giao sớm hơn 1 tuần nhưng khối lượng kiểm thử hiện tại không cho phép làm gấp như vậy. Bạn từ chối khéo theo phong cách Nhật thế nào?",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "Zettai muri desu!", ja: "絶対無理です！", vi: "Tuyệt đối bất khả thi!" },
          { id: "b", romaji: "Chotto muzukashii kamoshiremasen", ja: "ちょっと難しいかもしれません", vi: "E là hơi khó thực hiện một chút ạ" },
          { id: "c", romaji: "Kono houhou wa ikaga deshou ka", ja: "この方法はいかがでしょうか", vi: "Cách làm này anh/chị thấy thế nào ạ?" }
        ],
        correctId: "b",
        explanation: "Trong văn hóa kinh doanh Nhật, 'Chotto muzukashii kamoshiremasen' được hiểu là lời từ chối lịch thiệp mà không làm đối tác mất mặt."
      },
      {
        id: "p5l4-ex4",
        type: "listening",
        prompt: "Nghe câu trả lời trên bàn đàm phán và chọn ý nghĩa chính xác:",
        audioText: "もう少し検討させてください",
        displayRef: { romaji: "Mou sukoshi kentou sasete kudasai", ja: "もう少し検討させてください" },
        options: [
          { id: "a", label: "Nếu cải tiến theo hướng này thì sao ạ?" },
          { id: "b", label: "E là hơi khó thực hiện một chút ạ" },
          { id: "c", label: "Chúng tôi quyết định ký hợp đồng ngay bây giờ" },
          { id: "d", label: "Xin hãy cho chúng tôi cân nhắc thêm một chút" }
        ],
        correctId: "d",
        explanation: "'Kentou' (検討) nghĩa là xem xét/cân nhắc kỹ lưỡng — từ khóa xuất hiện thường xuyên trong các buổi thương thảo tại Nhật."
      },
      {
        id: "p5l4-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Nếu cải tiến theo hướng này thì sao ạ?\"",
        hintVi: "Theo hướng này (Kono you ni) → nếu cải tiến (kaizen shitara) → thì sao ạ (dou deshou ka)",
        audioText: "このように改善したらどうでしょうか",
        tokens: [
          { id: "t1", romaji: "Kono you ni", ja: "このように" },
          { id: "t2", romaji: "kaizen shitara", ja: "改善したら" },
          { id: "t3", romaji: "dou deshou ka", ja: "どうでしょうか" },
          { id: "t4", romaji: "kentou sasete", ja: "検討させて" },
          { id: "t5", romaji: "kamoshiremasen", ja: "かもしれません" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "このように改善したらどうでしょうか thể hiện tư duy Kaizen chủ động mà mọi quản lý Nhật đều đánh giá cao."
      },
      {
        id: "p5l4-ex6",
        type: "situation",
        prompt: "Khách hàng nêu một ý tưởng quảng bá rất hợp lý, nhưng bạn cũng có sẵn một phương án khác tối ưu ngân sách hơn và muốn gợi ý mà không bác bỏ lời khách. Bạn nói gì?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Ossharu toori desu ga, betsu no an mo arimasu", ja: "おっしゃる通りですが、別の案もあります", vi: "Đúng như anh/chị nói, nhưng cũng có một phương án khác ạ" },
          { id: "b", romaji: "Iie, sore wa chigaimasu", ja: "いいえ、それは違います", vi: "Không, cái đó sai rồi" },
          { id: "c", romaji: "Chotto muzukashii kamoshiremasen", ja: "ちょっと難しいかもしれません", vi: "E là hơi khó thực hiện một chút ạ" }
        ],
        correctId: "a",
        explanation: "Công nhận trước ('Ossharu toori desu ga...') rồi mới mở hướng mới ('...betsu no an mo arimasu') là bí quyết giao tiếp đắc nhân tâm tại Nhật."
      },
      {
        id: "p5l4-ex7",
        type: "listening",
        prompt: "Nghe câu phản hồi tinh tế này và chọn sắc thái nghĩa đúng:",
        audioText: "ちょっと難しいかもしれません",
        displayRef: { romaji: "Chotto muzukashii kamoshiremasen", ja: "ちょっと難しいかもしれません" },
        options: [
          { id: "a", label: "E là hơi khó thực hiện một chút ạ (từ chối khéo)" },
          { id: "b", label: "Việc này rất dễ, chúng tôi làm được ngay" },
          { id: "c", label: "Nếu cải tiến theo hướng này thì sao ạ?" },
          { id: "d", label: "Cách làm này anh/chị thấy thế nào ạ?" }
        ],
        correctId: "a",
        explanation: "Khi đối tác Nhật nói 'Chotto muzukashii kamoshiremasen', hãy hiểu tinh ý rằng yêu cầu đó hiện khó có thể đáp ứng."
      },
      {
        id: "p5l4-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Xin hãy cho chúng tôi cân nhắc thêm một chút\"",
        hintVi: "Thêm một chút (Mou sukoshi) → cân nhắc (kentou) → xin cho phép làm (sasete kudasai)",
        audioText: "もう少し検討させてください",
        tokens: [
          { id: "t1", romaji: "Mou sukoshi", ja: "もう少し" },
          { id: "t2", romaji: "kentou", ja: "検討" },
          { id: "t3", romaji: "sasete kudasai", ja: "させてください" },
          { id: "t4", romaji: "kaizen", ja: "改善" },
          { id: "t5", romaji: "deshou ka", ja: "でしょうか" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "もう少し検討させてください (Mou sukoshi kentou sasete kudasai) giúp bạn có thêm thời gian trao đổi nội bộ trước khi đưa ra cam kết cuối cùng."
      },
      {
        id: "p5l4-ex9",
        type: "situation",
        prompt: "Nhà cung cấp đề nghị thay đổi điều khoản thanh toán ngay trong buổi họp. Vì cần báo cáo và thống nhất lại với ban giám đốc trước khi trả lời, bạn nói câu nào?",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Ima sugu kimemasu!", ja: "今すぐ決めます！", vi: "Tôi tự quyết ngay bây giờ!" },
          { id: "b", romaji: "Kono you ni kaizen shitara dou deshou ka", ja: "このように改善したらどうでしょうか", vi: "Nếu cải tiến theo hướng này thì sao ạ?" },
          { id: "c", romaji: "Mou sukoshi kentou sasete kudasai", ja: "もう少し検討させてください", vi: "Xin hãy cho chúng tôi cân nhắc thêm một chút" }
        ],
        correctId: "c",
        explanation: "Không tự ý hứa hẹn vượt thẩm quyền mà xin thêm thời gian 'Mou sukoshi kentou sasete kudasai' là tác phong làm việc rất đáng tin cậy ở Nhật."
      }
    ]
  },
  {
    id: "p5-l5",
    part: 5,
    order: 5,
    title: "Xử lý tình huống khó xử",
    shortLabel: "Xử lý khó",
    icon: "bow",
    xp: 35,
    introHeading: "5 câu giữ uy tín khi trễ tàu, xảy ra lỗi công việc",
    intro: [
      {
        id: "p5l5-1",
        romaji: "Moushiwake gozaimasen deshita",
        romajiChunked: "Mou-shi-wa-ke · go-za-i-ma-sen · de-shi-ta",
        ja: "申し訳ございませんでした",
        kana: "もうしわけございませんでした",
        vi: "Thành thật vô cùng xin lỗi ạ",
        nuance: "Khi xảy ra sai sót công việc hay trễ hẹn với khách hàng, tuyệt đối không dùng 'Gomen nasai' hay 'Sumimasen' mà phải dùng câu xin lỗi trang trọng này."
      },
      {
        id: "p5l5-2",
        romaji: "Sugu ni taiou itashimasu",
        romajiChunked: "Su-gu ni · ta-i-ou · i-ta-shi-ma-su",
        ja: "すぐに対応いたします",
        kana: "すぐにたいおういたします",
        vi: "Tôi sẽ xử lý ngay lập tức ạ",
        nuance: "Đi liền ngay sau lời xin lỗi phải là cam kết hành động nhanh bằng khiêm nhường ngữ 'taiou itashimasu' để trấn an cấp trên và đối tác."
      },
      {
        id: "p5l5-3",
        romaji: "Densha no chien de juppun okuremasu",
        romajiChunked: "Den-sha no · chi-en de · jup-pun · o-ku-re-ma-su",
        ja: "電車の遅延で10分遅れます",
        kana: "でんしゃのちえんでじゅっぷんおくれます",
        vi: "Do tàu trễ nên tôi sẽ đến muộn 10 phút ạ",
        nuance: "Quy tắc đi làm tại Nhật: ngay khi tàu trễ phải báo trước giờ hẹn kèm số phút dự kiến và nhớ lấy giấy chứng nhận trễ tàu (Chien shoumeisho) ở cổng ga."
      },
      {
        id: "p5l5-4",
        romaji: "Gen'in o shirabete houkoku shimasu",
        romajiChunked: "Gen-in o · shi-ra-be-te · hou-ko-ku · shi-ma-su",
        ja: "原因を調べて報告します",
        kana: "げんいんをしらべてほうこくします",
        vi: "Tôi sẽ tìm hiểu nguyên nhân và báo cáo lại",
        nuance: "Văn hóa quản trị Nhật kỵ nhất việc đoán mò khi có sự cố; cam kết điều tra rõ nguyên nhân gốc rễ rồi báo cáo là cách giữ chữ tín tốt nhất."
      },
      {
        id: "p5l5-5",
        romaji: "Gokyouryoku arigatou gozaimasu",
        romajiChunked: "Go-kyou-ryo-ku · a-ri-ga-tou · go-za-i-ma-su",
        ja: "ご協力ありがとうございます",
        kana: "ごきょうりょくありがとうございます",
        vi: "Xin cảm ơn sự hợp tác của anh/chị",
        nuance: "Câu kết email chuẩn mực khi nhờ các phòng ban phối hợp hoặc sau khi cùng nhau xử lý xong một tình huống gấp."
      }
    ],
    exercises: [
      {
        id: "p5l5-ex1",
        type: "listening",
        prompt: "Nghe lời xin lỗi trang trọng nhất trong môi trường công việc và chọn nghĩa đúng:",
        audioText: "申し訳ございませんでした",
        displayRef: { romaji: "Moushiwake gozaimasen deshita", ja: "申し訳ございませんでした" },
        options: [
          { id: "a", label: "Xin cảm ơn sự hợp tác của anh/chị" },
          { id: "b", label: "Tôi sẽ xử lý ngay lập tức ạ" },
          { id: "c", label: "Thành thật vô cùng xin lỗi ạ" },
          { id: "d", label: "Do tàu trễ nên tôi sẽ đến muộn 10 phút ạ" }
        ],
        correctId: "c",
        explanation: "'Moushiwake gozaimasen deshita' (申し訳ございませんでした) là lời nhận lỗi chân thành và nghiêm túc nhất trước cấp trên hoặc khách hàng."
      },
      {
        id: "p5l5-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Tôi sẽ xử lý ngay lập tức ạ\"",
        hintVi: "Ngay lập tức (Sugu ni) → xử lý/ứng phó (taiou) → xin làm [khiêm nhường] (itashimasu)",
        audioText: "すぐに対応いたします",
        tokens: [
          { id: "t1", romaji: "Sugu ni", ja: "すぐに" },
          { id: "t2", romaji: "taiou", ja: "対応" },
          { id: "t3", romaji: "itashimasu", ja: "いたします" },
          { id: "t4", romaji: "okuremasu", ja: "遅れます" },
          { id: "t5", romaji: "deshita", ja: "でした" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "すぐに対応いたします (Sugu ni taiou itashimasu) cho khách hàng thấy trách nhiệm và tốc độ phản ứng chuyên nghiệp của bạn."
      },
      {
        id: "p5l5-ex3",
        type: "situation",
        prompt: "8h35 sáng trên đường tới văn phòng ở Shinjuku, tuyến tàu của bạn dừng khẩn cấp khiến bạn dự kiến muộn khoảng 10 phút. Bạn nhắn ngay cho quản lý câu nào?",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "Densha no chien de juppun okuremasu", ja: "電車の遅延で10分遅れます", vi: "Do tàu trễ nên tôi sẽ đến muộn 10 phút ạ" },
          { id: "b", romaji: "Gokyouryoku arigatou gozaimasu", ja: "ご協力ありがとうございます", vi: "Xin cảm ơn sự hợp tác của anh/chị" },
          { id: "c", romaji: "Gen'in o shirabete houkoku shimasu", ja: "原因を調べて報告します", vi: "Tôi sẽ tìm hiểu nguyên nhân và báo cáo lại" }
        ],
        correctId: "a",
        explanation: "Nêu rõ lý do 'Densha no chien de' kèm con số ước tính cụ thể 'juppun okuremasu' giúp quản lý chủ động sắp xếp cuộc họp đầu giờ."
      },
      {
        id: "p5l5-ex4",
        type: "listening",
        prompt: "Nghe câu cam kết khi phát sinh sự cố kỹ thuật và chọn nghĩa đúng:",
        audioText: "原因を調べて報告します",
        displayRef: { romaji: "Gen'in o shirabete houkoku shimasu", ja: "原因を調べて報告します" },
        options: [
          { id: "a", label: "Do tàu trễ nên tôi sẽ đến muộn 10 phút ạ" },
          { id: "b", label: "Tôi sẽ tìm hiểu nguyên nhân và báo cáo lại" },
          { id: "c", label: "Thành thật vô cùng xin lỗi ạ" },
          { id: "d", label: "Xin cảm ơn sự hợp tác của anh/chị" }
        ],
        correctId: "b",
        explanation: "'Gen'in' (原因) = nguyên nhân, 'shirabete houkoku shimasu' = kiểm tra/tìm hiểu rồi báo cáo lại."
      },
      {
        id: "p5l5-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Thành thật vô cùng xin lỗi ạ\"",
        hintVi: "Cụm xin lỗi kính ngữ cao nhất: Moushiwake + gozaimasen + deshita",
        audioText: "申し訳ございませんでした",
        tokens: [
          { id: "t1", romaji: "Moushiwake", ja: "申し訳" },
          { id: "t2", romaji: "gozaimasen", ja: "ございません" },
          { id: "t3", romaji: "deshita", ja: "でした" },
          { id: "t4", romaji: "arigatou", ja: "ありがとう" },
          { id: "t5", romaji: "itashimasu", ja: "いたします" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "申し訳ございませんでした (Moushiwake gozaimasen deshita) là mẫu câu bắt buộc phải thuộc lòng khi làm việc trong môi trường doanh nghiệp Nhật."
      },
      {
        id: "p5l5-ex6",
        type: "situation",
        prompt: "Báo cáo doanh thu tuần vừa xuất ra bị lệch số liệu và trưởng phòng hỏi nguyên nhân tại sao. Khi chưa kiểm tra log hệ thống, bạn trả lời sao để giữ uy tín?",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "Tabun daijoubu da to omoimasu", ja: "たぶん大丈夫だと思います", vi: "Chắc là không sao đâu ạ" },
          { id: "b", romaji: "Gen'in o shirabete houkoku shimasu", ja: "原因を調べて報告します", vi: "Tôi sẽ tìm hiểu nguyên nhân và báo cáo lại" },
          { id: "c", romaji: "Densha no chien de juppun okuremasu", ja: "電車の遅延で10分遅れます", vi: "Do tàu trễ nên tôi sẽ đến muộn 10 phút ạ" }
        ],
        correctId: "b",
        explanation: "Tránh trả lời phỏng đoán cảm tính ('tabun...'); cam kết 'Gen'in o shirabete houkoku shimasu' thể hiện tác phong làm việc chuẩn xác và có trách nhiệm."
      },
      {
        id: "p5l5-ex7",
        type: "listening",
        prompt: "Nghe câu kết thư trang trọng và chọn nghĩa tiếng Việt đúng:",
        audioText: "ご協力ありがとうございます",
        displayRef: { romaji: "Gokyouryoku arigatou gozaimasu", ja: "ご協力ありがとうございます" },
        options: [
          { id: "a", label: "Tôi sẽ xử lý ngay lập tức ạ" },
          { id: "b", label: "Thành thật vô cùng xin lỗi ạ" },
          { id: "c", label: "Tôi sẽ tìm hiểu nguyên nhân và báo cáo lại" },
          { id: "d", label: "Xin cảm ơn sự hợp tác của anh/chị" }
        ],
        correctId: "d",
        explanation: "'Gokyouryoku' (ご協力) là sự hợp tác/phối hợp hỗ trợ, câu cảm ơn này tạo thiện cảm rất lớn khi làm việc liên phòng ban."
      },
      {
        id: "p5l5-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Do tàu trễ nên tôi sẽ đến muộn 10 phút ạ\"",
        hintVi: "Do tàu trễ (Densha no chien de) → 10 phút (juppun) → đến muộn (okuremasu)",
        audioText: "電車の遅延で10分遅れます",
        tokens: [
          { id: "t1", romaji: "Densha no chien de", ja: "電車の遅延で" },
          { id: "t2", romaji: "juppun", ja: "10分" },
          { id: "t3", romaji: "okuremasu", ja: "遅れます" },
          { id: "t4", romaji: "shirabete", ja: "調べて" },
          { id: "t5", romaji: "houkoku shimasu", ja: "報告します" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "電車の遅延で10分遅れます (Densha no chien de juppun okuremasu) — ngắn gọn, rõ lý do và nêu chính xác thời gian dự kiến trễ."
      },
      {
        id: "p5l5-ex9",
        type: "situation",
        prompt: "Các đồng nghiệp bộ phận kế toán vừa ưu tiên rà soát gấp chứng từ giúp đội bạn kịp khóa sổ trước 17h. Khi gửi email xác nhận hoàn tất, bạn kết thư bằng câu nào?",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Moushiwake gozaimasen deshita", ja: "申し訳ございませんでした", vi: "Thành thật vô cùng xin lỗi ạ" },
          { id: "b", romaji: "Densha no chien de juppun okuremasu", ja: "電車の遅延で10分遅れます", vi: "Do tàu trễ nên tôi sẽ đến muộn 10 phút ạ" },
          { id: "c", romaji: "Gokyouryoku arigatou gozaimasu", ja: "ご協力ありがとうございます", vi: "Xin cảm ơn sự hợp tác của anh/chị" }
        ],
        correctId: "c",
        explanation: "Gửi lời tri ân 'Gokyouryoku arigatou gozaimasu' giúp xây dựng mối quan hệ bền chặt và thuận lợi cho những lần phối hợp tiếp theo."
      }
    ]
  },
  {
    id: "p5-l6",
    part: 5,
    order: 6,
    title: "Trò chuyện sâu về kế hoạch tương lai",
    shortLabel: "Tương lai",
    icon: "trophy",
    xp: 35,
    introHeading: "5 câu chia sẻ ước mơ & mục tiêu sự nghiệp tại Nhật",
    intro: [
      {
        id: "p5l6-1",
        romaji: "Shourai wa Nihon de hatarakitai desu",
        romajiChunked: "Shou-ra-i wa · Ni-hon de · ha-ta-ra-ki-ta-i · de-su",
        ja: "将来は日本で働きたいです",
        kana: "しょうらいはにほんではたらきたいです",
        vi: "Tương lai tôi muốn làm việc tại Nhật",
        nuance: "Câu mở đầu truyền cảm hứng khi phỏng vấn xin việc hoặc trò chuyện sâu với người Nhật về định hướng gắn bó lâu dài."
      },
      {
        id: "p5l6-2",
        romaji: "Motto Nihongo ga jouzu ni naritai desu",
        romajiChunked: "Mot-to · Ni-hon-go ga · jou-zu ni · na-ri-ta-i · de-su",
        ja: "もっと日本語が上手になりたいです",
        kana: "もっとにほんごがじょうずになりたいです",
        vi: "Tôi muốn giỏi tiếng Nhật hơn nữa",
        nuance: "Khi được người Nhật khen 'Nihongo ga jouzu desu ne!', đáp lại bằng câu này vừa khiêm tốn đúng văn hóa Nhật vừa toát lên tinh thần cầu tiến."
      },
      {
        id: "p5l6-3",
        romaji: "Atarashii bun'ya ni chousen shite imasu",
        romajiChunked: "A-ta-ra-shii · bun-ya ni · chou-sen · shi-te i-ma-su",
        ja: "新しい分野に挑戦しています",
        kana: "あたらしいぶんやにちょうせんしています",
        vi: "Tôi đang thử sức ở một lĩnh vực mới",
        nuance: "Từ 'chousen' (thử thách/dấn thân) mang năng lượng tích cực rất được nhà tuyển dụng và quản lý Nhật trân trọng."
      },
      {
        id: "p5l6-4",
        romaji: "Kotoshi chuu ni N2 o mezashite imasu",
        romajiChunked: "Ko-to-shi chuu ni · N2 o · me-za-shi-te · i-ma-su",
        ja: "今年中にN2を目指しています",
        kana: "ことしちゅうにエヌにをめざしています",
        vi: "Trong năm nay tôi đang đặt mục tiêu đạt N2",
        nuance: "Nêu mục tiêu cụ thể kèm mốc thời gian ('kotoshi chuu ni' - ngay trong năm nay) và động từ 'mezasu' cho thấy lộ trình phấn đấu rất rõ ràng."
      },
      {
        id: "p5l6-5",
        romaji: "Korekara mo seichou shi tsuzuketai desu",
        romajiChunked: "Ko-re-ka-ra mo · se-i-chou · shi tsu-zu-ke-ta-i · de-su",
        ja: "これからも成長し続けたいです",
        kana: "これからもせいちょうしつづけたいです",
        vi: "Từ nay về sau tôi cũng muốn tiếp tục phát triển bản thân",
        nuance: "Câu kết hoàn hảo cho bài tự giới thiệu (Jikoshoukai), buổi phỏng vấn tuyển dụng hoặc kỳ đánh giá năng lực cuối năm tại doanh nghiệp Nhật."
      }
    ],
    exercises: [
      {
        id: "p5l6-ex1",
        type: "listening",
        prompt: "Nghe câu chia sẻ định hướng nghề nghiệp và chọn nghĩa đúng:",
        audioText: "将来は日本で働きたいです",
        displayRef: { romaji: "Shourai wa Nihon de hatarakitai desu", ja: "将来は日本で働きたいです" },
        options: [
          { id: "a", label: "Tương lai tôi muốn làm việc tại Nhật" },
          { id: "b", label: "Tôi đang thử sức ở một lĩnh vực mới" },
          { id: "c", label: "Năm ngoái tôi đã đi du lịch Nhật Bản" },
          { id: "d", label: "Trong năm nay tôi đang đặt mục tiêu đạt N2" }
        ],
        correctId: "a",
        explanation: "'Shourai' (将来) = tương lai, 'Nihon de hatarakitai desu' = muốn làm việc tại Nhật Bản."
      },
      {
        id: "p5l6-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Tôi muốn giỏi tiếng Nhật hơn nữa\"",
        hintVi: "Hơn nữa (Motto) → tiếng Nhật (Nihongo ga) → giỏi lên (jouzu ni) → muốn trở nên (naritai desu)",
        audioText: "もっと日本語が上手になりたいです",
        tokens: [
          { id: "t1", romaji: "Motto", ja: "もっと" },
          { id: "t2", romaji: "Nihongo ga", ja: "日本語が" },
          { id: "t3", romaji: "jouzu ni", ja: "上手に" },
          { id: "t4", romaji: "naritai desu", ja: "なりたいです" },
          { id: "t5", romaji: "hatarakitai", ja: "働きたい" },
          { id: "t6", romaji: "mezashite", ja: "目指して" }
        ],
        correctOrder: ["t1", "t2", "t3", "t4"],
        explanation: "もっと日本語が上手になりたいです (Motto Nihongo ga jouzu ni naritai desu) diễn tả mong muốn tiến bộ tự nhiên bằng cấu trúc '~ni naritai'."
      },
      {
        id: "p5l6-ex3",
        type: "situation",
        prompt: "Trong buổi phỏng vấn vào một công ty IT tại Tokyo, nhà tuyển dụng hỏi kế hoạch nâng cao năng lực tiếng Nhật sắp tới của bạn. Bạn trả lời sao cho ấn tượng và rõ mục tiêu?",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Nihongo wa mou benkyou shimasen", ja: "日本語はもう勉強しません", vi: "Tôi không học tiếng Nhật nữa" },
          { id: "b", romaji: "Kotoshi chuu ni N2 o mezashite imasu", ja: "今年中にN2を目指しています", vi: "Trong năm nay tôi đang đặt mục tiêu đạt N2" },
          { id: "c", romaji: "Osaki ni shitsurei shimasu", ja: "お先に失礼します", vi: "Tôi xin phép về trước ạ" }
        ],
        correctId: "b",
        explanation: "Đưa ra mục tiêu đo lường được kèm thời hạn rõ ràng ('Kotoshi chuu ni N2 o mezashite imasu') luôn tạo ấn tượng rất mạnh với nhà tuyển dụng Nhật."
      },
      {
        id: "p5l6-ex4",
        type: "listening",
        prompt: "Nghe câu giới thiệu bản thân tích cực này và chọn nghĩa đúng:",
        audioText: "新しい分野に挑戦しています",
        displayRef: { romaji: "Atarashii bun'ya ni chousen shite imasu", ja: "新しい分野に挑戦しています" },
        options: [
          { id: "a", label: "Tôi muốn giỏi tiếng Nhật hơn nữa" },
          { id: "b", label: "Tương lai tôi muốn làm việc tại Nhật" },
          { id: "c", label: "Tôi đang thử sức ở một lĩnh vực mới" },
          { id: "d", label: "Từ nay về sau tôi cũng muốn tiếp tục phát triển bản thân" }
        ],
        correctId: "c",
        explanation: "'Atarashii bun'ya' (新しい分野) là lĩnh vực mới, 'chousen shite imasu' (挑戦しています) là đang dấn thân thử thách."
      },
      {
        id: "p5l6-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Từ nay về sau tôi cũng muốn tiếp tục phát triển bản thân\"",
        hintVi: "Từ nay về sau cũng (Korekara mo) → trưởng thành/phát triển (seichou) → muốn tiếp tục (shi tsuzuketai desu)",
        audioText: "これからも成長し続けたいです",
        tokens: [
          { id: "t1", romaji: "Korekara mo", ja: "これからも" },
          { id: "t2", romaji: "seichou", ja: "成長" },
          { id: "t3", romaji: "shi tsuzuketai desu", ja: "し続けたいです" },
          { id: "t4", romaji: "chousen", ja: "挑戦" },
          { id: "t5", romaji: "mezashite imasu", ja: "目指しています" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "これからも成長し続けたいです kết hợp động từ ghép '~tsuzuketai' (muốn tiếp tục làm mãi) mang sắc thái bền bỉ rất đẹp."
      },
      {
        id: "p5l6-ex6",
        type: "situation",
        prompt: "Trong buổi tiệc giao lưu cùng đối tác ở Osaka, người Nhật khen bạn nói tiếng Nhật giỏi quá ('Nihongo ga jouzu desu ne!'). Bạn đáp lại sao để vừa khiêm tốn vừa cầu tiến?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Motto Nihongo ga jouzu ni naritai desu", ja: "もっと日本語が上手になりたいです", vi: "Tôi muốn giỏi tiếng Nhật hơn nữa" },
          { id: "b", romaji: "Hai, watashi wa kanpeki desu!", ja: "はい、私は完璧です！", vi: "Vâng, tôi hoàn hảo rồi!" },
          { id: "c", romaji: "Densha no chien de juppun okuremasu", ja: "電車の遅延で10分遅れます", vi: "Do tàu trễ nên tôi sẽ đến muộn 10 phút ạ" }
        ],
        correctId: "a",
        explanation: "Người Nhật rất quý sự khiêm nhường; mỉm cười cảm ơn rồi nói 'Motto Nihongo ga jouzu ni naritai desu' sẽ khiến cuộc trò chuyện càng thêm ấm áp."
      },
      {
        id: "p5l6-ex7",
        type: "listening",
        prompt: "Nghe mục tiêu học tập cụ thể và chọn đáp án đúng:",
        audioText: "今年中にN2を目指しています",
        displayRef: { romaji: "Kotoshi chuu ni N2 o mezashite imasu", ja: "今年中にN2を目指しています" },
        options: [
          { id: "a", label: "Tôi đang thử sức ở một lĩnh vực mới" },
          { id: "b", label: "Trong năm nay tôi đang đặt mục tiêu đạt N2" },
          { id: "c", label: "Tương lai tôi muốn làm việc tại Nhật" },
          { id: "d", label: "Tôi muốn giỏi tiếng Nhật hơn nữa" }
        ],
        correctId: "b",
        explanation: "'Kotoshi chuu ni' = ngay trong năm nay, 'N2 o mezashite imasu' = đang hướng tới mục tiêu đạt chứng chỉ JLPT N2."
      },
      {
        id: "p5l6-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Tôi đang thử sức ở một lĩnh vực mới\"",
        hintVi: "Ở lĩnh vực mới (Atarashii bun'ya ni) → thử thách/thử sức (chousen) → đang làm (shite imasu)",
        audioText: "新しい分野に挑戦しています",
        tokens: [
          { id: "t1", romaji: "Atarashii bun'ya ni", ja: "新しい分野に" },
          { id: "t2", romaji: "chousen", ja: "挑戦" },
          { id: "t3", romaji: "shite imasu", ja: "しています" },
          { id: "t4", romaji: "Shourai wa", ja: "将来は" },
          { id: "t5", romaji: "naritai desu", ja: "なりたいです" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "新しい分野に挑戦しています (Atarashii bun'ya ni chousen shite imasu) — chú ý trợ từ 'ni' đi cùng động từ 'chousen suru'!"
      },
      {
        id: "p5l6-ex9",
        type: "situation",
        prompt: "Khép lại buổi họp đánh giá định kỳ cuối năm cùng quản lý người Nhật, bạn muốn gửi gắm quyết tâm không ngừng hoàn thiện bản thân trong chặng đường sắp tới. Bạn nói câu nào?",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Chotto muzukashii kamoshiremasen", ja: "ちょっと難しいかもしれません", vi: "E là hơi khó thực hiện một chút ạ" },
          { id: "b", romaji: "Shiryou o kyouyuu shimasu", ja: "資料を共有します", vi: "Tôi xin chia sẻ tài liệu ạ" },
          { id: "c", romaji: "Korekara mo seichou shi tsuzuketai desu", ja: "これからも成長し続けたいです", vi: "Từ nay về sau tôi cũng muốn tiếp tục phát triển bản thân" }
        ],
        correctId: "c",
        explanation: "'Korekara mo seichou shi tsuzuketai desu' là lời kết truyền cảm hứng, khẳng định cam kết phát triển lâu dài cùng tập thể."
      }
    ]
  }
];
