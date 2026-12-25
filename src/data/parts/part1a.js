export const PART1_LESSONS_A = [
  {
    id: "p1-l1",
    part: 1,
    order: 1,
    title: "Chào hỏi theo khung giờ",
    shortLabel: "Chào hỏi",
    icon: "wave",
    xp: 20,
    introHeading: "5 câu chào cửa miệng mọi khung giờ",
    intro: [
      {
        id: "p1l1-1",
        romaji: "Ohayou gozaimasu",
        romajiChunked: "O-ha-you · go-za-i-ma-su",
        ja: "おはようございます",
        kana: "おはようございます",
        vi: "Chào buổi sáng (lịch sự)",
        nuance: "Dùng từ sáng sớm đến khoảng 10–11h trưa với cấp trên, đồng nghiệp, người lạ; với bạn thân chỉ cần nói gọn là 'Ohayou!'."
      },
      {
        id: "p1l1-2",
        romaji: "Konnichiwa",
        romajiChunked: "Kon-ni-chi-wa",
        ja: "こんにちは",
        kana: "こんにちは",
        vi: "Xin chào (ban ngày)",
        nuance: "Câu chào phổ biến nhất từ khoảng 10h30 sáng đến trước khi trời tối; lưu ý chữ cuối viết là 'は' nhưng luôn phát âm là 'wa'."
      },
      {
        id: "p1l1-3",
        romaji: "Konbanwa",
        romajiChunked: "Kon-ban-wa",
        ja: "こんばんは",
        kana: "こんばんは",
        vi: "Chào buổi tối",
        nuance: "Dùng từ khi mặt trời đã lặn khi gặp hàng xóm ở hành lang, lễ tân khách sạn hoặc bước vào quán ăn tối."
      },
      {
        id: "p1l1-4",
        romaji: "Oyasuminasai",
        romajiChunked: "O-ya-su-mi-na-sa-i",
        ja: "おやすみなさい",
        kana: "おやすみなさい",
        vi: "Chúc ngủ ngon",
        nuance: "Dùng trước khi đi ngủ hoặc khi chia tay nhau lúc đêm muộn để về nhà nghỉ ngơi; bạn thân hay rút gọn thành 'Oyasumi!'."
      },
      {
        id: "p1l1-5",
        romaji: "Mata ne",
        romajiChunked: "Ma-ta · ne",
        ja: "またね",
        kana: "またね",
        vi: "Tạm biệt, hẹn gặp lại nhé",
        nuance: "Lời tạm biệt thân mật, ấm áp với bạn bè hoặc đồng nghiệp thân thiết; người Nhật hiếm khi dùng 'Sayounara' hàng ngày vì nghe quá xa cách."
      }
    ],
    exercises: [
      {
        id: "p1l1-ex1",
        type: "listening",
        prompt: "Nghe và chọn nghĩa tiếng Việt đúng:",
        audioText: "おはようございます",
        displayRef: { romaji: "Ohayou gozaimasu", ja: "おはようございます" },
        options: [
          { id: "a", label: "Chào buổi sáng (lịch sự)" },
          { id: "b", label: "Chào buổi tối" },
          { id: "c", label: "Chúc ngủ ngon" },
          { id: "d", label: "Tạm biệt, hẹn gặp lại nhé" }
        ],
        correctId: "a",
        explanation: "'Ohayou gozaimasu' là lời chào buổi sáng lịch sự chuẩn mực nhất tại Nhật Bản."
      },
      {
        id: "p1l1-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Chào buổi sáng (lịch sự)\"",
        hintVi: "Cụm chào sáng + đuôi lịch sự gozaimasu",
        audioText: "おはようございます",
        tokens: [
          { id: "t1", romaji: "Ohayou", ja: "おはよう" },
          { id: "t2", romaji: "gozaimasu", ja: "ございます" },
          { id: "t3", romaji: "Konbanwa", ja: "こんばんは" },
          { id: "t4", romaji: "ne", ja: "ね" }
        ],
        correctOrder: ["t1", "t2"],
        explanation: "Ohayou + gozaimasu = おはようございます (Chào buổi sáng lịch sự)."
      },
      {
        id: "p1l1-ex3",
        type: "situation",
        prompt: "19h30 tối, bạn vén rèm bước vào một tiệm mì Ramen ấm cúng ở Osaka và chạm mắt bác chủ quán. Bạn chào câu nào tự nhiên nhất?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Ohayou gozaimasu", ja: "おはようございます", vi: "Chào buổi sáng (lịch sự)" },
          { id: "b", romaji: "Konbanwa", ja: "こんばんは", vi: "Chào buổi tối" },
          { id: "c", romaji: "Oyasuminasai", ja: "おやすみなさい", vi: "Chúc ngủ ngon" }
        ],
        correctId: "b",
        explanation: "Buổi tối (19h30) khi mới gặp mặt hay bước vào quán thì 'Konbanwa' là tự nhiên và ghi điểm nhất!"
      },
      {
        id: "p1l1-ex4",
        type: "listening",
        prompt: "Nghe câu sau và chọn ý nghĩa chính xác:",
        audioText: "おやすみなさい",
        displayRef: { romaji: "Oyasuminasai", ja: "おやすみなさい" },
        options: [
          { id: "a", label: "Xin chào (ban ngày)" },
          { id: "b", label: "Chào buổi sáng (lịch sự)" },
          { id: "c", label: "Chúc ngủ ngon" },
          { id: "d", label: "Chào buổi tối" }
        ],
        correctId: "c",
        explanation: "'Oyasumi' gắn với sự nghỉ ngơi — 'Oyasuminasai' là lời chúc ngủ ngon lịch sự."
      },
      {
        id: "p1l1-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Chúc ngủ ngon\"",
        hintVi: "Ghép cụm nghỉ ngơi (Oyasumi) với đuôi nhẹ nhàng (nasai)",
        audioText: "おやすみなさい",
        tokens: [
          { id: "t1", romaji: "Oyasumi", ja: "おやすみ" },
          { id: "t2", romaji: "nasai", ja: "なさい" },
          { id: "t3", romaji: "gozaimasu", ja: "ございます" },
          { id: "t4", romaji: "Mata", ja: "また" }
        ],
        correctOrder: ["t1", "t2"],
        explanation: "Oyasumi + nasai = おやすみなさい (Chúc ngủ ngon)."
      },
      {
        id: "p1l1-ex6",
        type: "situation",
        prompt: "Tan lớp tiếng Nhật buổi chiều, bạn vẫy tay tạm biệt cô bạn thân cùng bàn để hẹn mai lại gặp. Bạn nên nói gì?",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Konbanwa", ja: "こんばんは", vi: "Chào buổi tối" },
          { id: "b", romaji: "Konnichiwa", ja: "こんにちは", vi: "Xin chào (ban ngày)" },
          { id: "c", romaji: "Mata ne", ja: "またね", vi: "Tạm biệt, hẹn gặp lại nhé" }
        ],
        correctId: "c",
        explanation: "Với bạn bè ngang hàng, 'Mata ne!' kèm cái vẫy tay là lời tạm biệt gần gũi và đáng yêu nhất."
      },
      {
        id: "p1l1-ex7",
        type: "listening",
        prompt: "Nghe kỹ phát âm và chọn nghĩa đúng:",
        audioText: "こんにちは",
        displayRef: { romaji: "Konnichiwa", ja: "こんにちは" },
        options: [
          { id: "a", label: "Tạm biệt, hẹn gặp lại nhé" },
          { id: "b", label: "Xin chào (ban ngày)" },
          { id: "c", label: "Chúc ngủ ngon" },
          { id: "d", label: "Chào buổi tối" }
        ],
        correctId: "b",
        explanation: "'Konnichiwa' là lời chào tiêu chuẩn suốt khung giờ ban ngày (trưa và chiều)."
      },
      {
        id: "p1l1-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Tạm biệt, hẹn gặp lại nhé\"",
        hintVi: "Từ 'Lại lần sau' (Mata) + trợ từ thân mật (ne)",
        audioText: "またね",
        tokens: [
          { id: "t1", romaji: "Mata", ja: "また" },
          { id: "t2", romaji: "ne", ja: "ね" },
          { id: "t3", romaji: "nasai", ja: "なさい" },
          { id: "t4", romaji: "Ohayou", ja: "おはよう" }
        ],
        correctOrder: ["t1", "t2"],
        explanation: "Mata (lại nhé) + ne (nhỉ/nhé) = またね (Tạm biệt, hẹn gặp lại nhé)."
      },
      {
        id: "p1l1-ex9",
        type: "situation",
        prompt: "8h30 sáng đến văn phòng ở Tokyo, bạn gặp anh trưởng phòng ở sảnh thang máy. Câu chào nào đúng phép tắc công sở nhất?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Ohayou gozaimasu", ja: "おはようございます", vi: "Chào buổi sáng (lịch sự)" },
          { id: "b", romaji: "Mata ne", ja: "またね", vi: "Tạm biệt, hẹn gặp lại nhé" },
          { id: "c", romaji: "Konnichiwa", ja: "こんにちは", vi: "Xin chào (ban ngày)" }
        ],
        correctId: "a",
        explanation: "Buổi sáng ở công sở gặp cấp trên luôn phải dùng đầy đủ 'Ohayou gozaimasu' kèm cúi đầu nhẹ."
      }
    ]
  },
  {
    id: "p1-l2",
    part: 1,
    order: 2,
    title: "Cảm ơn & Xin lỗi theo mức độ",
    shortLabel: "Cảm ơn & Xin lỗi",
    icon: "bow",
    xp: 20,
    introHeading: "5 câu cảm ơn & xin lỗi đúng sắc thái",
    intro: [
      {
        id: "p1l2-1",
        romaji: "Arigatou gozaimasu",
        romajiChunked: "A-ri-ga-tou · go-za-i-ma-su",
        ja: "ありがとうございます",
        kana: "ありがとうございます",
        vi: "Cảm ơn rất nhiều (lịch sự)",
        nuance: "Cách cảm ơn lịch thiệp và an toàn nhất trong mọi hoàn cảnh: với nhân viên phục vụ, người lạ giúp đỡ, thầy cô và cấp trên."
      },
      {
        id: "p1l2-2",
        romaji: "Doumo",
        romajiChunked: "Dou-mo",
        ja: "どうも",
        kana: "どうも",
        vi: "Cảm ơn nhé / Chào nhé (ngắn gọn)",
        nuance: "Rất hay dùng ngoài đời kèm cái gật đầu nhẹ khi ai đó giữ cửa thang máy giúp hoặc khi nhận hóa đơn ở cửa hàng tiện lợi."
      },
      {
        id: "p1l2-3",
        romaji: "Dou itashimashite",
        romajiChunked: "Dou · i-ta-shi-ma-shi-te",
        ja: "どういたしまして",
        kana: "どういたしまして",
        vi: "Không có chi",
        nuance: "Dùng để đáp lại lịch sự khi ai đó nói lời cảm ơn bạn; kèm theo nụ cười nhẹ sẽ tạo thiện cảm rất tốt."
      },
      {
        id: "p1l2-4",
        romaji: "Sumimasen",
        romajiChunked: "Su-mi-ma-sen",
        ja: "すみません",
        kana: "すみません",
        vi: "Xin lỗi / Cho tôi hỏi chút",
        nuance: "Câu thần chú đa năng số 1 ở Nhật: dùng khi lỡ va chạm nơi công cộng, mở lời hỏi đường người lạ, và gọi nhân viên trong quán ăn."
      },
      {
        id: "p1l2-5",
        romaji: "Gomen nasai",
        romajiChunked: "Go-men · na-sa-i",
        ja: "ごめんなさい",
        kana: "ごめんなさい",
        vi: "Tôi xin lỗi (chân thành, thân thiết)",
        nuance: "Bày tỏ sự hối lỗi cá nhân trực tiếp, chủ yếu dùng với bạn bè, người yêu hoặc gia đình khi lỡ trễ hẹn hay làm sai việc gì."
      }
    ],
    exercises: [
      {
        id: "p1l2-ex1",
        type: "listening",
        prompt: "Nghe câu sau và chọn nghĩa tiếng Việt đúng:",
        audioText: "ありがとうございます",
        displayRef: { romaji: "Arigatou gozaimasu", ja: "ありがとうございます" },
        options: [
          { id: "a", label: "Không có chi" },
          { id: "b", label: "Cảm ơn rất nhiều (lịch sự)" },
          { id: "c", label: "Xin lỗi / Cho tôi hỏi chút" },
          { id: "d", label: "Tôi xin lỗi (thân thiết)" }
        ],
        correctId: "b",
        explanation: "'Arigatou gozaimasu' là lời cảm ơn lịch sự chuẩn mực nhất trong giao tiếp tiếng Nhật."
      },
      {
        id: "p1l2-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Cảm ơn rất nhiều (lịch sự)\"",
        hintVi: "Từ cảm ơn + đuôi kính ngữ gozaimasu",
        audioText: "ありがとうございます",
        tokens: [
          { id: "t1", romaji: "Arigatou", ja: "ありがとう" },
          { id: "t2", romaji: "gozaimasu", ja: "ございます" },
          { id: "t3", romaji: "nasai", ja: "なさい" },
          { id: "t4", romaji: "Gomen", ja: "ごめん" }
        ],
        correctOrder: ["t1", "t2"],
        explanation: "Arigatou + gozaimasu = ありがとうございます (Cảm ơn rất nhiều ạ)."
      },
      {
        id: "p1l2-ex3",
        type: "situation",
        prompt: "Trên chuyến tàu điện đông nghịt ở ga Shinjuku, bạn lỡ xoay người làm balo chạm vào vai người đứng cạnh. Bạn nên nói ngay câu gì?",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "Sumimasen", ja: "すみません", vi: "Xin lỗi ạ!" },
          { id: "b", romaji: "Dou itashimashite", ja: "どういたしまして", vi: "Không có chi" },
          { id: "c", romaji: "Doumo", ja: "どうも", vi: "Cảm ơn nhé" }
        ],
        correctId: "a",
        explanation: "Với người lạ nơi công cộng, phản xạ lịch sự chuẩn Nhật luôn là 'Sumimasen!' kèm cúi nhẹ đầu."
      },
      {
        id: "p1l2-ex4",
        type: "listening",
        prompt: "Nghe và chọn ý nghĩa đúng của câu đáp lại này:",
        audioText: "どういたしまして",
        displayRef: { romaji: "Dou itashimashite", ja: "どういたしまして" },
        options: [
          { id: "a", label: "Cảm ơn nhé (ngắn gọn)" },
          { id: "b", label: "Cho tôi hỏi một chút" },
          { id: "c", label: "Tôi xin lỗi chân thành" },
          { id: "d", label: "Không có chi" }
        ],
        correctId: "d",
        explanation: "'Dou itashimashite' dùng để đáp lại nhẹ nhàng khi được người khác cảm ơn."
      },
      {
        id: "p1l2-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Tôi xin lỗi (chân thành, thân thiết)\"",
        hintVi: "Hai mảnh ghép quen thuộc dùng khi nhận lỗi với bạn bè, người thân",
        audioText: "ごめんなさい",
        tokens: [
          { id: "t1", romaji: "Gomen", ja: "ごめん" },
          { id: "t2", romaji: "nasai", ja: "なさい" },
          { id: "t3", romaji: "gozaimasu", ja: "ございます" },
          { id: "t4", romaji: "Doumo", ja: "どうも" }
        ],
        correctOrder: ["t1", "t2"],
        explanation: "Gomen + nasai = ごめんなさい. Với bạn rất thân có thể nói ngắn là 'Gomen ne!'."
      },
      {
        id: "p1l2-ex6",
        type: "situation",
        prompt: "Bạn nhặt giúp chiếc khăn tay bị rơi cho một bác lớn tuổi ở công viên, bác ấy cúi đầu nói 'Arigatou gozaimasu!'. Bạn mỉm cười đáp sao?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Gomen nasai", ja: "ごめんなさい", vi: "Tôi xin lỗi" },
          { id: "b", romaji: "Dou itashimashite", ja: "どういたしまして", vi: "Không có chi ạ" },
          { id: "c", romaji: "Sumimasen", ja: "すみません", vi: "Xin lỗi cho tôi hỏi" }
        ],
        correctId: "b",
        explanation: "Đáp lại lời cảm ơn bằng 'Dou itashimashite' thể hiện sự nhã nhặn và lịch sự."
      },
      {
        id: "p1l2-ex7",
        type: "listening",
        prompt: "Từ ngắn gọn rất hay nghe ngoài đời này có nghĩa là gì?",
        audioText: "どうも",
        displayRef: { romaji: "Doumo", ja: "どうも" },
        options: [
          { id: "a", label: "Cảm ơn nhé / Chào nhé (ngắn gọn)" },
          { id: "b", label: "Xin lỗi tôi đến muộn" },
          { id: "c", label: "Không có chi đâu" },
          { id: "d", label: "Cho tôi gọi món" }
        ],
        correctId: "a",
        explanation: "'Doumo' cực kỳ tự nhiên trong những tình huống cảm ơn nhanh gọn thường ngày."
      },
      {
        id: "p1l2-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Không có chi\"",
        hintVi: "Từ mở đầu Dou + động từ kính ngữ itashimashite",
        audioText: "どういたしまして",
        tokens: [
          { id: "t1", romaji: "Dou", ja: "どう" },
          { id: "t2", romaji: "itashimashite", ja: "いたしまして" },
          { id: "t3", romaji: "Arigatou", ja: "ありがとう" },
          { id: "t4", romaji: "nasai", ja: "なさい" }
        ],
        correctOrder: ["t1", "t2"],
        explanation: "Dou + itashimashite = どういたしまして (Không có chi)."
      },
      {
        id: "p1l2-ex9",
        type: "situation",
        prompt: "Bạn lỡ ngủ quên nên đến điểm hẹn đi uống trà sữa trễ 15 phút khiến đứa bạn thân đứng đợi. Câu xin lỗi nào đúng sắc thái thân thiết nhất?",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Doumo", ja: "どうも", vi: "Cảm ơn nhé" },
          { id: "b", romaji: "Dou itashimashite", ja: "どういたしまして", vi: "Không có chi" },
          { id: "c", romaji: "Gomen nasai", ja: "ごめんなさい", vi: "Mình xin lỗi nhé!" }
        ],
        correctId: "c",
        explanation: "Khi nhận lỗi trực tiếp với bạn bè vì trễ hẹn, 'Gomen nasai' chân thành và gần gũi hơn 'Sumimasen'."
      }
    ]
  },
  {
    id: "p1-l3",
    part: 1,
    order: 3,
    title: "Nhờ vả & Cứu cánh khẩn cấp",
    shortLabel: "Nhờ khẩn cấp",
    icon: "help",
    xp: 20,
    introHeading: "5 câu cứu nguy khi mới sang Nhật",
    intro: [
      {
        id: "p1l3-1",
        romaji: "Tasukete kudasai",
        romajiChunked: "Ta-su-ke-te · ku-da-sa-i",
        ja: "助けてください",
        kana: "たすけてください",
        vi: "Xin hãy giúp tôi với!",
        nuance: "Câu cầu cứu khẩn cấp khi gặp tai nạn, sự cố sức khỏe hoặc lạc đường nghiêm trọng cần người xung quanh hỗ trợ ngay."
      },
      {
        id: "p1l3-2",
        romaji: "Mou ichido onegaishimasu",
        romajiChunked: "Mou i-chi-do · o-ne-gai-shi-ma-su",
        ja: "もう一度お願いします",
        kana: "もういちどおねがいします",
        vi: "Làm ơn nói lại một lần nữa ạ",
        nuance: "Phao cứu sinh lịch sự khi bạn chưa nghe kịp câu hỏi của nhân viên thu ngân, nhà ga hay cán bộ hành chính."
      },
      {
        id: "p1l3-3",
        romaji: "Yukkuri hanashite kudasai",
        romajiChunked: "Yuk-ku-ri · ha-na-shi-te · ku-da-sa-i",
        ja: "ゆっくり話してください",
        kana: "ゆっくりはなしてください",
        vi: "Xin hãy nói chậm một chút ạ",
        nuance: "Khi người bản xứ nói nhanh theo tốc độ tự nhiên, câu này giúp họ hiểu bạn mới học và sẽ nói chậm, rõ từng từ hơn."
      },
      {
        id: "p1l3-4",
        romaji: "Eigo ga hanasemasu ka",
        romajiChunked: "Ei-go · ga · ha-na-se-ma-su · ka",
        ja: "英語が話せますか",
        kana: "えいごがはなせますか",
        vi: "Bạn có nói được tiếng Anh không?",
        nuance: "Hãy đệm 'Sumimasen,' ở đầu trước khi hỏi câu này tại sân bay, khách sạn hay hiệu thuốc để người nghe không bị giật mình."
      },
      {
        id: "p1l3-5",
        romaji: "Chotto matte kudasai",
        romajiChunked: "Chot-to · mat-te · ku-da-sa-i",
        ja: "ちょっと待ってください",
        kana: "ちょっとまってください",
        vi: "Xin vui lòng đợi một chút ạ",
        nuance: "Cực kỳ hữu ích khi bạn cần vài giây lục tìm vé tàu, tiền xu ở quầy thanh toán hoặc mở điện thoại tra từ điển."
      }
    ],
    exercises: [
      {
        id: "p1l3-ex1",
        type: "listening",
        prompt: "Nghe và chọn đúng điều người nói đang nhờ:",
        audioText: "ゆっくり話してください",
        displayRef: { romaji: "Yukkuri hanashite kudasai", ja: "ゆっくり話してください" },
        options: [
          { id: "a", label: "Xin hãy nói chậm một chút ạ" },
          { id: "b", label: "Xin vui lòng đợi một chút ạ" },
          { id: "c", label: "Bạn có nói được tiếng Anh không?" },
          { id: "d", label: "Xin hãy giúp tôi với!" }
        ],
        correctId: "a",
        explanation: "'Yukkuri' (chậm rãi) + 'hanashite kudasai' (xin hãy nói) = Xin hãy nói chậm một chút ạ."
      },
      {
        id: "p1l3-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Làm ơn nói lại một lần nữa ạ\"",
        hintVi: "Một lần nữa (Mou ichido) + Làm ơn (onegaishimasu)",
        audioText: "もう一度お願いします",
        tokens: [
          { id: "t1", romaji: "Mou ichido", ja: "もう一度" },
          { id: "t2", romaji: "onegaishimasu", ja: "お願いします" },
          { id: "t3", romaji: "Yukkuri", ja: "ゆっくり" },
          { id: "t4", romaji: "hanasemasu", ja: "話せます" }
        ],
        correctOrder: ["t1", "t2"],
        explanation: "Mou ichido (thêm 1 lần nữa) + onegaishimasu (làm ơn) = もう一度お願いします."
      },
      {
        id: "p1l3-ex3",
        type: "situation",
        prompt: "Ở quầy thu ngân cửa hàng tiện lợi, bạn đang loay hoay mở khóa kéo ví để lấy thẻ tàu thanh toán và muốn nhờ nhân viên chờ vài giây. Bạn nói câu nào?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Tasukete kudasai", ja: "助けてください", vi: "Xin hãy giúp tôi với!" },
          { id: "b", romaji: "Chotto matte kudasai", ja: "ちょっと待ってください", vi: "Xin vui lòng đợi một chút ạ" },
          { id: "c", romaji: "Eigo ga hanasemasu ka", ja: "英語が話せますか", vi: "Bạn có nói được tiếng Anh không?" }
        ],
        correctId: "b",
        explanation: "'Chotto matte kudasai' là câu xin chờ vài giây cực kỳ lịch sự và tự nhiên khi đang thao tác dở."
      },
      {
        id: "p1l3-ex4",
        type: "listening",
        prompt: "Nghe câu hỏi sau và chọn nghĩa tiếng Việt đúng:",
        audioText: "英語が話せますか",
        displayRef: { romaji: "Eigo ga hanasemasu ka", ja: "英語が話せますか" },
        options: [
          { id: "a", label: "Làm ơn nói lại một lần nữa ạ" },
          { id: "b", label: "Xin hãy nói chậm một chút ạ" },
          { id: "c", label: "Bạn có nói được tiếng Anh không?" },
          { id: "d", label: "Xin vui lòng đợi một chút ạ" }
        ],
        correctId: "c",
        explanation: "'Eigo' là tiếng Anh, 'hanasemasu ka' là có thể nói được không."
      },
      {
        id: "p1l3-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Xin hãy nói chậm một chút ạ\"",
        hintVi: "Chậm rãi (Yukkuri) → Nói (hanashite) → Xin hãy (kudasai)",
        audioText: "ゆっくり話してください",
        tokens: [
          { id: "t1", romaji: "Yukkuri", ja: "ゆっくり" },
          { id: "t2", romaji: "hanashite", ja: "話して" },
          { id: "t3", romaji: "kudasai", ja: "ください" },
          { id: "t4", romaji: "matte", ja: "待って" },
          { id: "t5", romaji: "ka", ja: "か" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Yukkuri + hanashite + kudasai = ゆっくり話してください."
      },
      {
        id: "p1l3-ex6",
        type: "situation",
        prompt: "Bạn bất ngờ bị trượt chân trật khớp cổ chân ở lối đi nhà ga và không thể tự đứng dậy cùng chiếc vali nặng. Bạn gọi người gần đó ứng cứu bằng câu nào?",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "Tasukete kudasai", ja: "助けてください", vi: "Xin hãy giúp tôi với!" },
          { id: "b", romaji: "Mou ichido onegaishimasu", ja: "もう一度お願いします", vi: "Làm ơn nói lại một lần nữa ạ" },
          { id: "c", romaji: "Chotto matte kudasai", ja: "ちょっと待ってください", vi: "Xin vui lòng đợi một chút ạ" }
        ],
        correctId: "a",
        explanation: "Trong tình huống khẩn cấp cần người ra tay cứu giúp ngay, hãy nói to và rõ 'Tasukete kudasai!'."
      },
      {
        id: "p1l3-ex7",
        type: "listening",
        prompt: "Nghe câu sau và chọn nghĩa phù hợp nhất:",
        audioText: "ちょっと待ってください",
        displayRef: { romaji: "Chotto matte kudasai", ja: "ちょっと待ってください" },
        options: [
          { id: "a", label: "Xin hãy giúp tôi với!" },
          { id: "b", label: "Làm ơn nói lại một lần nữa ạ" },
          { id: "c", label: "Bạn có nói được tiếng Anh không?" },
          { id: "d", label: "Xin vui lòng đợi một chút ạ" }
        ],
        correctId: "d",
        explanation: "'Chotto' (một chút) + 'matte kudasai' (hãy đợi) = Xin vui lòng đợi một chút ạ."
      },
      {
        id: "p1l3-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Bạn có nói được tiếng Anh không?\"",
        hintVi: "Tiếng Anh (Eigo ga) + nói được (hanasemasu) + từ để hỏi (ka)",
        audioText: "英語が話せますか",
        tokens: [
          { id: "t1", romaji: "Eigo ga", ja: "英語が" },
          { id: "t2", romaji: "hanasemasu", ja: "話せます" },
          { id: "t3", romaji: "ka", ja: "か" },
          { id: "t4", romaji: "kudasai", ja: "ください" },
          { id: "t5", romaji: "Chotto", ja: "ちょっと" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Eigo ga + hanasemasu + ka = 英語が話せますか (Bạn có nói được tiếng Anh không?)."
      },
      {
        id: "p1l3-ex9",
        type: "situation",
        prompt: "Nhân viên quầy vé tàu Shinkansen đọc số sân ga hơi nhanh khiến bạn chưa nghe rõ con số cuối. Bạn lịch sự nhờ họ nhắc lại thế nào?",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Tasukete kudasai", ja: "助けてください", vi: "Xin hãy giúp tôi với!" },
          { id: "b", romaji: "Mou ichido onegaishimasu", ja: "もう一度お願いします", vi: "Làm ơn nói lại một lần nữa ạ" },
          { id: "c", romaji: "Chotto matte kudasai", ja: "ちょっと待ってください", vi: "Xin vui lòng đợi một chút ạ" }
        ],
        correctId: "b",
        explanation: "'Mou ichido onegaishimasu' giúp nhân viên vui vẻ nhắc lại thông tin rõ ràng cho bạn ngay."
      }
    ]
  }
];
