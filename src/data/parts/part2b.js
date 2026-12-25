export const PART2_LESSONS_B = [
  {
    id: "p2-l4",
    part: 2,
    order: 4,
    title: "Mua đồ ở cửa hàng tiện lợi (Konbini)",
    shortLabel: "Đi Konbini",
    icon: "bag",
    xp: 25,
    introHeading: "5 câu đối đáp cực nhanh ở quầy 7-Eleven & Lawson",
    intro: [
      {
        id: "p2l4-1",
        romaji: "Fukuro wa irimasen",
        romajiChunked: "Fu-ku-ro · wa · i-ri-ma-sen",
        ja: "袋はいりません",
        kana: "ふくろはいりません",
        vi: "Tôi không cần túi nilon",
        nuance: "Túi nilon ở Nhật tính phí 3–5 yên nên thu ngân luôn hỏi bạn có lấy túi không; đáp câu này khi đã có balo sẽ rất nhanh gọn."
      },
      {
        id: "p2l4-2",
        romaji: "Atatamete kudasai",
        romajiChunked: "A-ta-ta-me-te · ku-da-sai",
        ja: "温めてください",
        kana: "あたためてください",
        vi: "Làm ơn hâm nóng giúp tôi",
        nuance: "Khi mua hộp cơm bento, mì Ý hay cơm nắm ở Konbini, nói câu này để nhân viên quay nóng bằng lò vi sóng tại quầy ngay cho bạn."
      },
      {
        id: "p2l4-3",
        romaji: "Ohashi o kudasai",
        romajiChunked: "O-ha-shi · o · ku-da-sai",
        ja: "お箸をください",
        kana: "おはしをください",
        vi: "Cho tôi xin đôi đũa",
        nuance: "Rất tiện khi mua đồ ăn vặt ở Konbini về khách sạn mà nhân viên quên bỏ đũa gỗ dùng một lần ('waribashi') vào túi."
      },
      {
        id: "p2l4-4",
        romaji: "Suica de haraimasu",
        romajiChunked: "Sui-ca · de · ha-rai-ma-su",
        ja: "Suicaで払います",
        kana: "スイカではらいます",
        vi: "Tôi thanh toán bằng thẻ Suica",
        nuance: "Dùng thẻ tàu điện IC (Suica, PASMO, ICOCA) chạm nhẹ lên máy đọc ở quầy là thanh toán xong trong 1 giây, khỏi lo giữ nhiều xu lẻ."
      },
      {
        id: "p2l4-5",
        romaji: "Reshiito wa daijoubu desu",
        romajiChunked: "Re-shii-to · wa · dai-jou-bu · de-su",
        ja: "レシートは大丈夫です",
        kana: "レシートはだいじょうぶです",
        vi: "Tôi không lấy hóa đơn cũng được ạ",
        nuance: "Trong tiếng Nhật đời thường, 'daijoubu desu' kèm xua nhẹ tay là cách từ chối cực kỳ lịch sự và êm tai thay vì nói 'không lấy'."
      }
    ],
    exercises: [
      {
        id: "p2l4-ex1",
        type: "listening",
        prompt: "Nghe câu trả lời thu ngân Konbini và chọn nghĩa đúng:",
        audioText: "袋はいりません",
        displayRef: { romaji: "Fukuro wa irimasen", ja: "袋はいりません" },
        options: [
          { id: "a", label: "Làm ơn hâm nóng giúp tôi" },
          { id: "b", label: "Tôi không cần túi nilon" },
          { id: "c", label: "Cho tôi xin đôi đũa" },
          { id: "d", label: "Tôi thanh toán bằng thẻ Suica" }
        ],
        correctId: "b",
        explanation: "'Fukuro' là túi đựng, 'irimasen' là không cần — 'Tôi không cần túi nilon'."
      },
      {
        id: "p2l4-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Làm ơn hâm nóng giúp tôi\"",
        hintVi: "Động từ hâm nóng chia thể te (Atatamete) + làm ơn (kudasai)",
        audioText: "温めてください",
        tokens: [
          { id: "t1", romaji: "Atatamete", ja: "温めて" },
          { id: "t2", romaji: "kudasai", ja: "ください" },
          { id: "t3", romaji: "irimasen", ja: "いりません" },
          { id: "t4", romaji: "ohashi", ja: "お箸" }
        ],
        correctOrder: ["t1", "t2"],
        explanation: "Atatamete + kudasai (温めてください) — câu thần chú để có hộp cơm bento nóng hổi!"
      },
      {
        id: "p2l4-ex3",
        type: "situation",
        prompt: "Nhân viên 7-Eleven quét mã xong lon cà phê và bánh sandwich của bạn rồi hỏi phương thức thanh toán. Bạn cầm sẵn thẻ tàu IC trên tay và nói câu nào?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Suica de haraimasu", ja: "Suicaで払います", vi: "Tôi thanh toán bằng thẻ Suica" },
          { id: "b", romaji: "Ohashi o kudasai", ja: "お箸をください", vi: "Cho tôi xin đôi đũa" },
          { id: "c", romaji: "Atatamete kudasai", ja: "温めてください", vi: "Làm ơn hâm nóng giúp tôi" }
        ],
        correctId: "a",
        explanation: "Nói 'Suica de haraimasu', thu ngân sẽ kích hoạt đầu đọc thẻ IC để bạn chạm thẻ 'bíp' một tiếng là xong!"
      },
      {
        id: "p2l4-ex4",
        type: "listening",
        prompt: "Nghe câu khách xin thêm đồ dùng tại quầy và chọn nghĩa đúng:",
        audioText: "お箸をください",
        displayRef: { romaji: "Ohashi o kudasai", ja: "お箸をください" },
        options: [
          { id: "a", label: "Tôi không lấy hóa đơn cũng được ạ" },
          { id: "b", label: "Tôi không cần túi nilon" },
          { id: "c", label: "Cho tôi xin đôi đũa" },
          { id: "d", label: "Làm ơn hâm nóng giúp tôi" }
        ],
        correctId: "c",
        explanation: "'Ohashi' là đôi đũa — 'Ohashi o kudasai' nghĩa là 'Cho tôi xin đôi đũa'."
      },
      {
        id: "p2l4-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Tôi không lấy hóa đơn cũng được ạ\"",
        hintVi: "Hóa đơn (Reshiito) + trợ từ (wa) + không sao/ổn rồi (daijoubu) + lịch sự (desu)",
        audioText: "レシートは大丈夫です",
        tokens: [
          { id: "t1", romaji: "Reshiito", ja: "レシート" },
          { id: "t2", romaji: "wa", ja: "は" },
          { id: "t3", romaji: "daijoubu", ja: "大丈夫" },
          { id: "t4", romaji: "desu", ja: "です" },
          { id: "t5", romaji: "fukuro", ja: "袋" },
          { id: "t6", romaji: "haraimasu", ja: "払います" }
        ],
        correctOrder: ["t1", "t2", "t3", "t4"],
        explanation: "Reshiito + wa + daijoubu + desu (レシートは大丈夫です) — cách từ chối lấy hóa đơn tinh tế của người Nhật."
      },
      {
        id: "p2l4-ex6",
        type: "situation",
        prompt: "Trời tối mùa đông se lạnh ở Tokyo, bạn mua một hộp cơm gà Teriyaki mát lạnh trong tủ mát Lawson và muốn nhờ nhân viên quay lò vi sóng ăn ngay. Bạn nói gì?",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Fukuro wa irimasen", ja: "袋はいりません", vi: "Tôi không cần túi nilon" },
          { id: "b", romaji: "Reshiito wa daijoubu desu", ja: "レシートは大丈夫です", vi: "Tôi không lấy hóa đơn cũng được ạ" },
          { id: "c", romaji: "Atatamete kudasai", ja: "温めてください", vi: "Làm ơn hâm nóng giúp tôi" }
        ],
        correctId: "c",
        explanation: "Nhờ 'Atatamete kudasai', nhân viên sẽ hâm nóng hộp cơm bento miễn phí ngay tại quầy!"
      },
      {
        id: "p2l4-ex7",
        type: "listening",
        prompt: "Nghe câu thông báo cách trả tiền ở quầy và chọn nghĩa đúng:",
        audioText: "Suicaで払います",
        displayRef: { romaji: "Suica de haraimasu", ja: "Suicaで払います" },
        options: [
          { id: "a", label: "Cho tôi xin đôi đũa" },
          { id: "b", label: "Tôi không cần túi nilon" },
          { id: "c", label: "Tôi không lấy hóa đơn cũng được ạ" },
          { id: "d", label: "Tôi thanh toán bằng thẻ Suica" }
        ],
        correctId: "d",
        explanation: "'Suica de' là bằng thẻ Suica, 'haraimasu' là thanh toán / trả tiền."
      },
      {
        id: "p2l4-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Tôi không cần túi nilon\"",
        hintVi: "Túi (Fukuro) + trợ từ (wa) + không cần (irimasen)",
        audioText: "袋はいりません",
        tokens: [
          { id: "t1", romaji: "Fukuro", ja: "袋" },
          { id: "t2", romaji: "wa", ja: "は" },
          { id: "t3", romaji: "irimasen", ja: "いりません" },
          { id: "t4", romaji: "kudasai", ja: "ください" },
          { id: "t5", romaji: "o", ja: "を" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Fukuro + wa + irimasen (袋はいりません) — câu cửa miệng tiết kiệm phí túi nilon mỗi lần đi Konbini."
      },
      {
        id: "p2l4-ex9",
        type: "situation",
        prompt: "Mua xong một chai trà xanh ở FamilyMart, nhân viên cầm tờ biên lai nhỏ hỏi bạn có lấy không. Bạn muốn từ chối nhẹ nhàng để nhân viên bỏ vào khay hủy luôn thì nói sao?",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "Ohashi o kudasai", ja: "お箸をください", vi: "Cho tôi xin đôi đũa" },
          { id: "b", romaji: "Reshiito wa daijoubu desu", ja: "レシートは大丈夫です", vi: "Tôi không lấy hóa đơn cũng được ạ" },
          { id: "c", romaji: "Atatamete kudasai", ja: "温めてください", vi: "Làm ơn hâm nóng giúp tôi" }
        ],
        correctId: "b",
        explanation: "'Reshiito wa daijoubu desu' vừa lịch sự vừa đúng phong cách giao tiếp tự nhiên hàng ngày ở Nhật!"
      }
    ]
  },
  {
    id: "p2-l5",
    part: 2,
    order: 5,
    title: "Hỏi đường & Đi tàu điện",
    shortLabel: "Đi tàu & Đường",
    icon: "map",
    xp: 25,
    introHeading: "5 câu sinh tồn không lo lạc ở hệ thống tàu Nhật",
    intro: [
      {
        id: "p2l5-1",
        romaji: "Eki wa doko desu ka",
        romajiChunked: "E-ki · wa · do-ko · de-su · ka",
        ja: "駅はどこですか",
        kana: "えきはどこですか",
        vi: "Nhà ga ở đâu ạ?",
        nuance: "Nhớ đệm thêm 'Sumimasen,' ở đầu câu trước khi hỏi đường người đi bộ trên phố để họ vui vẻ dừng lại hướng dẫn cho bạn."
      },
      {
        id: "p2l5-2",
        romaji: "Kono densha wa Shinjuku ni ikimasu ka",
        romajiChunked: "Ko-no · den-sha · wa · Shin-ju-ku · ni · i-ki-ma-su · ka",
        ja: "この電車は新宿に行きますか",
        kana: "このでんしゃはしんじゅくにいきますか",
        vi: "Tàu này có đi Shinjuku không?",
        nuance: "Cùng một đường ray ở Nhật có nhiều loại tàu thường và tàu tốc hành khác điểm dừng; hỏi nhân viên sân ga câu này giúp tránh lên nhầm tàu."
      },
      {
        id: "p2l5-3",
        romaji: "Doko de norikaemasu ka",
        romajiChunked: "Do-ko · de · no-ri-ka-e-ma-su · ka",
        ja: "どこで乗り換えますか",
        kana: "どこでのりかえますか",
        vi: "Tôi phải đổi tàu ở đâu ạ?",
        nuance: "Hệ thống tàu điện ngầm Tokyo và Osaka giao nhau rất nhiều tuyến, câu này giúp nhân viên chỉ chính xác tên ga trung chuyển ('norikae')."
      },
      {
        id: "p2l5-4",
        romaji: "Massugu itte kudasai",
        romajiChunked: "Mas-su-gu · it-te · ku-da-sai",
        ja: "まっすぐ行ってください",
        kana: "まっすぐいってください",
        vi: "Hãy đi thẳng nhé",
        nuance: "Bạn vừa dùng được câu này để chỉ hướng cho tài xế taxi, vừa sẽ nghe người Nhật nói câu này rất nhiều khi họ chỉ đường cho bạn."
      },
      {
        id: "p2l5-5",
        romaji: "Koko de orimasu",
        romajiChunked: "Ko-ko · de · o-ri-ma-su",
        ja: "ここで降ります",
        kana: "ここでおります",
        vi: "Tôi xuống ở đây ạ",
        nuance: "Dùng cực đắc lực trong hai hoàn cảnh: báo bác tài xế taxi cho xe tấp vào lề, hoặc xin mở lối bước ra trên toa tàu đông giờ cao điểm."
      }
    ],
    exercises: [
      {
        id: "p2l5-ex1",
        type: "listening",
        prompt: "Nghe câu hỏi đường trên phố và chọn nghĩa tiếng Việt đúng:",
        audioText: "駅はどこですか",
        displayRef: { romaji: "Eki wa doko desu ka", ja: "駅はどこですか" },
        options: [
          { id: "a", label: "Nhà ga ở đâu ạ?" },
          { id: "b", label: "Tôi phải đổi tàu ở đâu ạ?" },
          { id: "c", label: "Hãy đi thẳng nhé" },
          { id: "d", label: "Tôi xuống ở đây ạ" }
        ],
        correctId: "a",
        explanation: "'Eki' là nhà ga tàu điện, 'doko desu ka' là 'ở đâu ạ?'."
      },
      {
        id: "p2l5-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Tôi phải đổi tàu ở đâu ạ?\"",
        hintVi: "Ở đâu (Doko) + trợ từ chỉ nơi hành động (de) + đổi tàu (norikaemasu ka)",
        audioText: "どこで乗り換えますか",
        tokens: [
          { id: "t1", romaji: "Doko", ja: "どこ" },
          { id: "t2", romaji: "de", ja: "で" },
          { id: "t3", romaji: "norikaemasu ka", ja: "乗り換えますか" },
          { id: "t4", romaji: "koko", ja: "ここ" },
          { id: "t5", romaji: "orimasu", ja: "降ります" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Doko + de + norikaemasu ka (どこで乗り換えますか) — cứu tinh khi đi tàu nhiều chặng!"
      },
      {
        id: "p2l5-ex3",
        type: "situation",
        prompt: "Một đoàn tàu vừa mở cửa ở sân ga nhưng bảng điện tử toàn chữ Hán làm bạn phân vân không rõ tàu có chạy tới ga Shinjuku không. Bạn hỏi nhanh nhân viên đứng cạnh cửa tàu thế nào?",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "Massugu itte kudasai", ja: "まっすぐ行ってください", vi: "Hãy đi thẳng nhé" },
          { id: "b", romaji: "Kono densha wa Shinjuku ni ikimasu ka", ja: "この電車は新宿に行きますか", vi: "Tàu này có đi Shinjuku không?" },
          { id: "c", romaji: "Koko de orimasu", ja: "ここで降ります", vi: "Tôi xuống ở đây ạ" }
        ],
        correctId: "b",
        explanation: "'Kono densha wa Shinjuku ni ikimasu ka' giúp xác nhận đúng hướng tàu chỉ trong vài giây trước khi cửa đóng!"
      },
      {
        id: "p2l5-ex4",
        type: "listening",
        prompt: "Nghe câu hướng dẫn lộ trình và chọn nghĩa đúng:",
        audioText: "まっすぐ行ってください",
        displayRef: { romaji: "Massugu itte kudasai", ja: "まっすぐ行ってください" },
        options: [
          { id: "a", label: "Tàu này có đi Shinjuku không?" },
          { id: "b", label: "Tôi xuống ở đây ạ" },
          { id: "c", label: "Hãy đi thẳng nhé" },
          { id: "d", label: "Nhà ga ở đâu ạ?" }
        ],
        correctId: "c",
        explanation: "'Massugu' là thẳng một mạch, 'itte kudasai' là hãy đi nhé."
      },
      {
        id: "p2l5-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Tôi xuống ở đây ạ\"",
        hintVi: "Ở đây (Koko) + trợ từ địa điểm (de) + xuống xe/tàu (orimasu)",
        audioText: "ここで降ります",
        tokens: [
          { id: "t1", romaji: "Koko", ja: "ここ" },
          { id: "t2", romaji: "de", ja: "で" },
          { id: "t3", romaji: "orimasu", ja: "降ります" },
          { id: "t4", romaji: "eki", ja: "駅" },
          { id: "t5", romaji: "ikimasu ka", ja: "行きますか" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Koko + de + orimasu (ここで降ります) — ngắn gọn, dễ nhớ cho cả taxi lẫn tàu điện."
      },
      {
        id: "p2l5-ex6",
        type: "situation",
        prompt: "Bạn đang ngồi taxi ở Kyoto và nhìn thấy cổng khách sạn của mình ngay phía trước bên trái đường. Bạn nói câu nào để bác tài cho xe dừng lại?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Koko de orimasu", ja: "ここで降ります", vi: "Tôi xuống ở đây ạ" },
          { id: "b", romaji: "Eki wa doko desu ka", ja: "駅はどこですか", vi: "Nhà ga ở đâu ạ?" },
          { id: "c", romaji: "Doko de norikaemasu ka", ja: "どこで乗り換えますか", vi: "Tôi phải đổi tàu ở đâu ạ?" }
        ],
        correctId: "a",
        explanation: "Nói 'Sumimasen, koko de orimasu', bác tài sẽ bật xi-nhan tấp vào điểm dừng an toàn ngay cho bạn!"
      },
      {
        id: "p2l5-ex7",
        type: "listening",
        prompt: "Nghe câu hỏi ở quầy thông tin nhà ga và chọn nghĩa đúng:",
        audioText: "どこで乗り換えますか",
        displayRef: { romaji: "Doko de norikaemasu ka", ja: "どこで乗り換えますか" },
        options: [
          { id: "a", label: "Nhà ga ở đâu ạ?" },
          { id: "b", label: "Tôi phải đổi tàu ở đâu ạ?" },
          { id: "c", label: "Tàu này có đi Shinjuku không?" },
          { id: "d", label: "Hãy đi thẳng nhé" }
        ],
        correctId: "b",
        explanation: "Động từ 'norikaemasu' nghĩa là chuyển tuyến / đổi tàu."
      },
      {
        id: "p2l5-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Tàu này có đi Shinjuku không?\"",
        hintVi: "Đoàn tàu này (Kono densha) + trợ từ (wa) + tới Shinjuku (Shinjuku ni) + có đi không (ikimasu ka)",
        audioText: "この電車は新宿に行きますか",
        tokens: [
          { id: "t1", romaji: "Kono densha", ja: "この電車" },
          { id: "t2", romaji: "wa", ja: "は" },
          { id: "t3", romaji: "Shinjuku ni", ja: "新宿に" },
          { id: "t4", romaji: "ikimasu ka", ja: "行きますか" },
          { id: "t5", romaji: "massugu", ja: "まっすぐ" },
          { id: "t6", romaji: "orimasu", ja: "降ります" }
        ],
        correctOrder: ["t1", "t2", "t3", "t4"],
        explanation: "Kono densha + wa + Shinjuku ni + ikimasu ka — bạn có thể thay Shinjuku bằng bất kỳ tên ga nào khác!"
      },
      {
        id: "p2l5-ex9",
        type: "situation",
        prompt: "Dạo chơi mỏi chân ở khu phố cổ Asakusa mà điện thoại sắp hết pin không mở bản đồ được, bạn muốn hỏi bác bảo vệ đường ra nhà ga gần nhất thì nói sao?",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Massugu itte kudasai", ja: "まっすぐ行ってください", vi: "Hãy đi thẳng nhé" },
          { id: "b", romaji: "Koko de orimasu", ja: "ここで降ります", vi: "Tôi xuống ở đây ạ" },
          { id: "c", romaji: "Eki wa doko desu ka", ja: "駅はどこですか", vi: "Nhà ga ở đâu ạ?" }
        ],
        correctId: "c",
        explanation: "'Sumimasen, eki wa doko desu ka' là câu hỏi đường ngắn gọn ai ở Nhật cũng sẵn lòng chỉ giúp!"
      }
    ]
  },
  {
    id: "p2-l6",
    part: 2,
    order: 6,
    title: "Xử lý sự cố nhỏ ngoài phố",
    shortLabel: "Xử lý sự cố",
    icon: "help",
    xp: 25,
    introHeading: "5 câu gỡ rối khi nhầm món, tìm WC hay thất lạc đồ",
    intro: [
      {
        id: "p2l6-1",
        romaji: "Chuumon to chigaimasu",
        romajiChunked: "Chuu-mon · to · chi-gai-ma-su",
        ja: "注文と違います",
        kana: "ちゅうもんとちがいます",
        vi: "Món này khác với món tôi gọi ạ",
        nuance: "Cách báo nhầm món nhẹ nhàng, lịch sự đúng tinh thần Nhật Bản; nhớ báo ngay trước khi chạm đũa để quán đổi lại món chuẩn cho bạn."
      },
      {
        id: "p2l6-2",
        romaji: "Toire wa doko desu ka",
        romajiChunked: "Toi-re · wa · do-ko · de-su · ka",
        ja: "トイレはどこですか",
        kana: "トイレはどこですか",
        vi: "Nhà vệ sinh ở đâu ạ?",
        nuance: "Nhà ga, trung tâm thương mại và phần lớn cửa hàng tiện lợi Nhật đều có nhà vệ sinh sạch đẹp miễn phí; hỏi câu này luôn được chỉ tận nơi."
      },
      {
        id: "p2l6-3",
        romaji: "Saifu o nakushimashita",
        romajiChunked: "Sai-fu · o · na-ku-shi-ma-shi-ta",
        ja: "財布をなくしました",
        kana: "さいふをなくしました",
        vi: "Tôi làm mất ví rồi",
        nuance: "Nhật Bản có tỷ lệ tìm lại đồ rơi cực cao; nếu thất lạc ví, hãy tới ngay chốt cảnh sát 'Koban' gần nhất hoặc phòng quản lý nhà ga báo câu này."
      },
      {
        id: "p2l6-4",
        romaji: "Wi-Fi wa arimasu ka",
        romajiChunked: "Wi-Fi · wa · a-ri-ma-su · ka",
        ja: "Wi-Fiはありますか",
        kana: "ワイファイはありますか",
        vi: "Ở đây có Wi-Fi không ạ?",
        nuance: "Người Nhật phát âm chữ Wi-Fi rõ hai âm 'Wai-fai'; hỏi câu này ở quán cà phê hoặc sảnh khách sạn, nhân viên sẽ đưa thẻ mật khẩu cho bạn."
      },
      {
        id: "p2l6-5",
        romaji: "Shashin o totte mo ii desu ka",
        romajiChunked: "Sha-shin · o · tot-te · mo · ii · de-su · ka",
        ja: "写真を撮ってもいいですか",
        kana: "しゃしんをとってもいいですか",
        vi: "Tôi chụp ảnh ở đây được không ạ?",
        nuance: "Nhiều đền chùa cổ, bảo tàng và tiệm thủ công ở Nhật rất coi trọng sự riêng tư; xin phép trước bằng câu này luôn ghi điểm lịch thiệp."
      }
    ],
    exercises: [
      {
        id: "p2l6-ex1",
        type: "listening",
        prompt: "Nghe câu hỏi khẩn cấp trong trung tâm thương mại và chọn nghĩa đúng:",
        audioText: "トイレはどこですか",
        displayRef: { romaji: "Toire wa doko desu ka", ja: "トイレはどこですか" },
        options: [
          { id: "a", label: "Ở đây có Wi-Fi không ạ?" },
          { id: "b", label: "Tôi làm mất ví rồi" },
          { id: "c", label: "Món này khác với món tôi gọi ạ" },
          { id: "d", label: "Nhà vệ sinh ở đâu ạ?" }
        ],
        correctId: "d",
        explanation: "'Toire' (từ tiếng Anh toilet) kết hợp với 'wa doko desu ka' nghĩa là 'Nhà vệ sinh ở đâu ạ?'."
      },
      {
        id: "p2l6-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Món này khác với món tôi gọi ạ\"",
        hintVi: "Món đã gọi (Chuumon) + với (to) + bị khác rồi (chigaimasu)",
        audioText: "注文と違います",
        tokens: [
          { id: "t1", romaji: "Chuumon", ja: "注文" },
          { id: "t2", romaji: "to", ja: "と" },
          { id: "t3", romaji: "chigaimasu", ja: "違います" },
          { id: "t4", romaji: "arimasu ka", ja: "ありますか" },
          { id: "t5", romaji: "saifu", ja: "財布" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Chuumon + to + chigaimasu (注文と違います) — báo nhầm món vừa ngắn gọn vừa lịch sự."
      },
      {
        id: "p2l6-ex3",
        type: "situation",
        prompt: "Vừa bước xuống tàu ở Shibuya, bạn sờ túi áo khoác thì phát hiện chiếc ví tiền đã rơi đâu mất. Bạn chạy tới chốt cảnh sát Koban ngay cửa ga và trình bày câu nào?",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "Wi-Fi wa arimasu ka", ja: "Wi-Fiはありますか", vi: "Ở đây có Wi-Fi không ạ?" },
          { id: "b", romaji: "Saifu o nakushimashita", ja: "財布をなくしました", vi: "Tôi làm mất ví rồi" },
          { id: "c", romaji: "Chuumon to chigaimasu", ja: "注文と違います", vi: "Món này khác với món tôi gọi ạ" }
        ],
        correctId: "b",
        explanation: "Báo 'Saifu o nakushimashita' tại Koban hoặc quầy thất lạc nhà ga giúp cảnh sát tra cứu ngay danh sách đồ người dân nhặt nộp!"
      },
      {
        id: "p2l6-ex4",
        type: "listening",
        prompt: "Nghe câu hỏi nhân viên quán cà phê và chọn nghĩa đúng:",
        audioText: "Wi-Fiはありますか",
        displayRef: { romaji: "Wi-Fi wa arimasu ka", ja: "Wi-Fiはありますか" },
        options: [
          { id: "a", label: "Ở đây có Wi-Fi không ạ?" },
          { id: "b", label: "Tôi chụp ảnh ở đây được không ạ?" },
          { id: "c", label: "Nhà vệ sinh ở đâu ạ?" },
          { id: "d", label: "Món này khác với món tôi gọi ạ" }
        ],
        correctId: "a",
        explanation: "'Wi-Fi wa arimasu ka' (phát âm Wai-fai wa arimasu ka) dùng để hỏi quán có mạng Wi-Fi không."
      },
      {
        id: "p2l6-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Tôi chụp ảnh ở đây được không ạ?\"",
        hintVi: "Bức ảnh + trợ từ (Shashin o) + chụp cũng (totte mo) + có được không (ii desu ka)",
        audioText: "写真を撮ってもいいですか",
        tokens: [
          { id: "t1", romaji: "Shashin o", ja: "写真を" },
          { id: "t2", romaji: "totte mo", ja: "撮っても" },
          { id: "t3", romaji: "ii desu ka", ja: "いいですか" },
          { id: "t4", romaji: "nakushimashita", ja: "なくしました" },
          { id: "t5", romaji: "doko", ja: "どこ" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Mẫu xin phép kinh điển '...te mo ii desu ka': Shashin o totte mo ii desu ka (写真を撮ってもいいですか)."
      },
      {
        id: "p2l6-ex6",
        type: "situation",
        prompt: "Bạn gọi mì Udon tôm chiên Tempura nhưng nhân viên lại bưng ra một tô mì Udon cà ri đặt lên bàn bạn. Trước khi đụng đũa, bạn nhẹ nhàng báo với nhân viên thế nào?",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "Chuumon to chigaimasu", ja: "注文と違います", vi: "Món này khác với món tôi gọi ạ" },
          { id: "b", romaji: "Toire wa doko desu ka", ja: "トイレはどこですか", vi: "Nhà vệ sinh ở đâu ạ?" },
          { id: "c", romaji: "Shashin o totte mo ii desu ka", ja: "写真を撮ってもいいですか", vi: "Tôi chụp ảnh ở đây được không ạ?" }
        ],
        correctId: "a",
        explanation: "Nói 'Sumimasen, chuumon to chigaimasu', nhân viên sẽ xin lỗi ngay và mang đúng tô Udon Tempura ra cho bạn!"
      },
      {
        id: "p2l6-ex7",
        type: "listening",
        prompt: "Nghe câu trình báo sự cố thất lạc đồ và chọn nghĩa đúng:",
        audioText: "財布をなくしました",
        displayRef: { romaji: "Saifu o nakushimashita", ja: "財布をなくしました" },
        options: [
          { id: "a", label: "Tôi chụp ảnh ở đây được không ạ?" },
          { id: "b", label: "Nhà vệ sinh ở đâu ạ?" },
          { id: "c", label: "Tôi làm mất ví rồi" },
          { id: "d", label: "Ở đây có Wi-Fi không ạ?" }
        ],
        correctId: "c",
        explanation: "'Saifu' là chiếc ví tiền, 'nakushimashita' là đã đánh mất / làm thất lạc."
      },
      {
        id: "p2l6-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Ở đây có Wi-Fi không ạ?\"",
        hintVi: "Wi-Fi + trợ từ chủ đề (wa) + có không (arimasu ka)",
        audioText: "Wi-Fiはありますか",
        tokens: [
          { id: "t1", romaji: "Wi-Fi", ja: "Wi-Fi" },
          { id: "t2", romaji: "wa", ja: "は" },
          { id: "t3", romaji: "arimasu ka", ja: "ありますか" },
          { id: "t4", romaji: "chigaimasu", ja: "違います" },
          { id: "t5", romaji: "doko", ja: "どこ" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Wi-Fi + wa + arimasu ka (Wi-Fiはありますか) — hỏi bất cứ thứ gì có sẵn hay không chỉ cần '... wa arimasu ka'!"
      },
      {
        id: "p2l6-ex9",
        type: "situation",
        prompt: "Bạn ghé thăm một xưởng gốm nghệ thuật nhỏ tuyệt đẹp ở Kyoto và muốn chụp vài bức hình kỷ niệm nhưng không chắc quán có cho phép chụp không. Bạn hỏi chủ tiệm câu nào?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Saifu o nakushimashita", ja: "財布をなくしました", vi: "Tôi làm mất ví rồi" },
          { id: "b", romaji: "Toire wa doko desu ka", ja: "トイレはどこですか", vi: "Nhà vệ sinh ở đâu ạ?" },
          { id: "c", romaji: "Shashin o totte mo ii desu ka", ja: "写真を撮ってもいいですか", vi: "Tôi chụp ảnh ở đây được không ạ?" }
        ],
        correctId: "c",
        explanation: "Xin phép 'Shashin o totte mo ii desu ka' trước khi giơ máy ảnh lên là phép lịch sự khiến người Nhật rất quý mến!"
      }
    ]
  }
];
