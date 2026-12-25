export const PART3_LESSONS_A = [
  {
    id: "p3-l1",
    part: 3,
    order: 1,
    title: "Giới thiệu sở thích & Quê quán",
    shortLabel: "Sở thích",
    icon: "star",
    xp: 25,
    introHeading: "5 câu kể về bản thân thu hút người nghe",
    intro: [
      {
        id: "p3l1-1",
        romaji: "Shumi wa ryokou desu",
        romajiChunked: "Shu-mi wa · ryo-kou · de-su",
        ja: "趣味は旅行です",
        kana: "しゅみはりょこうです",
        vi: "Sở thích của tôi là du lịch",
        nuance: "Mẫu 'Shumi wa [danh từ] desu' là câu mở lời kinh điển giúp bạn Nhật dễ hỏi tiếp bạn đã đi những đâu."
      },
      {
        id: "p3l1-2",
        romaji: "Hanoi shusshin desu",
        romajiChunked: "Ha-no-i · shus-shin · de-su",
        ja: "ハノイ出身です",
        kana: "ハノイしゅっしんです",
        vi: "Tôi quê ở Hà Nội",
        nuance: "Ghép tên thành phố hoặc tỉnh + 'shusshin desu' (xuất thân từ...) nghe tự nhiên đúng chất người bản xứ."
      },
      {
        id: "p3l1-3",
        romaji: "Nihon no ryouri ga daisuki desu",
        romajiChunked: "Ni-hon no · ryou-ri ga · dai-su-ki · de-su",
        ja: "日本の料理が大好きです",
        kana: "にほんのりょうりがだいすきです",
        vi: "Tôi rất mê ẩm thực Nhật",
        nuance: "'Daisuki' nhấn mạnh mức độ cực kỳ yêu thích, nói câu này người Nhật nào nghe cũng vui và sẵn sàng chỉ quán ngon."
      },
      {
        id: "p3l1-4",
        romaji: "Shuumatsu wa nani o shimasu ka",
        romajiChunked: "Shuu-ma-tsu wa · na-ni o · shi-ma-su ka",
        ja: "週末は何をしますか",
        kana: "しゅうまつはなにをしますか",
        vi: "Cuối tuần bạn thường làm gì?",
        nuance: "Câu hỏi chuyển mạch khéo léo từ tự giới thiệu sang trò chuyện hai chiều mà vẫn giữ lịch sự."
      },
      {
        id: "p3l1-5",
        romaji: "Ongaku o kiku no ga suki desu",
        romajiChunked: "On-ga-ku o · ki-ku no ga · su-ki · de-su",
        ja: "音楽を聴くのが好きです",
        kana: "おんがくをきくのがすきです",
        vi: "Tôi thích nghe nhạc",
        nuance: "Thêm 'no ga suki desu' sau động từ nguyên mẫu ('kiku' = nghe) để diễn tả sở thích gắn với một hành động cụ thể."
      }
    ],
    exercises: [
      {
        id: "p3l1-ex1",
        type: "listening",
        prompt: "Nghe câu giới thiệu và chọn nghĩa tiếng Việt đúng:",
        audioText: "趣味は旅行です",
        displayRef: { romaji: "Shumi wa ryokou desu", ja: "趣味は旅行です" },
        options: [
          { id: "a", label: "Tôi quê ở Hà Nội" },
          { id: "b", label: "Sở thích của tôi là du lịch" },
          { id: "c", label: "Cuối tuần bạn thường làm gì?" },
          { id: "d", label: "Tôi thích nghe nhạc" }
        ],
        correctId: "b",
        explanation: "'Shumi' là sở thích, 'ryokou' là du lịch — 'Shumi wa ryokou desu' nghĩa là Sở thích của tôi là du lịch."
      },
      {
        id: "p3l1-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Tôi quê ở Hà Nội\"",
        hintVi: "Tên thành phố → xuất thân (shusshin) → desu",
        audioText: "ハノイ出身です",
        tokens: [
          { id: "t1", romaji: "Hanoi", ja: "ハノイ" },
          { id: "t2", romaji: "shusshin", ja: "出身" },
          { id: "t3", romaji: "desu", ja: "です" },
          { id: "t4", romaji: "ryokou", ja: "旅行" },
          { id: "t5", romaji: "ka", ja: "か" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Ghép tên thành phố trước 'shusshin desu': Hanoi shusshin desu (ハノイ出身です)."
      },
      {
        id: "p3l1-ex3",
        type: "situation",
        prompt: "Trong buổi tiệc chào mừng đồng nghiệp mới ở Tokyo, mọi người hỏi bạn có hợp đồ ăn bên này không. Bạn hào hứng đáp sao để ghi điểm?",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Shuumatsu wa nani o shimasu ka", ja: "週末は何をしますか", vi: "Cuối tuần bạn thường làm gì?" },
          { id: "b", romaji: "Nihon no ryouri ga daisuki desu", ja: "日本の料理が大好きです", vi: "Tôi rất mê ẩm thực Nhật" },
          { id: "c", romaji: "Hanoi shusshin desu", ja: "ハノイ出身です", vi: "Tôi quê ở Hà Nội" }
        ],
        correctId: "b",
        explanation: "'Nihon no ryouri ga daisuki desu' thể hiện niềm yêu thích đồ ăn Nhật chân thành, giúp cuộc trò chuyện rôm rả ngay!"
      },
      {
        id: "p3l1-ex4",
        type: "listening",
        prompt: "Nghe câu hỏi bắt chuyện và chọn nghĩa đúng:",
        audioText: "週末は何をしますか",
        displayRef: { romaji: "Shuumatsu wa nani o shimasu ka", ja: "週末は何をしますか" },
        options: [
          { id: "a", label: "Cuối tuần bạn thường làm gì?" },
          { id: "b", label: "Bạn đến từ thành phố nào?" },
          { id: "c", label: "Tôi rất mê ẩm thực Nhật" },
          { id: "d", label: "Sở thích của bạn là gì?" }
        ],
        correctId: "a",
        explanation: "'Shuumatsu' = cuối tuần, 'nani o shimasu ka' = làm gì."
      },
      {
        id: "p3l1-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Tôi thích nghe nhạc\"",
        hintVi: "Âm nhạc (ongaku o) → việc nghe (kiku no ga) → thích (suki desu)",
        audioText: "音楽を聴くのが好きです",
        tokens: [
          { id: "t1", romaji: "Ongaku o", ja: "音楽を" },
          { id: "t2", romaji: "kiku no ga", ja: "聴くのが" },
          { id: "t3", romaji: "suki", ja: "好き" },
          { id: "t4", romaji: "desu", ja: "です" },
          { id: "t5", romaji: "shusshin", ja: "出身" }
        ],
        correctOrder: ["t1", "t2", "t3", "t4"],
        explanation: "Ongaku o + kiku no ga + suki + desu (音楽を聴くのが好きです)!"
      },
      {
        id: "p3l1-ex6",
        type: "situation",
        prompt: "Bạn mới quen một người bạn Nhật ở câu lạc bộ giao lưu ngôn ngữ và họ hỏi bạn đến từ vùng nào của Việt Nam. Bạn trả lời:",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Hanoi shusshin desu", ja: "ハノイ出身です", vi: "Tôi quê ở Hà Nội" },
          { id: "b", romaji: "Ongaku o kiku no ga suki desu", ja: "音楽を聴くのが好きです", vi: "Tôi thích nghe nhạc" },
          { id: "c", romaji: "Shumi wa ryokou desu", ja: "趣味は旅行です", vi: "Sở thích của tôi là du lịch" }
        ],
        correctId: "a",
        explanation: "Khi được hỏi quê quán cụ thể ở Việt Nam, 'Hanoi shusshin desu' (hoặc thay tên tỉnh của bạn) là chuẩn xác nhất."
      },
      {
        id: "p3l1-ex7",
        type: "listening",
        prompt: "Nghe kỹ cụm từ chỉ mức độ yêu thích trong câu sau:",
        audioText: "日本の料理が大好きです",
        displayRef: { romaji: "Nihon no ryouri ga daisuki desu", ja: "日本の料理が大好きです" },
        options: [
          { id: "a", label: "Tôi thích nghe nhạc Nhật" },
          { id: "b", label: "Sở thích của tôi là nấu ăn" },
          { id: "c", label: "Tôi rất mê ẩm thực Nhật" },
          { id: "d", label: "Tôi muốn đi du lịch Nhật Bản" }
        ],
        correctId: "c",
        explanation: "'Nihon no ryouri' = ẩm thực/món ăn Nhật, 'daisuki desu' = rất mê / cực kỳ thích."
      },
      {
        id: "p3l1-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Sở thích của tôi là du lịch\"",
        hintVi: "Sở thích (shumi wa) → du lịch (ryokou) → desu",
        audioText: "趣味は旅行です",
        tokens: [
          { id: "t1", romaji: "Shumi wa", ja: "趣味は" },
          { id: "t2", romaji: "ryokou", ja: "旅行" },
          { id: "t3", romaji: "desu", ja: "です" },
          { id: "t4", romaji: "nani o", ja: "何を" },
          { id: "t5", romaji: "shimasu ka", ja: "しますか" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Shumi wa + ryokou + desu (趣味は旅行です) — ngắn gọn mà cực kỳ tự nhiên."
      },
      {
        id: "p3l1-ex9",
        type: "situation",
        prompt: "Sau khi chia sẻ xong sở thích của mình, bạn muốn hỏi ngược lại người bạn Nhật xem ngày nghỉ cuối tuần họ hay làm gì:",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Nihon no ryouri ga daisuki desu", ja: "日本の料理が大好きです", vi: "Tôi rất mê ẩm thực Nhật" },
          { id: "b", romaji: "Ongaku o kiku no ga suki desu", ja: "音楽を聴くのが好きです", vi: "Tôi thích nghe nhạc" },
          { id: "c", romaji: "Shuumatsu wa nani o shimasu ka", ja: "週末は何をしますか", vi: "Cuối tuần bạn thường làm gì?" }
        ],
        correctId: "c",
        explanation: "Hỏi lại 'Shuumatsu wa nani o shimasu ka' giúp cuộc hội thoại trôi chảy và thể hiện bạn cũng quan tâm đến đối phương."
      }
    ]
  },
  {
    id: "p3-l2",
    part: 3,
    order: 2,
    title: "Kể chuyện cuối tuần",
    shortLabel: "Cuối tuần",
    icon: "chat",
    xp: 25,
    introHeading: "5 câu kể lại trải nghiệm ngày nghỉ tự nhiên",
    intro: [
      {
        id: "p3l2-1",
        romaji: "Shuumatsu wa tomodachi to aimashita",
        romajiChunked: "Shuu-ma-tsu wa · to-mo-da-chi to · a-i-ma-shi-ta",
        ja: "週末は友達と会いました",
        kana: "しゅうまつはともだちとあいました",
        vi: "Cuối tuần tôi đã gặp bạn bè",
        nuance: "Trợ từ 'to' đi cùng 'aimashita' diễn tả việc gặp gỡ ai đó; đuôi quá khứ '-mashita' dùng kể chuyện đã qua."
      },
      {
        id: "p3l2-2",
        romaji: "Totemo tanoshikatta desu",
        romajiChunked: "To-te-mo · ta-no-shi-kat-ta · de-su",
        ja: "とても楽しかったです",
        kana: "とてもたのしかったです",
        vi: "Đã rất là vui!",
        nuance: "Tính từ 'tanoshii' đổi sang quá khứ 'tanoshikatta desu' — câu chốt cảm xúc không thể thiếu khi kể lại chuyến đi chơi."
      },
      {
        id: "p3l2-3",
        romaji: "Ie de yukkuri yasumimashita",
        romajiChunked: "I-e de · yuk-ku-ri · ya-su-mi-ma-shi-ta",
        ja: "家でゆっくり休みました",
        kana: "いえでゆっくりやすみました",
        vi: "Tôi đã nghỉ ngơi thư thả ở nhà",
        nuance: "Người Nhật rất hay dùng từ 'yukkuri' (thong thả, êm đềm) khi nói về ngày nghỉ ở nhà nạp lại năng lượng."
      },
      {
        id: "p3l2-4",
        romaji: "Oishii kafe ni ikimashita",
        romajiChunked: "O-i-shi-i · ka-fe ni · i-ki-ma-shi-ta",
        ja: "美味しいカフェに行きました",
        kana: "おいしいカフェにいきました",
        vi: "Tôi đã ghé một quán cà phê ngon",
        nuance: "Đi dạo khám phá quán cà phê ('kafe meguri') rất được ưa chuộng ở Nhật, kể câu này rất dễ rủ bạn đi cùng lần tới."
      },
      {
        id: "p3l2-5",
        romaji: "Eiga o mini ikimashita",
        romajiChunked: "Ei-ga o · mi-ni · i-ki-ma-shi-ta",
        ja: "映画を見に行きました",
        kana: "えいがをみにいきました",
        vi: "Tôi đã đi xem phim",
        nuance: "Cụm 'mini ikimashita' ghép từ 'mi' (xem) + 'ni ikimashita' (đi để...) diễn tả mục đích chuyến đi gọn gàng, tự nhiên."
      }
    ],
    exercises: [
      {
        id: "p3l2-ex1",
        type: "listening",
        prompt: "Nghe đồng nghiệp kể chuyện sáng thứ Hai và chọn nghĩa đúng:",
        audioText: "週末は友達と会いました",
        displayRef: { romaji: "Shuumatsu wa tomodachi to aimashita", ja: "週末は友達と会いました" },
        options: [
          { id: "a", label: "Cuối tuần tôi đã gặp bạn bè" },
          { id: "b", label: "Tôi đã nghỉ ngơi thư thả ở nhà" },
          { id: "c", label: "Tôi đã đi xem phim một mình" },
          { id: "d", label: "Cuối tuần bạn đã đi đâu?" }
        ],
        correctId: "a",
        explanation: "'Shuumatsu' = cuối tuần, 'tomodachi to aimashita' = đã gặp bạn bè."
      },
      {
        id: "p3l2-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Đã rất là vui!\"",
        hintVi: "Rất (totemo) → đã vui (tanoshikatta) → desu",
        audioText: "とても楽しかったです",
        tokens: [
          { id: "t1", romaji: "Totemo", ja: "とても" },
          { id: "t2", romaji: "tanoshikatta", ja: "楽しかった" },
          { id: "t3", romaji: "desu", ja: "です" },
          { id: "t4", romaji: "yukkuri", ja: "ゆっくり" },
          { id: "t5", romaji: "eiga", ja: "映画" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Totemo + tanoshikatta + desu (とても楽しかったです) — nhớ chia đuôi quá khứ '-katta' nhé!"
      },
      {
        id: "p3l2-ex3",
        type: "situation",
        prompt: "Cả tuần trước tăng ca mệt nhoài nên Chủ nhật vừa rồi bạn chẳng đi đâu, chỉ nằm nhà đọc sách ngủ nướng. Sáng thứ Hai bạn kể với đồng nghiệp:",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Eiga o mini ikimashita", ja: "映画を見に行きました", vi: "Tôi đã đi xem phim" },
          { id: "b", romaji: "Oishii kafe ni ikimashita", ja: "美味しいカフェに行きました", vi: "Tôi đã ghé một quán cà phê ngon" },
          { id: "c", romaji: "Ie de yukkuri yasumimashita", ja: "家でゆっくり休みました", vi: "Tôi đã nghỉ ngơi thư thả ở nhà" }
        ],
        correctId: "c",
        explanation: "'Ie de yukkuri yasumimashita' diễn tả trọn vẹn một ngày nghỉ xả hơi thư thả tại nhà."
      },
      {
        id: "p3l2-ex4",
        type: "listening",
        prompt: "Nghe câu kể trải nghiệm ngày nghỉ và chọn nghĩa đúng:",
        audioText: "美味しいカフェに行きました",
        displayRef: { romaji: "Oishii kafe ni ikimashita", ja: "美味しいカフェに行きました" },
        options: [
          { id: "a", label: "Tôi đã tự pha cà phê ở nhà" },
          { id: "b", label: "Tôi đã ghé một quán cà phê ngon" },
          { id: "c", label: "Quán cà phê đó ở gần nhà ga" },
          { id: "d", label: "Tôi đã đi xem phim cùng bạn" }
        ],
        correctId: "b",
        explanation: "'Oishii kafe' = quán cà phê có đồ uống/bánh ngon, 'ni ikimashita' = đã đi đến."
      },
      {
        id: "p3l2-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Tôi đã đi xem phim\"",
        hintVi: "Phim (eiga o) → để xem (mini) → đã đi (ikimashita)",
        audioText: "映画を見に行きました",
        tokens: [
          { id: "t1", romaji: "Eiga o", ja: "映画を" },
          { id: "t2", romaji: "mini", ja: "見に" },
          { id: "t3", romaji: "ikimashita", ja: "行きました" },
          { id: "t4", romaji: "ie de", ja: "家で" },
          { id: "t5", romaji: "yasumimashita", ja: "休みました" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Eiga o + mini + ikimashita (映画を見に行きました) — cấu trúc đi làm gì cực thông dụng!"
      },
      {
        id: "p3l2-ex6",
        type: "situation",
        prompt: "Bạn vừa đi lễ hội pháo hoa mùa hè ở sông Sumida về. Khi bạn Nhật hỏi \"Lễ hội hôm qua thế nào?\", bạn reo lên:",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Totemo tanoshikatta desu", ja: "とても楽しかったです", vi: "Đã rất là vui!" },
          { id: "b", romaji: "Ie de yukkuri yasumimashita", ja: "家でゆっくり休みました", vi: "Tôi đã nghỉ ngơi thư thả ở nhà" },
          { id: "c", romaji: "Eiga o mini ikimashita", ja: "映画を見に行きました", vi: "Tôi đã đi xem phim" }
        ],
        correctId: "a",
        explanation: "Khi được hỏi cảm nhận về sự kiện vừa trải qua, 'Totemo tanoshikatta desu!' truyền tải trọn vẹn sự hào hứng."
      },
      {
        id: "p3l2-ex7",
        type: "listening",
        prompt: "Nghe câu sau và chọn hoạt động người nói đã làm:",
        audioText: "家でゆっくり休みました",
        displayRef: { romaji: "Ie de yukkuri yasumimashita", ja: "家でゆっくり休みました" },
        options: [
          { id: "a", label: "Đã đi mua sắm ở trung tâm" },
          { id: "b", label: "Đã gặp gỡ bạn cũ ở quán nước" },
          { id: "c", label: "Đã đi xem bộ phim mới ra rạp" },
          { id: "d", label: "Đã nghỉ ngơi thư thả ở nhà" }
        ],
        correctId: "d",
        explanation: "'Ie de' = ở nhà, 'yukkuri yasumimashita' = đã nghỉ ngơi thong thả."
      },
      {
        id: "p3l2-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Cuối tuần tôi đã gặp bạn bè\"",
        hintVi: "Cuối tuần (shuumatsu wa) → cùng bạn bè (tomodachi to) → đã gặp (aimashita)",
        audioText: "週末は友達と会いました",
        tokens: [
          { id: "t1", romaji: "Shuumatsu wa", ja: "週末は" },
          { id: "t2", romaji: "tomodachi to", ja: "友達と" },
          { id: "t3", romaji: "aimashita", ja: "会いました" },
          { id: "t4", romaji: "kafe ni", ja: "カフェに" },
          { id: "t5", romaji: "totemo", ja: "とても" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Shuumatsu wa + tomodachi to + aimashita (週末は友達と会いました)."
      },
      {
        id: "p3l2-ex9",
        type: "situation",
        prompt: "Đồng nghiệp thấy trên điện thoại bạn có ảnh chiếc bánh matcha tuyệt đẹp nên hỏi cuối tuần bạn đi đâu. Bạn khoe nhẹ:",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Ie de yukkuri yasumimashita", ja: "家でゆっくり休みました", vi: "Tôi đã nghỉ ngơi thư thả ở nhà" },
          { id: "b", romaji: "Oishii kafe ni ikimashita", ja: "美味しいカフェに行きました", vi: "Tôi đã ghé một quán cà phê ngon" },
          { id: "c", romaji: "Eiga o mini ikimashita", ja: "映画を見に行きました", vi: "Tôi đã đi xem phim" }
        ],
        correctId: "b",
        explanation: "'Oishii kafe ni ikimashita' khớp hoàn hảo với bức ảnh bánh ngọt quán cà phê!"
      }
    ]
  },
  {
    id: "p3-l3",
    part: 3,
    order: 3,
    title: "Rủ bạn đi chơi & Hẹn giờ",
    shortLabel: "Hẹn đi chơi",
    icon: "clock",
    xp: 25,
    introHeading: "5 câu rủ rê & chốt lịch hẹn tinh tế kiểu Nhật",
    intro: [
      {
        id: "p3l3-1",
        romaji: "Kondo issho ni gohan ni ikimasen ka",
        romajiChunked: "Kon-do · is-sho ni · go-han ni · i-ki-ma-sen ka",
        ja: "今度一緒にご飯に行きませんか",
        kana: "こんどいっしょにごはんにいきませんか",
        vi: "Hôm nào cùng đi ăn nhé?",
        nuance: "Đuôi '-masen ka' là cách rủ lịch sự chuẩn Nhật, mở lời nhẹ nhàng để người nghe thoải mái nhận lời mà không bị áp lực."
      },
      {
        id: "p3l3-2",
        romaji: "Nanji ga ii desu ka",
        romajiChunked: "Nan-ji ga · i-i · de-su ka",
        ja: "何時がいいですか",
        kana: "なんじがいいですか",
        vi: "Mấy giờ thì tiện cho bạn?",
        nuance: "Hỏi ý kiến đối phương trước khi ấn định giờ giấc thể hiện sự chu đáo rất được người Nhật trân trọng."
      },
      {
        id: "p3l3-3",
        romaji: "Eki no mae de aimashou",
        romajiChunked: "E-ki no · ma-e de · a-i-ma-shou",
        ja: "駅の前で会いましょう",
        kana: "えきのまえであいましょう",
        vi: "Hẹn gặp trước nhà ga nhé",
        nuance: "Mọi điểm hẹn ở Nhật đều xoay quanh nhà ga ('eki'); đuôi '-mashou' dùng để chốt kèo vui vẻ khi hai bên đã đồng thuận."
      },
      {
        id: "p3l3-4",
        romaji: "Doyoubi wa aite imasu ka",
        romajiChunked: "Do-you-bi wa · a-i-te · i-ma-su ka",
        ja: "土曜日は空いていますか",
        kana: "どようびはあいていますか",
        vi: "Thứ Bảy bạn có rảnh không?",
        nuance: "'Aite imasu' nghĩa là lịch còn trống — dò hỏi lịch trống trước giúp người nghe dễ xoay xở nếu lỡ bận."
      },
      {
        id: "p3l3-5",
        romaji: "Tanoshimi ni shite imasu",
        romajiChunked: "Ta-no-shi-mi ni · shi-te · i-ma-su",
        ja: "楽しみにしています",
        kana: "たのしみにしています",
        vi: "Tôi háo hức mong tới hôm đó lắm!",
        nuance: "Câu kết tin nhắn ấm áp sau khi chốt xong giờ và điểm hẹn, làm đối phương thấy buổi gặp rất đáng mong chờ."
      }
    ],
    exercises: [
      {
        id: "p3l3-ex1",
        type: "listening",
        prompt: "Nghe lời rủ của người bạn Nhật và chọn nghĩa đúng:",
        audioText: "今度一緒にご飯に行きませんか",
        displayRef: { romaji: "Kondo issho ni gohan ni ikimasen ka", ja: "今度一緒にご飯に行きませんか" },
        options: [
          { id: "a", label: "Hôm qua bạn đã ăn tối ở đâu?" },
          { id: "b", label: "Hôm nào cùng đi ăn nhé?" },
          { id: "c", label: "Hẹn gặp trước nhà ga nhé" },
          { id: "d", label: "Thứ Bảy bạn có rảnh không?" }
        ],
        correctId: "b",
        explanation: "'Kondo' = lần tới/hôm nào, 'issho ni gohan ni ikimasen ka' = cùng đi ăn nhé?"
      },
      {
        id: "p3l3-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Thứ Bảy bạn có rảnh không?\"",
        hintVi: "Thứ Bảy (doyoubi wa) → còn trống lịch (aite) → imasu ka",
        audioText: "土曜日は空いていますか",
        tokens: [
          { id: "t1", romaji: "Doyoubi wa", ja: "土曜日は" },
          { id: "t2", romaji: "aite", ja: "空いて" },
          { id: "t3", romaji: "imasu ka", ja: "いますか" },
          { id: "t4", romaji: "aimashou", ja: "会いましょう" },
          { id: "t5", romaji: "eki", ja: "駅" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Doyoubi wa + aite + imasu ka (土曜日は空いていますか)!"
      },
      {
        id: "p3l3-ex3",
        type: "situation",
        prompt: "Bạn và Yui đã chốt đi ăn yakiniku vào tối thứ Bảy tuần này, nhưng chưa bàn khung giờ. Bạn nhắn hỏi Yui thế nào cho tinh tế?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Nanji ga ii desu ka", ja: "何時がいいですか", vi: "Mấy giờ thì tiện cho bạn?" },
          { id: "b", romaji: "Doyoubi wa aite imasu ka", ja: "土曜日は空いていますか", vi: "Thứ Bảy bạn có rảnh không?" },
          { id: "c", romaji: "Tanoshimi ni shite imasu", ja: "楽しみにしています", vi: "Tôi háo hức mong tới hôm đó lắm!" }
        ],
        correctId: "a",
        explanation: "'Nanji ga ii desu ka' hỏi xem mấy giờ thì thuận tiện cho Yui nhất."
      },
      {
        id: "p3l3-ex4",
        type: "listening",
        prompt: "Nghe câu chốt địa điểm gặp mặt và chọn nghĩa đúng:",
        audioText: "駅の前で会いましょう",
        displayRef: { romaji: "Eki no mae de aimashou", ja: "駅の前で会いましょう" },
        options: [
          { id: "a", label: "Nhà ga ở phía trước mặt" },
          { id: "b", label: "Mấy giờ gặp ở nhà ga thì tiện?" },
          { id: "c", label: "Hẹn gặp trước nhà ga nhé" },
          { id: "d", label: "Tôi đang đợi ở trong quán ăn" }
        ],
        correctId: "c",
        explanation: "'Eki no mae de' = ở trước nhà ga, 'aimashou' = hãy gặp nhau nhé!"
      },
      {
        id: "p3l3-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Tôi háo hức mong tới hôm đó lắm!\"",
        hintVi: "Sự mong chờ (tanoshimi ni) → đang làm/giữ (shite) → imasu",
        audioText: "楽しみにしています",
        tokens: [
          { id: "t1", romaji: "Tanoshimi ni", ja: "楽しみに" },
          { id: "t2", romaji: "shite", ja: "して" },
          { id: "t3", romaji: "imasu", ja: "います" },
          { id: "t4", romaji: "nanji ga", ja: "何時が" },
          { id: "t5", romaji: "ikimasen ka", ja: "行きませんか" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Tanoshimi ni + shite + imasu (楽しみにしています) — câu kết hoàn hảo sau khi chốt lịch!"
      },
      {
        id: "p3l3-ex6",
        type: "situation",
        prompt: "Trò chuyện với Ken rất hợp gu ẩm thực, trước khi tạm biệt bạn muốn ngỏ lời hôm nào đó hai người đi ăn cùng nhau:",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Eki no mae de aimashou", ja: "駅の前で会いましょう", vi: "Hẹn gặp trước nhà ga nhé" },
          { id: "b", romaji: "Kondo issho ni gohan ni ikimasen ka", ja: "今度一緒にご飯に行きませんか", vi: "Hôm nào cùng đi ăn nhé?" },
          { id: "c", romaji: "Nanji ga ii desu ka", ja: "何時がいいですか", vi: "Mấy giờ thì tiện cho bạn?" }
        ],
        correctId: "b",
        explanation: "'Kondo issho ni gohan ni ikimasen ka' là lời mở đầu rủ đi ăn lịch thiệp và tự nhiên nhất."
      },
      {
        id: "p3l3-ex7",
        type: "listening",
        prompt: "Nghe tin nhắn cuối cuộc trò chuyện và chọn nghĩa đúng:",
        audioText: "楽しみにしています",
        displayRef: { romaji: "Tanoshimi ni shite imasu", ja: "楽しみにしています" },
        options: [
          { id: "a", label: "Hôm qua đi chơi rất vui!" },
          { id: "b", label: "Thứ Bảy tuần này tôi bận mất rồi" },
          { id: "c", label: "Mấy giờ gặp nhau thì được?" },
          { id: "d", label: "Tôi háo hức mong tới hôm đó lắm!" }
        ],
        correctId: "d",
        explanation: "Đừng nhầm với 'tanoshikatta' (đã vui) nhé — 'Tanoshimi ni shite imasu' là mong chờ điều sắp tới!"
      },
      {
        id: "p3l3-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Hẹn gặp trước nhà ga nhé\"",
        hintVi: "Nhà ga (eki no) → phía trước (mae de) → gặp nhau nhé (aimashou)",
        audioText: "駅の前で会いましょう",
        tokens: [
          { id: "t1", romaji: "Eki no", ja: "駅の" },
          { id: "t2", romaji: "mae de", ja: "前で" },
          { id: "t3", romaji: "aimashou", ja: "会いましょう" },
          { id: "t4", romaji: "doyoubi", ja: "土曜日" },
          { id: "t5", romaji: "ii desu ka", ja: "いいですか" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Eki no + mae de + aimashou (駅の前で会いましょう)."
      },
      {
        id: "p3l3-ex9",
        type: "situation",
        prompt: "Mọi thứ đã chốt xong: 18h30 thứ Bảy tại cửa ga Shibuya! Bạn gửi câu cuối trên LINE để thể hiện sự hào hứng của mình:",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Doyoubi wa aite imasu ka", ja: "土曜日は空いていますか", vi: "Thứ Bảy bạn có rảnh không?" },
          { id: "b", romaji: "Nanji ga ii desu ka", ja: "何時がいいですか", vi: "Mấy giờ thì tiện cho bạn?" },
          { id: "c", romaji: "Tanoshimi ni shite imasu", ja: "楽しみにしています", vi: "Tôi háo hức mong tới hôm đó lắm!" }
        ],
        correctId: "c",
        explanation: "Gửi 'Tanoshimi ni shite imasu' sau khi chốt hẹn làm người bạn Nhật ấm lòng và nhớ lịch ngay!"
      }
    ]
  }
];
