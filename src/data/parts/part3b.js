export const PART3_LESSONS_B = [
  {
    id: "p3-l4",
    part: 3,
    order: 4,
    title: "Khen ngợi & Bắt chuyện tự nhiên",
    shortLabel: "Khen ngợi",
    icon: "spark",
    xp: 25,
    introHeading: "5 lời khen mở khóa thiện cảm tức thì",
    intro: [
      {
        id: "p3l4-1",
        romaji: "Sono fuku, suteki desu ne",
        romajiChunked: "So-no fu-ku · su-te-ki · de-su ne",
        ja: "その服、素敵ですね",
        kana: "そのふく、すてきですね",
        vi: "Bộ đồ đó đẹp thật đấy!",
        nuance: "'Suteki' (thanh lịch, tuyệt đẹp) là lời khen trang phục tinh tế bậc nhất, không bao giờ gây ngại ngùng."
      },
      {
        id: "p3l4-2",
        romaji: "Nihongo ga jouzu desu ne",
        romajiChunked: "Ni-hon-go ga · jou-zu · de-su ne",
        ja: "日本語が上手ですね",
        kana: "にほんごがじょうずですね",
        vi: "Tiếng Nhật của bạn giỏi quá!",
        nuance: "Câu khen cửa miệng người Nhật hay dành cho bạn; khi nghe câu này có thể khiêm tốn đáp nhẹ 'Iie, madamada desu' (Chưa đâu ạ)."
      },
      {
        id: "p3l4-3",
        romaji: "Koko wa hajimete desu ka",
        romajiChunked: "Ko-ko wa · ha-ji-me-te · de-su ka",
        ja: "ここは初めてですか",
        kana: "ここははじめてですか",
        vi: "Bạn đến đây lần đầu à?",
        nuance: "Câu phá băng tự nhiên nhất khi bắt chuyện ở buổi giao lưu, lớp học kỹ năng hoặc quán ăn địa phương."
      },
      {
        id: "p3l4-4",
        romaji: "Oishisou desu ne",
        romajiChunked: "O-i-shi-sou · de-su ne",
        ja: "美味しそうですね",
        kana: "おいしそうですね",
        vi: "Nhìn ngon mắt quá nhỉ!",
        nuance: "Dùng ngay trước khi ăn — khi món vừa dọn lên bàn hoặc thấy hộp cơm bento hấp dẫn của đồng nghiệp."
      },
      {
        id: "p3l4-5",
        romaji: "Sensu ga ii desu ne",
        romajiChunked: "Sen-su ga · i-i · de-su ne",
        ja: "センスがいいですね",
        kana: "センスがいいですね",
        vi: "Gu thẩm mỹ của bạn xịn thật!",
        nuance: "Lời khen hiện đại khiến người Nhật cực kỳ tự hào khi bạn khen cách họ chọn quán, phối đồ hay tặng quà."
      }
    ],
    exercises: [
      {
        id: "p3l4-ex1",
        type: "listening",
        prompt: "Nghe lời khen và chọn nghĩa tiếng Việt đúng:",
        audioText: "その服、素敵ですね",
        displayRef: { romaji: "Sono fuku, suteki desu ne", ja: "その服、素敵ですね" },
        options: [
          { id: "a", label: "Bộ đồ đó đẹp thật đấy!" },
          { id: "b", label: "Bạn đến đây lần đầu à?" },
          { id: "c", label: "Nhìn món đó ngon mắt quá nhỉ!" },
          { id: "d", label: "Bộ đồ đó mua ở đâu vậy?" }
        ],
        correctId: "a",
        explanation: "'Sono fuku' = bộ trang phục đó, 'suteki desu ne' = đẹp/tinh tế thật đấy!"
      },
      {
        id: "p3l4-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Bạn đến đây lần đầu à?\"",
        hintVi: "Chỗ này (koko wa) → lần đầu tiên (hajimete) → desu ka",
        audioText: "ここは初めてですか",
        tokens: [
          { id: "t1", romaji: "Koko wa", ja: "ここは" },
          { id: "t2", romaji: "hajimete", ja: "初めて" },
          { id: "t3", romaji: "desu ka", ja: "ですか" },
          { id: "t4", romaji: "jouzu", ja: "上手" },
          { id: "t5", romaji: "suteki", ja: "素敵" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Koko wa + hajimete + desu ka (ここは初めてですか) — câu mở lời phá băng siêu mượt!"
      },
      {
        id: "p3l4-ex3",
        type: "situation",
        prompt: "Giờ nghỉ trưa ở công ty, chị đồng nghiệp mở hộp cơm bento tự làm bày trí đẹp như nhà hàng. Bạn tấm tắc khen ngay:",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "Koko wa hajimete desu ka", ja: "ここは初めてですか", vi: "Bạn đến đây lần đầu à?" },
          { id: "b", romaji: "Oishisou desu ne", ja: "美味しそうですね", vi: "Nhìn ngon mắt quá nhỉ!" },
          { id: "c", romaji: "Nihongo ga jouzu desu ne", ja: "日本語が上手ですね", vi: "Tiếng Nhật của bạn giỏi quá!" }
        ],
        correctId: "b",
        explanation: "Khi nhìn đồ ăn hấp dẫn (chưa nếm thử), 'Oishisou desu ne!' là lời khen chuẩn xác và tự nhiên nhất."
      },
      {
        id: "p3l4-ex4",
        type: "listening",
        prompt: "Nghe câu người Nhật rất hay khen bạn khi mới trò chuyện:",
        audioText: "日本語が上手ですね",
        displayRef: { romaji: "Nihongo ga jouzu desu ne", ja: "日本語が上手ですね" },
        options: [
          { id: "a", label: "Bạn học tiếng Nhật ở đâu?" },
          { id: "b", label: "Gu thẩm mỹ của bạn xịn thật!" },
          { id: "c", label: "Tiếng Nhật của bạn giỏi quá!" },
          { id: "d", label: "Món ăn Nhật ngon lắm nhỉ!" }
        ],
        correctId: "c",
        explanation: "'Nihongo' = tiếng Nhật, 'jouzu desu ne' = giỏi/khéo quá nhỉ!"
      },
      {
        id: "p3l4-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Gu thẩm mỹ của bạn xịn thật!\"",
        hintVi: "Gu thẩm mỹ (sensu ga) → tốt/xịn (ii) → desu ne",
        audioText: "センスがいいですね",
        tokens: [
          { id: "t1", romaji: "Sensu ga", ja: "センスが" },
          { id: "t2", romaji: "ii", ja: "いい" },
          { id: "t3", romaji: "desu ne", ja: "ですね" },
          { id: "t4", romaji: "sono fuku", ja: "その服" },
          { id: "t5", romaji: "hajimete", ja: "初めて" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Sensu ga + ii + desu ne (センスがいいですね)!"
      },
      {
        id: "p3l4-ex6",
        type: "situation",
        prompt: "Người bạn Nhật dẫn bạn tới một quán trà ẩn mình trong hẻm nhỏ ở Kyoto với nhạc jazz và ánh đèn cực chill. Bạn muốn khen gu chọn quán của bạn ấy:",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Sensu ga ii desu ne", ja: "センスがいいですね", vi: "Gu thẩm mỹ của bạn xịn thật!" },
          { id: "b", romaji: "Koko wa hajimete desu ka", ja: "ここは初めてですか", vi: "Bạn đến đây lần đầu à?" },
          { id: "c", romaji: "Nihongo ga jouzu desu ne", ja: "日本語が上手ですね", vi: "Tiếng Nhật của bạn giỏi quá!" }
        ],
        correctId: "a",
        explanation: "'Sensu ga ii desu ne' khen trọn vẹn mắt thẩm mỹ và tài chọn địa điểm tinh tế của bạn ấy."
      },
      {
        id: "p3l4-ex7",
        type: "listening",
        prompt: "Nghe câu cảm thán khi món ăn vừa được bưng ra bàn:",
        audioText: "美味しそうですね",
        displayRef: { romaji: "Oishisou desu ne", ja: "美味しそうですね" },
        options: [
          { id: "a", label: "Cảm ơn vì bữa ăn ngon" },
          { id: "b", label: "Nhìn ngon mắt quá nhỉ!" },
          { id: "c", label: "Cho tôi gọi thêm món này" },
          { id: "d", label: "Bộ đồ đó đẹp thật đấy!" }
        ],
        correctId: "b",
        explanation: "Đuôi '-sou' gắn sau tính từ 'oishii' mang nghĩa 'trông có vẻ ngon' (nhìn ngon mắt quá)!"
      },
      {
        id: "p3l4-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Tiếng Nhật của bạn giỏi quá!\"",
        hintVi: "Tiếng Nhật (Nihongo ga) → giỏi (jouzu) → desu ne",
        audioText: "日本語が上手ですね",
        tokens: [
          { id: "t1", romaji: "Nihongo ga", ja: "日本語が" },
          { id: "t2", romaji: "jouzu", ja: "上手" },
          { id: "t3", romaji: "desu ne", ja: "ですね" },
          { id: "t4", romaji: "oishisou", ja: "美味しそう" },
          { id: "t5", romaji: "koko wa", ja: "ここは" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Nihongo ga + jouzu + desu ne (日本語が上手ですね)."
      },
      {
        id: "p3l4-ex9",
        type: "situation",
        prompt: "Tham gia buổi workshop làm gốm cuối tuần ở Tokyo, bạn ngồi cạnh một bạn Nhật đang nhìn quanh khá bỡ ngỡ. Câu nào giúp bạn bắt chuyện tự nhiên nhất?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Oishisou desu ne", ja: "美味しそうですね", vi: "Nhìn ngon mắt quá nhỉ!" },
          { id: "b", romaji: "Sono fuku, suteki desu ne", ja: "その服、素敵ですね", vi: "Bộ đồ đó đẹp thật đấy!" },
          { id: "c", romaji: "Koko wa hajimete desu ka", ja: "ここは初めてですか", vi: "Bạn đến đây lần đầu à?" }
        ],
        correctId: "c",
        explanation: "'Koko wa hajimete desu ka?' mở ra điểm chung ngay lập tức để hai người mới dễ bắt chuyện."
      }
    ]
  },
  {
    id: "p3-l5",
    part: 3,
    order: 5,
    title: "Hỏi thăm sức khỏe & Thời tiết",
    shortLabel: "Sức khỏe",
    icon: "heart",
    xp: 25,
    introHeading: "5 câu bắt chuyện thời tiết & quan tâm ân cần",
    intro: [
      {
        id: "p3l5-1",
        romaji: "Kyou wa ii tenki desu ne",
        romajiChunked: "Kyou wa · i-i ten-ki · de-su ne",
        ja: "今日はいい天気ですね",
        kana: "きょうはいいてんきですね",
        vi: "Hôm nay thời tiết đẹp nhỉ!",
        nuance: "Chuyện thời tiết là 'chìa khóa vạn năng' mở đầu giao tiếp hằng ngày của người Nhật từ thang máy tới văn phòng."
      },
      {
        id: "p3l5-2",
        romaji: "Saikin dou desu ka",
        romajiChunked: "Sai-kin · dou · de-su ka",
        ja: "最近どうですか",
        kana: "さいきんどうですか",
        vi: "Dạo này bạn thế nào?",
        nuance: "Thân mật, đời thường hơn 'Ogenki desu ka' (vốn chỉ dùng khi lâu ngày mới gặp lại)."
      },
      {
        id: "p3l5-3",
        romaji: "Sukoshi kaze o hikimashita",
        romajiChunked: "Su-ko-shi · ka-ze o · hi-ki-ma-shi-ta",
        ja: "少し風邪をひきました",
        kana: "すこしかぜをひきました",
        vi: "Tôi hơi bị cảm một chút",
        nuance: "Cụm cố định 'kaze o hiku' là bị cảm lạnh; thêm 'sukoshi' (hơi/một chút) giúp báo tình trạng sức khỏe nhẹ nhàng."
      },
      {
        id: "p3l5-4",
        romaji: "Odaiji ni shite kudasai",
        romajiChunked: "O-dai-ji ni · shi-te · ku-da-sa-i",
        ja: "お大事にしてください",
        kana: "おだいじにしてください",
        vi: "Hãy giữ gìn sức khỏe / Chóng khỏe nhé!",
        nuance: "Câu chúc mau bình phục chuẩn mực nhất dành cho người đang bị ốm, đau họng hoặc mệt mỏi."
      },
      {
        id: "p3l5-5",
        romaji: "Muri shinaide kudasai ne",
        romajiChunked: "Mu-ri · shi-nai-de · ku-da-sa-i ne",
        ja: "無理しないでくださいね",
        kana: "むりしないでくださいね",
        vi: "Đừng làm việc quá sức nhé!",
        nuance: "Lời dặn dò ấm áp khiến người Nhật rất cảm động khi họ đang bận rộn chạy dự án hay ôn thi."
      }
    ],
    exercises: [
      {
        id: "p3l5-ex1",
        type: "listening",
        prompt: "Nghe câu bắt chuyện buổi sáng nắng đẹp và chọn nghĩa đúng:",
        audioText: "今日はいい天気ですね",
        displayRef: { romaji: "Kyou wa ii tenki desu ne", ja: "今日はいい天気ですね" },
        options: [
          { id: "a", label: "Hôm nay trời lạnh quá nhỉ!" },
          { id: "b", label: "Hôm nay thời tiết đẹp nhỉ!" },
          { id: "c", label: "Dạo này bạn thế nào?" },
          { id: "d", label: "Ngày mai thời tiết thế nào?" }
        ],
        correctId: "b",
        explanation: "'Kyou' = hôm nay, 'ii tenki' = thời tiết đẹp, 'desu ne' = nhỉ!"
      },
      {
        id: "p3l5-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Dạo này bạn thế nào?\"",
        hintVi: "Dạo gần đây (saikin) → thế nào (dou) → desu ka",
        audioText: "最近どうですか",
        tokens: [
          { id: "t1", romaji: "Saikin", ja: "最近" },
          { id: "t2", romaji: "dou", ja: "どう" },
          { id: "t3", romaji: "desu ka", ja: "ですか" },
          { id: "t4", romaji: "tenki", ja: "天気" },
          { id: "t5", romaji: "kaze", ja: "風邪" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Saikin + dou + desu ka (最近どうですか) — ngắn gọn mà hỏi thăm cực tự nhiên!"
      },
      {
        id: "p3l5-ex3",
        type: "situation",
        prompt: "Đồng nghiệp ngồi cạnh ho nhẹ và bảo sáng nay hơi sốt do cảm lạnh. Bạn quay sang nói câu gì để thể hiện sự quan tâm chuẩn Nhật?",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "Kyou wa ii tenki desu ne", ja: "今日はいい天気ですね", vi: "Hôm nay thời tiết đẹp nhỉ!" },
          { id: "b", romaji: "Sukoshi kaze o hikimashita", ja: "少し風邪をひきました", vi: "Tôi hơi bị cảm một chút" },
          { id: "c", romaji: "Odaiji ni shite kudasai", ja: "お大事にしてください", vi: "Hãy giữ gìn sức khỏe / Chóng khỏe nhé!" }
        ],
        correctId: "c",
        explanation: "Nghe ai đó bị ốm hay cảm lạnh, người Nhật luôn đáp ngay 'Odaiji ni shite kudasai' (Chóng khỏe nhé!)."
      },
      {
        id: "p3l5-ex4",
        type: "listening",
        prompt: "Nghe lời giải thích của người bạn đang đeo khẩu trang và chọn nghĩa đúng:",
        audioText: "少し風邪をひきました",
        displayRef: { romaji: "Sukoshi kaze o hikimashita", ja: "少し風邪をひきました" },
        options: [
          { id: "a", label: "Tôi hơi bị cảm một chút" },
          { id: "b", label: "Ngoài trời gió hơi mạnh một chút" },
          { id: "c", label: "Hãy giữ gìn sức khỏe nhé!" },
          { id: "d", label: "Đừng làm việc quá sức nhé!" }
        ],
        correctId: "a",
        explanation: "'Sukoshi' = một chút, 'kaze o hikimashita' = đã bị cảm lạnh."
      },
      {
        id: "p3l5-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Đừng làm việc quá sức nhé!\"",
        hintVi: "Quá sức (muri) → đừng làm (shinaide) → hãy nhé (kudasai ne)",
        audioText: "無理しないでくださいね",
        tokens: [
          { id: "t1", romaji: "Muri", ja: "無理" },
          { id: "t2", romaji: "shinaide", ja: "しないで" },
          { id: "t3", romaji: "kudasai ne", ja: "くださいね" },
          { id: "t4", romaji: "saikin", ja: "最近" },
          { id: "t5", romaji: "hikimashita", ja: "ひきました" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Muri + shinaide + kudasai ne (無理しないでくださいね)!"
      },
      {
        id: "p3l5-ex6",
        type: "situation",
        prompt: "Thấy bạn thân nhắn tin bảo tuần này ngày nào cũng thức tới 1 giờ sáng để chạy deadline dự án mới, bạn nhắn động viên sao cho ấm lòng?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Muri shinaide kudasai ne", ja: "無理しないでくださいね", vi: "Đừng làm việc quá sức nhé!" },
          { id: "b", romaji: "Kyou wa ii tenki desu ne", ja: "今日はいい天気ですね", vi: "Hôm nay thời tiết đẹp nhỉ!" },
          { id: "c", romaji: "Sukoshi kaze o hikimashita", ja: "少し風邪をひきました", vi: "Tôi hơi bị cảm một chút" }
        ],
        correctId: "a",
        explanation: "'Muri shinaide kudasai ne' là câu nhắn nhủ dịu dàng nhất khi ai đó đang làm việc căng thẳng quá sức."
      },
      {
        id: "p3l5-ex7",
        type: "listening",
        prompt: "Nghe câu chúc của đồng nghiệp khi bạn xin nghỉ ốm và chọn nghĩa đúng:",
        audioText: "お大事にしてください",
        displayRef: { romaji: "Odaiji ni shite kudasai", ja: "お大事にしてください" },
        options: [
          { id: "a", label: "Hẹn gặp bạn cuối tuần nhé!" },
          { id: "b", label: "Dạo này công việc thế nào?" },
          { id: "c", label: "Hãy giữ gìn sức khỏe / Chóng khỏe nhé!" },
          { id: "d", label: "Hôm nay trời nắng đẹp thật!" }
        ],
        correctId: "c",
        explanation: "'Odaiji ni shite kudasai' luôn dùng để chúc người bệnh nghỉ ngơi mau khỏe."
      },
      {
        id: "p3l5-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Hôm nay thời tiết đẹp nhỉ!\"",
        hintVi: "Hôm nay (kyou wa) → thời tiết đẹp (ii tenki) → desu ne",
        audioText: "今日はいい天気ですね",
        tokens: [
          { id: "t1", romaji: "Kyou wa", ja: "今日は" },
          { id: "t2", romaji: "ii tenki", ja: "いい天気" },
          { id: "t3", romaji: "desu ne", ja: "ですね" },
          { id: "t4", romaji: "odaiji ni", ja: "お大事に" },
          { id: "t5", romaji: "sukoshi", ja: "少し" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Kyou wa + ii tenki + desu ne (今日はいい天気ですね)."
      },
      {
        id: "p3l5-ex9",
        type: "situation",
        prompt: "Trời chuyển mùa se lạnh khiến giọng bạn hơi khàn. Khi bạn Nhật hỏi sao hôm nay giọng lạ thế, bạn giải thích nhẹ nhàng:",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "Saikin dou desu ka", ja: "最近どうですか", vi: "Dạo này bạn thế nào?" },
          { id: "b", romaji: "Sukoshi kaze o hikimashita", ja: "少し風邪をひきました", vi: "Tôi hơi bị cảm một chút" },
          { id: "c", romaji: "Odaiji ni shite kudasai", ja: "お大事にしてください", vi: "Hãy giữ gìn sức khỏe nhé!" }
        ],
        correctId: "b",
        explanation: "'Sukoshi kaze o hikimashita' vừa thông báo đúng tình trạng vừa trấn an bạn mình rằng chỉ cảm nhẹ thôi."
      }
    ]
  },
  {
    id: "p3-l6",
    part: 3,
    order: 6,
    title: "Tạm biệt & Giữ liên lạc",
    shortLabel: "Giữ liên lạc",
    icon: "wave",
    xp: 25,
    introHeading: "5 câu kết thúc buổi gặp ấm áp & xin LINE",
    intro: [
      {
        id: "p3l6-1",
        romaji: "Sorosoro kaerimasu ne",
        romajiChunked: "So-ro-so-ro · ka-e-ri-ma-su ne",
        ja: "そろそろ帰りますね",
        kana: "そろそろかえりますね",
        vi: "Chắc tôi xin phép về dần đây",
        nuance: "Từ đệm 'sorosoro' (đến lúc dần rồi) giúp lời xin phép ra về êm ái, lịch thiệp, không làm cụt hứng buổi trò chuyện."
      },
      {
        id: "p3l6-2",
        romaji: "LINE o koukan shimasen ka",
        romajiChunked: "LINE o · kou-kan · shi-ma-sen ka",
        ja: "LINEを交換しませんか",
        kana: "ラインをこうかんしませんか",
        vi: "Mình kết bạn trao đổi LINE nhé?",
        nuance: "LINE là ứng dụng nhắn tin phổ biến số 1 tại Nhật; xin trao đổi LINE cuối buổi gặp là bước mở đầu tình bạn lâu dài."
      },
      {
        id: "p3l6-3",
        romaji: "Buji ni tsukimashita",
        romajiChunked: "Bu-ji ni · tsu-ki-ma-shi-ta",
        ja: "無事に着きました",
        kana: "ぶじにつきました",
        vi: "Tôi đã về tới nơi an toàn rồi",
        nuance: "Thói quen nhắn tin báo đã về nhà bình an sau buổi hẹn tối khiến bạn bè người Nhật đánh giá rất cao sự tinh tế của bạn."
      },
      {
        id: "p3l6-4",
        romaji: "Mata renraku shimasu",
        romajiChunked: "Ma-ta · ren-ra-ku · shi-ma-su",
        ja: "また連絡します",
        kana: "またれんらくします",
        vi: "Tôi sẽ liên lạc lại nhé",
        nuance: "Dùng thay cho 'Sayounara' (vốn nghe xa cách như chia tay hẳn) khi tạm biệt bạn bè ở ga tàu."
      },
      {
        id: "p3l6-5",
        romaji: "Ki o tsukete kaette kudasai",
        romajiChunked: "Ki o · tsu-ke-te · ka-et-te · ku-da-sa-i",
        ja: "気をつけて帰ってください",
        kana: "きをつけてかえってください",
        vi: "Về đường cẩn thận nhé!",
        nuance: "Câu tiễn bạn ra cửa quán hoặc cổng soát vé tàu điện ấm áp, chu đáo đến phút chót."
      }
    ],
    exercises: [
      {
        id: "p3l6-ex1",
        type: "listening",
        prompt: "Nghe câu mở lời khi gần tới giờ tàu cuối và chọn nghĩa đúng:",
        audioText: "そろそろ帰りますね",
        displayRef: { romaji: "Sorosoro kaerimasu ne", ja: "そろそろ帰りますね" },
        options: [
          { id: "a", label: "Tôi đã về tới nơi an toàn rồi" },
          { id: "b", label: "Chắc tôi xin phép về dần đây" },
          { id: "c", label: "Mình kết bạn trao đổi LINE nhé?" },
          { id: "d", label: "Về đường cẩn thận nhé!" }
        ],
        correctId: "b",
        explanation: "'Sorosoro' = sắp đến lúc / dần dần, 'kaerimasu ne' = tôi về đây nhé."
      },
      {
        id: "p3l6-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Mình kết bạn trao đổi LINE nhé?\"",
        hintVi: "LINE o → trao đổi (koukan) → làm nhé? (shimasen ka)",
        audioText: "LINEを交換しませんか",
        tokens: [
          { id: "t1", romaji: "LINE o", ja: "LINEを" },
          { id: "t2", romaji: "koukan", ja: "交換" },
          { id: "t3", romaji: "shimasen ka", ja: "しませんか" },
          { id: "t4", romaji: "sorosoro", ja: "そろそろ" },
          { id: "t5", romaji: "tsukimashita", ja: "着きました" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "LINE o + koukan + shimasen ka (LINEを交換しませんか)!"
      },
      {
        id: "p3l6-ex3",
        type: "situation",
        prompt: "Tàn buổi ăn tối ở Shinjuku, bạn đứng ở cổng soát vé vẫy tay tiễn người bạn Nhật lên chuyến tàu đêm về nhà. Bạn dặn câu gì ấm áp nhất?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Buji ni tsukimashita", ja: "無事に着きました", vi: "Tôi đã về tới nơi an toàn rồi" },
          { id: "b", romaji: "Sorosoro kaerimasu ne", ja: "そろそろ帰りますね", vi: "Chắc tôi xin phép về dần đây" },
          { id: "c", romaji: "Ki o tsukete kaette kudasai", ja: "気をつけて帰ってください", vi: "Về đường cẩn thận nhé!" }
        ],
        correctId: "c",
        explanation: "'Ki o tsukete kaette kudasai' là lời chúc thượng lộ bình an chuẩn xác khi tiễn người khác ra về."
      },
      {
        id: "p3l6-ex4",
        type: "listening",
        prompt: "Nghe tin nhắn báo tin sau khi đi chơi tối về và chọn nghĩa đúng:",
        audioText: "無事に着きました",
        displayRef: { romaji: "Buji ni tsukimashita", ja: "無事に着きました" },
        options: [
          { id: "a", label: "Tôi đang đợi ở trước ga rồi" },
          { id: "b", label: "Tôi sẽ liên lạc lại sớm nhé" },
          { id: "c", label: "Tôi đã về tới nơi an toàn rồi" },
          { id: "d", label: "Hôm nay đi chơi vui lắm!" }
        ],
        correctId: "c",
        explanation: "'Buji ni' = bình an / an toàn, 'tsukimashita' = đã đến nơi."
      },
      {
        id: "p3l6-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Tôi sẽ liên lạc lại nhé\"",
        hintVi: "Lại/lần tới (mata) → liên lạc (renraku) → shimasu",
        audioText: "また連絡します",
        tokens: [
          { id: "t1", romaji: "Mata", ja: "また" },
          { id: "t2", romaji: "renraku", ja: "連絡" },
          { id: "t3", romaji: "shimasu", ja: "します" },
          { id: "t4", romaji: "buji ni", ja: "無事に" },
          { id: "t5", romaji: "kaette", ja: "帰って" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Mata + renraku + shimasu (また連絡します) — lời tạm biệt giữ kết nối rất tự nhiên!"
      },
      {
        id: "p3l6-ex6",
        type: "situation",
        prompt: "Nói chuyện suốt buổi giao lưu hợp rơ quá trời, trước khi ai về nhà nấy bạn rút điện thoại ra mở mã QR và rủ:",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "LINE o koukan shimasen ka", ja: "LINEを交換しませんか", vi: "Mình kết bạn trao đổi LINE nhé?" },
          { id: "b", romaji: "Buji ni tsukimashita", ja: "無事に着きました", vi: "Tôi đã về tới nơi an toàn rồi" },
          { id: "c", romaji: "Ki o tsukete kaette kudasai", ja: "気をつけて帰ってください", vi: "Về đường cẩn thận nhé!" }
        ],
        correctId: "a",
        explanation: "'LINE o koukan shimasen ka' kèm mở mã QR là cách kết bạn nhanh gọn nhất ở Nhật."
      },
      {
        id: "p3l6-ex7",
        type: "listening",
        prompt: "Nghe lời chào tạm biệt ở cửa ga tàu và chọn nghĩa đúng:",
        audioText: "また連絡します",
        displayRef: { romaji: "Mata renraku shimasu", ja: "また連絡します" },
        options: [
          { id: "a", label: "Chắc tôi xin phép về dần đây" },
          { id: "b", label: "Mình trao đổi số điện thoại nhé?" },
          { id: "c", label: "Về đường cẩn thận nhé!" },
          { id: "d", label: "Tôi sẽ liên lạc lại nhé" }
        ],
        correctId: "d",
        explanation: "'Mata renraku shimasu' hứa hẹn sẽ nhắn tin lại, giữ sợi dây liên lạc ấm áp sau buổi gặp."
      },
      {
        id: "p3l6-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Về đường cẩn thận nhé!\"",
        hintVi: "Cẩn thận (ki o tsukete) → trở về (kaette) → hãy nhé (kudasai)",
        audioText: "気をつけて帰ってください",
        tokens: [
          { id: "t1", romaji: "Ki o tsukete", ja: "気をつけて" },
          { id: "t2", romaji: "kaette", ja: "帰って" },
          { id: "t3", romaji: "kudasai", ja: "ください" },
          { id: "t4", romaji: "koukan", ja: "交換" },
          { id: "t5", romaji: "renraku", ja: "連絡" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Ki o tsukete + kaette + kudasai (気をつけて帰ってください)."
      },
      {
        id: "p3l6-ex9",
        type: "situation",
        prompt: "22h30 đêm bạn vừa mở cửa bước vào căn hộ sau buổi hẹn cà phê. Để người bạn Nhật khỏi lo lắng, bạn mở LINE nhắn ngay câu gì?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Sorosoro kaerimasu ne", ja: "そろそろ帰りますね", vi: "Chắc tôi xin phép về dần đây" },
          { id: "b", romaji: "Buji ni tsukimashita", ja: "無事に着きました", vi: "Tôi đã về tới nơi an toàn rồi" },
          { id: "c", romaji: "LINE o koukan shimasen ka", ja: "LINEを交換しませんか", vi: "Mình kết bạn trao đổi LINE nhé?" }
        ],
        correctId: "b",
        explanation: "Nhắn 'Buji ni tsukimashita!' ngay khi về tới nhà là nét văn hóa giao tiếp ghi điểm tuyệt đối với bạn bè Nhật."
      }
    ]
  }
];
