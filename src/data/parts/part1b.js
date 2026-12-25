export const PART1_LESSONS_B = [
  {
    id: "p1-l4",
    part: 1,
    order: 4,
    title: "Hỏi tên & Làm quen bước đầu",
    shortLabel: "Làm quen",
    icon: "badge",
    xp: 20,
    introHeading: "5 câu mở màn làm quen cực thiện cảm",
    intro: [
      {
        id: "p1l4-1",
        romaji: "Hajimemashite",
        romajiChunked: "Ha-ji-me-ma-shi-te",
        ja: "はじめまして",
        kana: "はじめまして",
        vi: "Rất vui được gặp bạn lần đầu",
        nuance: "Chỉ dùng duy nhất trong lần gặp mặt đầu tiên để mở đầu màn tự giới thiệu bản thân (jikoshoukai)."
      },
      {
        id: "p1l4-2",
        romaji: "Onamae wa nan desu ka",
        romajiChunked: "O-na-ma-e · wa · nan · de-su · ka",
        ja: "お名前は何ですか",
        kana: "おなまえはなんですか",
        vi: "Tên của bạn là gì ạ?",
        nuance: "Chữ kính ngữ 'O-' đặt trước 'namae' (tên) thể hiện sự tôn trọng lịch thiệp với người đối diện ngay từ phút đầu."
      },
      {
        id: "p1l4-3",
        romaji: "Watashi wa Minh desu",
        romajiChunked: "Wa-ta-shi · wa · Minh · de-su",
        ja: "私はミンです",
        kana: "わたしはミンです",
        vi: "Tôi là Minh",
        nuance: "Mẫu câu giới thiệu tên kinh điển; tên người Việt khi chuyển sang tiếng Nhật luôn được viết bằng chữ cứng Katakana (như ミン - Minh)."
      },
      {
        id: "p1l4-4",
        romaji: "Betonamu kara kimashita",
        romajiChunked: "Be-to-na-mu · ka-ra · ki-ma-shi-ta",
        ja: "ベトナムから来ました",
        kana: "ベトナムからきました",
        vi: "Tôi đến từ Việt Nam",
        nuance: "Người Nhật rất yêu mến phở, bánh mì và sự chăm chỉ của người Việt; nói câu này thường mở đầu cuộc trò chuyện cực kỳ hào hứng!"
      },
      {
        id: "p1l4-5",
        romaji: "Yoroshiku onegaishimasu",
        romajiChunked: "Yo-ro-shi-ku · o-ne-gai-shi-ma-su",
        ja: "よろしくお願いします",
        kana: "よろしくおねがいします",
        vi: "Rất mong được bạn giúp đỡ",
        nuance: "Câu chốt vàng khép lại màn giới thiệu bản thân, vừa nói vừa cúi đầu khoảng 15–30 độ để gửi gắm thiện chí gắn kết tốt đẹp."
      }
    ],
    exercises: [
      {
        id: "p1l4-ex1",
        type: "listening",
        prompt: "Nghe câu mở đầu làm quen này và chọn nghĩa đúng:",
        audioText: "はじめまして",
        displayRef: { romaji: "Hajimemashite", ja: "はじめまして" },
        options: [
          { id: "a", label: "Rất vui được gặp bạn lần đầu" },
          { id: "b", label: "Tên của bạn là gì ạ?" },
          { id: "c", label: "Tôi đến từ Việt Nam" },
          { id: "d", label: "Rất mong được bạn giúp đỡ" }
        ],
        correctId: "a",
        explanation: "'Hajimemashite' xuất phát từ động từ 'hajimeru' (bắt đầu), luôn là lời chào mở màn khi mới gặp lần đầu."
      },
      {
        id: "p1l4-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Tôi đến từ Việt Nam\"",
        hintVi: "Việt Nam (Betonamu) + từ (kara) + đã đến (kimashita)",
        audioText: "ベトナムから来ました",
        tokens: [
          { id: "t1", romaji: "Betonamu", ja: "ベトナム" },
          { id: "t2", romaji: "kara", ja: "から" },
          { id: "t3", romaji: "kimashita", ja: "来ました" },
          { id: "t4", romaji: "Onamae", ja: "お名前" },
          { id: "t5", romaji: "nan", ja: "何" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Betonamu + kara (từ) + kimashita (đã đến) = ベトナムから来ました."
      },
      {
        id: "p1l4-ex3",
        type: "situation",
        prompt: "Ngày đầu tiên nhận việc làm thêm ở quán cà phê tại Tokyo, sau khi giới thiệu tên và quê quán với chị quản lý, bạn chốt lại bằng câu nào kèm cúi đầu?",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Onamae wa nan desu ka", ja: "お名前は何ですか", vi: "Tên của bạn là gì ạ?" },
          { id: "b", romaji: "Yoroshiku onegaishimasu", ja: "よろしくお願いします", vi: "Rất mong được giúp đỡ ạ" },
          { id: "c", romaji: "Hajimemashite", ja: "はじめまして", vi: "Rất vui được gặp lần đầu" }
        ],
        correctId: "b",
        explanation: "Mọi màn tự giới thiệu chuẩn Nhật đều mở bằng 'Hajimemashite' và khép lại ấn tượng bằng 'Yoroshiku onegaishimasu'."
      },
      {
        id: "p1l4-ex4",
        type: "listening",
        prompt: "Nghe câu hỏi và chọn nghĩa tiếng Việt chính xác:",
        audioText: "お名前は何ですか",
        displayRef: { romaji: "Onamae wa nan desu ka", ja: "お名前は何ですか" },
        options: [
          { id: "a", label: "Tôi là Minh" },
          { id: "b", label: "Rất mong được bạn giúp đỡ" },
          { id: "c", label: "Tên của bạn là gì ạ?" },
          { id: "d", label: "Tôi đến từ Việt Nam" }
        ],
        correctId: "c",
        explanation: "'Onamae' là quý danh/tên của bạn, 'nan desu ka' là là gì ạ."
      },
      {
        id: "p1l4-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Tôi là Minh\"",
        hintVi: "Tôi là (Watashi wa) + Tên riêng (Minh) + đuôi khẳng định lịch sự (desu)",
        audioText: "私はミンです",
        tokens: [
          { id: "t1", romaji: "Watashi wa", ja: "私は" },
          { id: "t2", romaji: "Minh", ja: "ミン" },
          { id: "t3", romaji: "desu", ja: "です" },
          { id: "t4", romaji: "kara", ja: "から" },
          { id: "t5", romaji: "ka", ja: "か" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Watashi wa + Minh + desu = 私はミンです (Bạn có thể thay 'Minh' bằng tên của chính mình!)."
      },
      {
        id: "p1l4-ex6",
        type: "situation",
        prompt: "Tại buổi giao lưu văn hóa quốc tế ở trường, bạn muốn lịch sự hỏi tên một bạn sinh viên Nhật mới ngồi xuống cạnh mình. Bạn hỏi câu nào?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Onamae wa nan desu ka", ja: "お名前は何ですか", vi: "Tên của bạn là gì ạ?" },
          { id: "b", romaji: "Watashi wa Minh desu", ja: "私はミンです", vi: "Tôi là Minh" },
          { id: "c", romaji: "Betonamu kara kimashita", ja: "ベトナムから来ました", vi: "Tôi đến từ Việt Nam" }
        ],
        correctId: "a",
        explanation: "'Onamae wa nan desu ka' là cách hỏi tên vừa thân thiện vừa giữ đúng phép lịch sự."
      },
      {
        id: "p1l4-ex7",
        type: "listening",
        prompt: "Nghe câu giới thiệu sau và chọn nghĩa đúng:",
        audioText: "ベトナムから来ました",
        displayRef: { romaji: "Betonamu kara kimashita", ja: "ベトナムから来ました" },
        options: [
          { id: "a", label: "Rất vui được gặp bạn lần đầu" },
          { id: "b", label: "Tôi đến từ Việt Nam" },
          { id: "c", label: "Tên của bạn là gì ạ?" },
          { id: "d", label: "Tôi là Minh" }
        ],
        correctId: "b",
        explanation: "'Betonamu' là cách người Nhật phát âm chữ Việt Nam, đi cùng 'kara kimashita' là đến từ."
      },
      {
        id: "p1l4-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Rất mong được bạn giúp đỡ\"",
        hintVi: "Ghép 2 cụm kinh điển khép lại lời giới thiệu",
        audioText: "よろしくお願いします",
        tokens: [
          { id: "t1", romaji: "Yoroshiku", ja: "よろしく" },
          { id: "t2", romaji: "onegaishimasu", ja: "お願いします" },
          { id: "t3", romaji: "Hajimemashite", ja: "はじめまして" },
          { id: "t4", romaji: "kimashita", ja: "来ました" }
        ],
        correctOrder: ["t1", "t2"],
        explanation: "Yoroshiku + onegaishimasu = よろしくお願いします (Rất mong được bạn giúp đỡ)."
      },
      {
        id: "p1l4-ex9",
        type: "situation",
        prompt: "Mới chuyển đến khu nhà trọ ở Kyoto, bạn bấm chuông sang chào làm quen bác hàng xóm lần đầu tiên. Câu mở lời đầu tiên trước khi xưng tên là gì?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Betonamu kara kimashita", ja: "ベトナムから来ました", vi: "Tôi đến từ Việt Nam" },
          { id: "b", romaji: "Onamae wa nan desu ka", ja: "お名前は何ですか", vi: "Tên của bạn là gì ạ?" },
          { id: "c", romaji: "Hajimemashite", ja: "はじめまして", vi: "Rất vui được gặp bác lần đầu ạ" }
        ],
        correctId: "c",
        explanation: "Lần đầu tiên diện kiến hàng xóm hay đồng nghiệp mới, luôn mở lời bằng 'Hajimemashite!' trước khi giới thiệu tên."
      }
    ]
  },
  {
    id: "p1-l5",
    part: 1,
    order: 5,
    title: "Con số & Thời gian cơ bản",
    shortLabel: "Số & Giờ",
    icon: "clock",
    xp: 25,
    introHeading: "5 mẫu câu đếm số & hỏi giờ thiết yếu",
    intro: [
      {
        id: "p1l5-1",
        romaji: "Ima nanji desu ka",
        romajiChunked: "I-ma · nan-ji · de-su · ka",
        ja: "今何時ですか",
        kana: "いまなんじですか",
        vi: "Bây giờ là mấy giờ ạ?",
        nuance: "Khi hỏi giờ người lạ ở trạm xe buýt hay công viên, đừng quên đệm 'Sumimasen,' phía trước để mở lời thật tự nhiên."
      },
      {
        id: "p1l5-2",
        romaji: "Hitotsu onegaishimasu",
        romajiChunked: "Hi-to-tsu · o-ne-gai-shi-ma-su",
        ja: "一つお願いします",
        kana: "ひとつおねがいします",
        vi: "Cho tôi 1 cái ạ",
        nuance: "'Hitotsu' là đơn vị đếm đồ vật đa năng: chỉ tay vào món bánh, phần ăn trên thực đơn rồi nói câu này là gọi món siêu mượt!"
      },
      {
        id: "p1l5-3",
        romaji: "Futari desu",
        romajiChunked: "Fu-ta-ri · de-su",
        ja: "二人です",
        kana: "ふたりです",
        vi: "Chúng tôi đi 2 người",
        nuance: "Bước vào nhà hàng Nhật, nhân viên sẽ hỏi đoàn mấy khách ('Nanmei-sama desu ka?'); giơ 2 ngón tay kèm 'Futari desu' là chuẩn xác ngay."
      },
      {
        id: "p1l5-4",
        romaji: "Kyou wa nan-youbi desu ka",
        romajiChunked: "Kyou · wa · nan-you-bi · de-su · ka",
        ja: "今日は何曜日ですか",
        kana: "きょうはなんようびですか",
        vi: "Hôm nay là thứ mấy ạ?",
        nuance: "Cực kỳ thiết thực khi sống tại Nhật vì lịch phân loại rác đốt được/tái chế và ngày đóng cửa bảo tàng đều theo đúng thứ trong tuần."
      },
      {
        id: "p1l5-5",
        romaji: "San-ji han desu",
        romajiChunked: "San-ji · han · de-su",
        ja: "三時半です",
        kana: "さんじはんです",
        vi: "Bây giờ là 3 giờ rưỡi",
        nuance: "Chữ 'han' (半 - bán) nghĩa là rưỡi/30 phút; văn hóa Nhật rất coi trọng giờ giấc nên hẹn 3 giờ rưỡi thường có mặt từ 3h25."
      }
    ],
    exercises: [
      {
        id: "p1l5-ex1",
        type: "listening",
        prompt: "Nghe câu hỏi sau và chọn nghĩa tiếng Việt đúng:",
        audioText: "今何時ですか",
        displayRef: { romaji: "Ima nanji desu ka", ja: "今何時ですか" },
        options: [
          { id: "a", label: "Hôm nay là thứ mấy ạ?" },
          { id: "b", label: "Bây giờ là mấy giờ ạ?" },
          { id: "c", label: "Bây giờ là 3 giờ rưỡi" },
          { id: "d", label: "Chúng tôi đi 2 người" }
        ],
        correctId: "b",
        explanation: "'Ima' là bây giờ, 'nanji' là mấy giờ — 'Ima nanji desu ka' là Bây giờ là mấy giờ ạ?"
      },
      {
        id: "p1l5-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Cho tôi 1 cái ạ\"",
        hintVi: "Một cái (Hitotsu) + Làm ơn cho tôi (onegaishimasu)",
        audioText: "一つお願いします",
        tokens: [
          { id: "t1", romaji: "Hitotsu", ja: "一つ" },
          { id: "t2", romaji: "onegaishimasu", ja: "お願いします" },
          { id: "t3", romaji: "Futari", ja: "二人" },
          { id: "t4", romaji: "nanji", ja: "何時" }
        ],
        correctOrder: ["t1", "t2"],
        explanation: "Hitotsu (1 cái) + onegaishimasu (vui lòng cho tôi) = 一つお願いします."
      },
      {
        id: "p1l5-ex3",
        type: "situation",
        prompt: "Bạn và một người bạn bước vào quán nướng Izakaya buổi tối, nhân viên ra cửa đón và hỏi đi mấy khách. Bạn đáp lại thế nào?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Hitotsu onegaishimasu", ja: "一つお願いします", vi: "Cho tôi 1 cái ạ" },
          { id: "b", romaji: "San-ji han desu", ja: "三時半です", vi: "Bây giờ là 3 giờ rưỡi" },
          { id: "c", romaji: "Futari desu", ja: "二人です", vi: "Chúng tôi đi 2 người" }
        ],
        correctId: "c",
        explanation: "Đếm số người dùng 'Hitori' (1 người) và 'Futari' (2 người), không dùng 'Hitotsu' (đếm đồ vật) nhé!"
      },
      {
        id: "p1l5-ex4",
        type: "listening",
        prompt: "Nghe mốc thời gian sau và chọn đáp án đúng:",
        audioText: "三時半です",
        displayRef: { romaji: "San-ji han desu", ja: "三時半です" },
        options: [
          { id: "a", label: "Bây giờ là 3 giờ rưỡi" },
          { id: "b", label: "Cho tôi 1 cái ạ" },
          { id: "c", label: "Hôm nay là thứ mấy ạ?" },
          { id: "d", label: "Chúng tôi đi 2 người" }
        ],
        correctId: "a",
        explanation: "'San-ji' là 3 giờ, 'han' là rưỡi (30 phút) → 'San-ji han desu' là Bây giờ là 3 giờ rưỡi."
      },
      {
        id: "p1l5-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Hôm nay là thứ mấy ạ?\"",
        hintVi: "Hôm nay (Kyou wa) + thứ mấy (nan-youbi) + đuôi câu hỏi (desu ka)",
        audioText: "今日は何曜日ですか",
        tokens: [
          { id: "t1", romaji: "Kyou wa", ja: "今日は" },
          { id: "t2", romaji: "nan-youbi", ja: "何曜日" },
          { id: "t3", romaji: "desu ka", ja: "ですか" },
          { id: "t4", romaji: "han", ja: "半" },
          { id: "t5", romaji: "Hitotsu", ja: "一つ" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Kyou wa + nan-youbi + desu ka = 今日は何曜日ですか (Hôm nay là thứ mấy ạ?)."
      },
      {
        id: "p1l5-ex6",
        type: "situation",
        prompt: "Đứng trước xe bán bánh cá Taiyaki nóng hổi, bạn chỉ vào loại bánh nhân kem trứng trên bảng giá và muốn mua 1 chiếc ăn thử. Bạn nói sao?",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Hitotsu onegaishimasu", ja: "一つお願いします", vi: "Cho tôi 1 cái ạ" },
          { id: "b", romaji: "Futari desu", ja: "二人です", vi: "Chúng tôi đi 2 người" },
          { id: "c", romaji: "Kyou wa nan-youbi desu ka", ja: "今日は何曜日ですか", vi: "Hôm nay là thứ mấy ạ?" }
        ],
        correctId: "a",
        explanation: "Chỉ nhẹ vào món + 'Hitotsu onegaishimasu' là bí kíp mua đồ ăn đường phố cực nhạy tại Nhật!"
      },
      {
        id: "p1l5-ex7",
        type: "listening",
        prompt: "Nghe câu ngắn tại cửa nhà hàng và chọn nghĩa đúng:",
        audioText: "二人です",
        displayRef: { romaji: "Futari desu", ja: "二人です" },
        options: [
          { id: "a", label: "Cho tôi 1 cái ạ" },
          { id: "b", label: "Bây giờ là mấy giờ ạ?" },
          { id: "c", label: "Bây giờ là 3 giờ rưỡi" },
          { id: "d", label: "Chúng tôi đi 2 người" }
        ],
        correctId: "d",
        explanation: "'Futari desu' nghĩa là đi 2 người, câu nói quen thuộc mỗi khi vào quán ăn cùng bạn."
      },
      {
        id: "p1l5-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Bây giờ là 3 giờ rưỡi\"",
        hintVi: "3 giờ (San-ji) + rưỡi (han) + là (desu)",
        audioText: "三時半です",
        tokens: [
          { id: "t1", romaji: "San-ji", ja: "三時" },
          { id: "t2", romaji: "han", ja: "半" },
          { id: "t3", romaji: "desu", ja: "です" },
          { id: "t4", romaji: "nan-youbi", ja: "何曜日" },
          { id: "t5", romaji: "Ima", ja: "今" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "San-ji + han + desu = 三時半です (Bây giờ là 3 giờ rưỡi)."
      },
      {
        id: "p1l5-ex9",
        type: "situation",
        prompt: "Điện thoại bạn sập nguồn hết pin đúng lúc đang ngồi đợi xe buýt về khách sạn, xung quanh không có đồng hồ công cộng. Bạn hỏi người đứng cạnh câu gì?",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "San-ji han desu", ja: "三時半です", vi: "Bây giờ là 3 giờ rưỡi" },
          { id: "b", romaji: "Ima nanji desu ka", ja: "今何時ですか", vi: "Bây giờ là mấy giờ ạ?" },
          { id: "c", romaji: "Kyou wa nan-youbi desu ka", ja: "今日は何曜日ですか", vi: "Hôm nay là thứ mấy ạ?" }
        ],
        correctId: "b",
        explanation: "Mở lời 'Sumimasen, ima nanji desu ka?' để hỏi giờ hiện tại một cách lịch sự."
      }
    ]
  },
  {
    id: "p1-l6",
    part: 1,
    order: 6,
    title: "Đồng ý & Từ chối khéo léo",
    shortLabel: "Đồng ý / Từ chối",
    icon: "heart",
    xp: 25,
    introHeading: "5 cách gật đầu & từ chối không mất lòng",
    intro: [
      {
        id: "p1l6-1",
        romaji: "Hai, sou desu",
        romajiChunked: "Hai · sou · de-su",
        ja: "はい、そうです",
        kana: "はい、そうです",
        vi: "Vâng, đúng vậy ạ",
        nuance: "Cách xác nhận thông tin rõ ràng, chuẩn mực khi lễ tân hỏi lại tên đặt phòng, quốc tịch hay món bạn vừa gọi."
      },
      {
        id: "p1l6-2",
        romaji: "Daijoubu desu",
        romajiChunked: "Dai-jou-bu · de-su",
        ja: "大丈夫です",
        kana: "だいじょうぶです",
        vi: "Không sao đâu / Tôi ổn ạ",
        nuance: "Từ đa dụng bậc nhất ở Nhật: vừa dùng để trấn an khi ai đó xin lỗi bạn, vừa kèm cử chỉ xua nhẹ bàn tay để từ chối mua túi nilon."
      },
      {
        id: "p1l6-3",
        romaji: "Iie, kekkou desu",
        romajiChunked: "I-i-e · kek-kou · de-su",
        ja: "いいえ、結構です",
        kana: "いいえ、けっこうです",
        vi: "Không, tôi đủ rồi ạ",
        nuance: "Cách từ chối lịch thiệp và dứt khoát khi nhân viên mời mở thẻ thành viên, rót thêm nước hoặc chào mời dịch vụ bạn không cần."
      },
      {
        id: "p1l6-4",
        romaji: "Chotto wakarimasen",
        romajiChunked: "Chot-to · wa-ka-ri-ma-sen",
        ja: "ちょっと分かりません",
        kana: "ちょっとわかりません",
        vi: "Tôi không rõ lắm ạ",
        nuance: "Đệm chữ 'chotto' (hơi/một chút) trước 'wakarimasen' giúp lời thú nhận không biết nghe mềm mỏng, tinh tế hơn nhiều so với nói thẳng."
      },
      {
        id: "p1l6-5",
        romaji: "Ii desu yo",
        romajiChunked: "I-i · de-su · yo",
        ja: "いいですよ",
        kana: "いいですよ",
        vi: "Được chứ, thoải mái đi!",
        nuance: "Trợ từ 'yo' cuối câu mang sắc thái cởi mở, vui vẻ khi bạn đồng ý cho ai đó mượn bút, ngồi ghép bàn hoặc đổi chỗ."
      }
    ],
    exercises: [
      {
        id: "p1l6-ex1",
        type: "listening",
        prompt: "Nghe câu xác nhận sau và chọn nghĩa tiếng Việt đúng:",
        audioText: "はい、そうです",
        displayRef: { romaji: "Hai, sou desu", ja: "はい、そうです" },
        options: [
          { id: "a", label: "Không, tôi đủ rồi ạ" },
          { id: "b", label: "Vâng, đúng vậy ạ" },
          { id: "c", label: "Tôi không rõ lắm ạ" },
          { id: "d", label: "Được chứ, thoải mái đi!" }
        ],
        correctId: "b",
        explanation: "'Hai' là vâng, 'sou desu' là đúng như vậy — câu xác nhận lịch sự rất hay dùng."
      },
      {
        id: "p1l6-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Tôi không rõ lắm ạ\"",
        hintVi: "Từ làm mềm câu (Chotto) + không hiểu/không biết (wakarimasen)",
        audioText: "ちょっと分かりません",
        tokens: [
          { id: "t1", romaji: "Chotto", ja: "ちょっと" },
          { id: "t2", romaji: "wakarimasen", ja: "分かりません" },
          { id: "t3", romaji: "Daijoubu", ja: "大丈夫" },
          { id: "t4", romaji: "yo", ja: "よ" }
        ],
        correctOrder: ["t1", "t2"],
        explanation: "Chotto + wakarimasen = ちょっと分かりません (Tôi không rõ lắm ạ)."
      },
      {
        id: "p1l6-ex3",
        type: "situation",
        prompt: "Lúc thanh toán ở siêu thị điện máy, thu ngân hỏi bạn có muốn đăng ký làm thẻ tích điểm của chuỗi cửa hàng không, nhưng ngày mai bạn đã bay về nước. Bạn từ chối lịch sự thế nào?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Hai, sou desu", ja: "はい、そうです", vi: "Vâng, đúng vậy ạ" },
          { id: "b", romaji: "Ii desu yo", ja: "いいですよ", vi: "Được chứ, thoải mái đi!" },
          { id: "c", romaji: "Iie, kekkou desu", ja: "いいえ、結構です", vi: "Không, tôi đủ rồi ạ" }
        ],
        correctId: "c",
        explanation: "'Iie, kekkou desu' là câu từ chối rõ ràng mà vẫn giữ trọn sự trang nhã, không làm phật lòng nhân viên."
      },
      {
        id: "p1l6-ex4",
        type: "listening",
        prompt: "Nghe câu trả lời thân thiện này và chọn nghĩa đúng:",
        audioText: "いいですよ",
        displayRef: { romaji: "Ii desu yo", ja: "いいですよ" },
        options: [
          { id: "a", label: "Được chứ, thoải mái đi!" },
          { id: "b", label: "Tôi không rõ lắm ạ" },
          { id: "c", label: "Không, tôi đủ rồi ạ" },
          { id: "d", label: "Vâng, đúng vậy ạ" }
        ],
        correctId: "a",
        explanation: "'Ii desu yo' mang âm điệu tươi vui, dễ chịu khi bạn sẵn lòng đồng ý với lời xin phép của ai đó."
      },
      {
        id: "p1l6-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Không, tôi đủ rồi ạ\"",
        hintVi: "Không (Iie,) + đủ rồi (kekkou) + đuôi lịch sự (desu)",
        audioText: "いいえ、結構です",
        tokens: [
          { id: "t1", romaji: "Iie,", ja: "いいえ、" },
          { id: "t2", romaji: "kekkou", ja: "結構" },
          { id: "t3", romaji: "desu", ja: "です" },
          { id: "t4", romaji: "Hai,", ja: "はい、" },
          { id: "t5", romaji: "yo", ja: "よ" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Iie, + kekkou + desu = いいえ、結構です (Không, tôi đủ rồi / không cần thêm đâu ạ)."
      },
      {
        id: "p1l6-ex6",
        type: "situation",
        prompt: "Trong khu ẩm thực đông kín chỗ, một bạn du khách lịch sự chỉ vào chiếc ghế dư ở bàn bạn xin phép lấy sang bàn bên cạnh. Bạn mỉm cười đồng ý thế nào?",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Chotto wakarimasen", ja: "ちょっと分かりません", vi: "Tôi không rõ lắm ạ" },
          { id: "b", romaji: "Ii desu yo", ja: "いいですよ", vi: "Được chứ, thoải mái đi!" },
          { id: "c", romaji: "Iie, kekkou desu", ja: "いいえ、結構です", vi: "Không, tôi đủ rồi ạ" }
        ],
        correctId: "b",
        explanation: "Nói 'Ii desu yo!' kèm nụ cười sẽ giúp người xin phép cảm thấy thoải mái ngay lập tức."
      },
      {
        id: "p1l6-ex7",
        type: "listening",
        prompt: "Nghe câu đa năng sau và chọn nghĩa tiếng Việt phù hợp:",
        audioText: "大丈夫です",
        displayRef: { romaji: "Daijoubu desu", ja: "大丈夫です" },
        options: [
          { id: "a", label: "Tôi không rõ lắm ạ" },
          { id: "b", label: "Vâng, đúng vậy ạ" },
          { id: "c", label: "Được chứ, thoải mái đi!" },
          { id: "d", label: "Không sao đâu / Tôi ổn ạ" }
        ],
        correctId: "d",
        explanation: "'Daijoubu desu' vừa dùng để báo mình vẫn ổn/không sao, vừa dùng để từ chối nhẹ nhàng."
      },
      {
        id: "p1l6-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Vâng, đúng vậy ạ\"",
        hintVi: "Vâng (Hai,) + đúng thế (sou) + đuôi lịch sự (desu)",
        audioText: "はい、そうです",
        tokens: [
          { id: "t1", romaji: "Hai,", ja: "はい、" },
          { id: "t2", romaji: "sou", ja: "そう" },
          { id: "t3", romaji: "desu", ja: "です" },
          { id: "t4", romaji: "Iie,", ja: "いいえ、" },
          { id: "t5", romaji: "wakarimasen", ja: "分かりません" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Hai, + sou + desu = はい、そうです (Vâng, đúng vậy ạ)."
      },
      {
        id: "p1l6-ex9",
        type: "situation",
        prompt: "Một bác người Nhật trên phố dừng lại hỏi bạn đường đến một phòng khám nha khoa nhỏ trong ngõ mà chính bạn cũng mới tới khu này lần đầu nên không biết. Bạn đáp sao cho tinh tế?",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "Chotto wakarimasen", ja: "ちょっと分かりません", vi: "Xin lỗi, tôi không rõ lắm ạ" },
          { id: "b", romaji: "Hai, sou desu", ja: "はい、そうです", vi: "Vâng, đúng vậy ạ" },
          { id: "c", romaji: "Ii desu yo", ja: "いいですよ", vi: "Được chứ, thoải mái đi!" }
        ],
        correctId: "a",
        explanation: "Nói 'Sumimasen, chotto wakarimasen' là cách báo mình không biết khéo léo và chuẩn phong thái người Nhật nhất."
      }
    ]
  }
];
