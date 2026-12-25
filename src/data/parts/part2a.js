export const PART2_LESSONS_A = [
  {
    id: "p2-l1",
    part: 2,
    order: 1,
    title: "Vào quán & Gọi món",
    shortLabel: "Gọi món",
    icon: "ramen",
    xp: 20,
    introHeading: "5 câu tự tin bước vào mọi quán ăn Nhật",
    intro: [
      {
        id: "p2l1-1",
        romaji: "Yoyaku shite imasen",
        romajiChunked: "Yo-ya-ku · shi-te · i-ma-sen",
        ja: "予約していません",
        kana: "よやくしていません",
        vi: "Tôi chưa đặt bàn trước",
        nuance: "Khi bước vào quán Nhật, nhân viên thường hỏi 'Yoyaku wa?' (Anh/chị có đặt trước không?). Đáp câu này kèm giơ ngón tay báo số người là được xếp bàn rất nhanh."
      },
      {
        id: "p2l1-2",
        romaji: "Menyuu o kudasai",
        romajiChunked: "Me-nyuu · o · ku-da-sai",
        ja: "メニューをください",
        kana: "メニューをください",
        vi: "Cho tôi xem thực đơn",
        nuance: "Dùng khi bàn chưa có sẵn thực đơn hoặc muốn xin thêm menu để xem lại trước khi gọi thêm món phụ."
      },
      {
        id: "p2l1-3",
        romaji: "Kore o kudasai",
        romajiChunked: "Ko-re · o · ku-da-sai",
        ja: "これをください",
        kana: "これをください",
        vi: "Cho tôi món này ạ",
        nuance: "Câu gọi món 'bất bại' ở Nhật: chỉ tay nhẹ vào ảnh món ăn trên thực đơn rồi nói câu này là nhân viên chốt đơn chuẩn 100%."
      },
      {
        id: "p2l1-4",
        romaji: "Osusume wa nan desu ka",
        romajiChunked: "O-su-su-me · wa · nan · de-su · ka",
        ja: "おすすめは何ですか",
        kana: "おすすめはなんですか",
        vi: "Món gợi ý của quán là gì?",
        nuance: "Các quán Nhật rất tự hào về món tủ ('osusume') theo mùa; hỏi câu này vừa tạo thiện cảm với đầu bếp vừa dễ thưởng thức được món ngon nhất."
      },
      {
        id: "p2l1-5",
        romaji: "Omizu o onegaishimasu",
        romajiChunked: "O-mi-zu · o · o-ne-gai-shi-ma-su",
        ja: "お水をお願いします",
        kana: "おみずをおねがいします",
        vi: "Cho tôi xin nước lọc ạ",
        nuance: "Nước lọc và trà ở hầu hết quán ăn Nhật đều phục vụ hoàn toàn miễn phí, bạn cứ thoải mái gọi thêm khi hết nước."
      }
    ],
    exercises: [
      {
        id: "p2l1-ex1",
        type: "listening",
        prompt: "Nghe câu trả lời ở cửa quán ăn và chọn nghĩa đúng:",
        audioText: "予約していません",
        displayRef: { romaji: "Yoyaku shite imasen", ja: "予約していません" },
        options: [
          { id: "a", label: "Cho tôi xem thực đơn" },
          { id: "b", label: "Tôi chưa đặt bàn trước" },
          { id: "c", label: "Món gợi ý của quán là gì?" },
          { id: "d", label: "Cho tôi xin nước lọc ạ" }
        ],
        correctId: "b",
        explanation: "'Yoyaku' là đặt chỗ trước, đuôi 'shite imasen' là chưa làm — tức 'Tôi chưa đặt bàn trước'."
      },
      {
        id: "p2l1-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Cho tôi xem thực đơn\"",
        hintVi: "Thực đơn (Menyuu) + trợ từ chỉ đối tượng (o) + làm ơn đưa cho tôi (kudasai)",
        audioText: "メニューをください",
        tokens: [
          { id: "t1", romaji: "Menyuu", ja: "メニュー" },
          { id: "t2", romaji: "o", ja: "を" },
          { id: "t3", romaji: "kudasai", ja: "ください" },
          { id: "t4", romaji: "imasen", ja: "いません" },
          { id: "t5", romaji: "nan", ja: "何" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Mẫu câu xin thứ gì đó cực dễ nhớ: Menyuu + o + kudasai (メニューをください)."
      },
      {
        id: "p2l1-ex3",
        type: "situation",
        prompt: "Bạn nhìn thấy ảnh bát mì Tonkotsu hấp dẫn trên thực đơn nhưng tên chữ Hán khó đọc quá. Bạn chỉ vào ảnh và nói gì với nhân viên?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Kore o kudasai", ja: "これをください", vi: "Cho tôi món này ạ" },
          { id: "b", romaji: "Yoyaku shite imasen", ja: "予約していません", vi: "Tôi chưa đặt bàn trước" },
          { id: "c", romaji: "Osusume wa nan desu ka", ja: "おすすめは何ですか", vi: "Món gợi ý của quán là gì?" }
        ],
        correctId: "a",
        explanation: "Chỉ vào hình món ăn rồi nói 'Kore o kudasai' (Cho tôi món này ạ) vừa lịch sự vừa không sợ đọc nhầm tên món!"
      },
      {
        id: "p2l1-ex4",
        type: "listening",
        prompt: "Nghe câu hỏi dành cho nhân viên quán và chọn nghĩa đúng:",
        audioText: "おすすめは何ですか",
        displayRef: { romaji: "Osusume wa nan desu ka", ja: "おすすめは何ですか" },
        options: [
          { id: "a", label: "Cho tôi món này ạ" },
          { id: "b", label: "Cho tôi xin nước lọc ạ" },
          { id: "c", label: "Tôi chưa đặt bàn trước" },
          { id: "d", label: "Món gợi ý của quán là gì?" }
        ],
        correctId: "d",
        explanation: "'Osusume' là món đặc sắc/gợi ý của quán, 'nan desu ka' là 'là gì?'."
      },
      {
        id: "p2l1-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Cho tôi xin nước lọc ạ\"",
        hintVi: "Nước lọc lịch sự (Omizu) + trợ từ (o) + làm ơn (onegaishimasu)",
        audioText: "お水をお願いします",
        tokens: [
          { id: "t1", romaji: "Omizu", ja: "お水" },
          { id: "t2", romaji: "o", ja: "を" },
          { id: "t3", romaji: "onegaishimasu", ja: "お願いします" },
          { id: "t4", romaji: "wa", ja: "は" },
          { id: "t5", romaji: "desu ka", ja: "ですか" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Omizu + o + onegaishimasu (お水をお願いします) là câu gọi nước lọc lịch sự chuẩn người bản xứ."
      },
      {
        id: "p2l1-ex6",
        type: "situation",
        prompt: "Tối thứ Sáu bạn ghé một quán nướng ở Kyoto. Vừa mở cửa gỗ bước vào, nhân viên mỉm cười hỏi có đặt bàn không trong khi bạn đi ngẫu hứng. Bạn đáp sao?",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "Omizu o onegaishimasu", ja: "お水をお願いします", vi: "Cho tôi xin nước lọc ạ" },
          { id: "b", romaji: "Menyuu o kudasai", ja: "メニューをください", vi: "Cho tôi xem thực đơn" },
          { id: "c", romaji: "Yoyaku shite imasen", ja: "予約していません", vi: "Tôi chưa đặt bàn trước" }
        ],
        correctId: "c",
        explanation: "Nói rõ 'Yoyaku shite imasen' để nhân viên kiểm tra ngay bàn trống cho khách vãng lai nhé!"
      },
      {
        id: "p2l1-ex7",
        type: "listening",
        prompt: "Nghe kỹ câu gọi món ngắn gọn này và chọn nghĩa đúng:",
        audioText: "これをください",
        displayRef: { romaji: "Kore o kudasai", ja: "これをください" },
        options: [
          { id: "a", label: "Cho tôi món này ạ" },
          { id: "b", label: "Cho tôi xem thực đơn" },
          { id: "c", label: "Tôi chưa đặt bàn trước" },
          { id: "d", label: "Món gợi ý của quán là gì?" }
        ],
        correctId: "a",
        explanation: "'Kore' là cái này / món này; 'Kore o kudasai' nghĩa là 'Cho tôi món này ạ'."
      },
      {
        id: "p2l1-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Món gợi ý của quán là gì?\"",
        hintVi: "Món gợi ý (Osusume) + trợ từ chủ đề (wa) + cái gì (nan) + đuôi câu hỏi (desu ka)",
        audioText: "おすすめは何ですか",
        tokens: [
          { id: "t1", romaji: "Osusume", ja: "おすすめ" },
          { id: "t2", romaji: "wa", ja: "は" },
          { id: "t3", romaji: "nan", ja: "何" },
          { id: "t4", romaji: "desu ka", ja: "ですか" },
          { id: "t5", romaji: "kore", ja: "これ" },
          { id: "t6", romaji: "kudasai", ja: "ください" }
        ],
        correctOrder: ["t1", "t2", "t3", "t4"],
        explanation: "Cấu trúc chuẩn: Osusume wa nan desu ka (おすすめは何ですか)."
      },
      {
        id: "p2l1-ex9",
        type: "situation",
        prompt: "Bạn vừa ngồi xuống quầy quán cà phê cổ ở Ginza nhưng trên bàn chưa thấy quyển thực đơn đâu cả. Bạn gọi nhân viên và nói câu nào?",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Yoyaku shite imasen", ja: "予約していません", vi: "Tôi chưa đặt bàn trước" },
          { id: "b", romaji: "Menyuu o kudasai", ja: "メニューをください", vi: "Cho tôi xem thực đơn" },
          { id: "c", romaji: "Kore o kudasai", ja: "これをください", vi: "Cho tôi món này ạ" }
        ],
        correctId: "b",
        explanation: "'Menyuu o kudasai' giúp bạn xin thực đơn nhanh gọn và lịch sự!"
      }
    ]
  },
  {
    id: "p2-l2",
    part: 2,
    order: 2,
    title: "Yêu cầu đặc biệt khi gọi đồ",
    shortLabel: "Ít cay / Mang về",
    icon: "noSpicy",
    xp: 20,
    introHeading: "5 câu dặn bếp chuẩn ý: ít cay, bỏ hành, mang về",
    intro: [
      {
        id: "p2l2-1",
        romaji: "Karai no wa nigate desu",
        romajiChunked: "Ka-rai · no · wa · ni-ga-te · de-su",
        ja: "辛いのは苦手です",
        kana: "からいのはにがてです",
        vi: "Tôi không giỏi ăn cay lắm",
        nuance: "Người Nhật chuộng từ 'nigate' (không hợp/kém khoản nào đó) thay vì chê thẳng; nói câu này nhân viên sẽ tinh ý giảm độ cay cho bạn."
      },
      {
        id: "p2l2-2",
        romaji: "Negi nuki de onegaishimasu",
        romajiChunked: "Ne-gi · nu-ki · de · o-ne-gai-shi-ma-su",
        ja: "ネギ抜きでお願いします",
        kana: "ネギぬきでおねがいします",
        vi: "Làm ơn đừng bỏ hành",
        nuance: "Công thức vàng 'tên nguyên liệu + nuki de' giúp bạn dặn bỏ bất cứ thứ gì, ví dụ 'wasabi nuki' (bỏ mù tạt) hay 'koori nuki' (không đá)."
      },
      {
        id: "p2l2-3",
        romaji: "Mochikaeri de onegaishimasu",
        romajiChunked: "Mo-chi-ka-e-ri · de · o-ne-gai-shi-ma-su",
        ja: "持ち帰りでお願いします",
        kana: "もちかえりでおねがいします",
        vi: "Cho tôi gói mang về ạ",
        nuance: "Ở Nhật, đồ ăn mua mang về ('mochikaeri') chịu thuế 8% thay vì 10% như ăn tại chỗ, nên báo trước từ đầu sẽ tính đúng giá thuế."
      },
      {
        id: "p2l2-4",
        romaji: "Butaniku wa taberaremasen",
        romajiChunked: "Bu-ta-ni-ku · wa · ta-be-ra-re-ma-sen",
        ja: "豚肉は食べられません",
        kana: "ぶたにくはたべられません",
        vi: "Tôi không ăn được thịt heo",
        nuance: "Rất quan trọng khi bạn kiêng ăn hoặc dị ứng thực phẩm, vì nhiều loại nước dùng ramen Nhật ninh từ xương heo ('tonkotsu')."
      },
      {
        id: "p2l2-5",
        romaji: "Oomori ni dekimasu ka",
        romajiChunked: "Oo-mo-ri · ni · de-ki-ma-su · ka",
        ja: "大盛りにできますか",
        kana: "おおもりにできますか",
        vi: "Có làm suất lớn được không ạ?",
        nuance: "Tại các tiệm cơm bò hay mì udon, nâng lên suất lớn ('oomori') thường miễn phí hoặc chỉ cộng thêm khoảng 100 yên."
      }
    ],
    exercises: [
      {
        id: "p2l2-ex1",
        type: "listening",
        prompt: "Nghe lời dặn nhân viên và chọn nghĩa tiếng Việt đúng:",
        audioText: "辛いのは苦手です",
        displayRef: { romaji: "Karai no wa nigate desu", ja: "辛いのは苦手です" },
        options: [
          { id: "a", label: "Có làm suất lớn được không ạ?" },
          { id: "b", label: "Cho tôi gói mang về ạ" },
          { id: "c", label: "Tôi không giỏi ăn cay lắm" },
          { id: "d", label: "Làm ơn đừng bỏ hành" }
        ],
        correctId: "c",
        explanation: "'Karai' là vị cay, 'nigate desu' là không giỏi / không hợp — cách nói giảm cay cực tự nhiên của người Nhật."
      },
      {
        id: "p2l2-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Làm ơn đừng bỏ hành\"",
        hintVi: "Hành lá (Negi) + bỏ ra (nuki de) + làm ơn (onegaishimasu)",
        audioText: "ネギ抜きでお願いします",
        tokens: [
          { id: "t1", romaji: "Negi", ja: "ネギ" },
          { id: "t2", romaji: "nuki de", ja: "抜きで" },
          { id: "t3", romaji: "onegaishimasu", ja: "お願いします" },
          { id: "t4", romaji: "oomori", ja: "大盛り" },
          { id: "t5", romaji: "dekimasu ka", ja: "できますか" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Negi + nuki de + onegaishimasu (ネギ抜きでお願いします) — mẫu dặn bếp siêu gọn!"
      },
      {
        id: "p2l2-ex3",
        type: "situation",
        prompt: "Bạn mua bánh bạch tuộc Takoyaki ở phố Dotonbori (Osaka) và muốn đem hộp bánh về khách sạn thưởng thức thay vì đứng ăn tại quầy. Bạn nói câu nào?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Oomori ni dekimasu ka", ja: "大盛りにできますか", vi: "Có làm suất lớn được không ạ?" },
          { id: "b", romaji: "Mochikaeri de onegaishimasu", ja: "持ち帰りでお願いします", vi: "Cho tôi gói mang về ạ" },
          { id: "c", romaji: "Butaniku wa taberaremasen", ja: "豚肉は食べられません", vi: "Tôi không ăn được thịt heo" }
        ],
        correctId: "b",
        explanation: "'Mochikaeri de onegaishimasu' giúp nhân viên đóng hộp mang đi và áp mức thuế mang về 8% cho bạn."
      },
      {
        id: "p2l2-ex4",
        type: "listening",
        prompt: "Nghe câu báo chế độ ăn kiêng và chọn nghĩa đúng:",
        audioText: "豚肉は食べられません",
        displayRef: { romaji: "Butaniku wa taberaremasen", ja: "豚肉は食べられません" },
        options: [
          { id: "a", label: "Tôi không ăn được thịt heo" },
          { id: "b", label: "Tôi không giỏi ăn cay lắm" },
          { id: "c", label: "Làm ơn đừng bỏ hành" },
          { id: "d", label: "Có làm suất lớn được không ạ?" }
        ],
        correctId: "a",
        explanation: "'Butaniku' là thịt heo, 'taberaremasen' là không thể ăn được."
      },
      {
        id: "p2l2-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Có làm suất lớn được không ạ?\"",
        hintVi: "Suất lớn (Oomori) + trợ từ chuyển đổi (ni) + có làm được không (dekimasu ka)",
        audioText: "大盛りにできますか",
        tokens: [
          { id: "t1", romaji: "Oomori", ja: "大盛り" },
          { id: "t2", romaji: "ni", ja: "に" },
          { id: "t3", romaji: "dekimasu ka", ja: "できますか" },
          { id: "t4", romaji: "nigate", ja: "苦手" },
          { id: "t5", romaji: "nuki de", ja: "抜きで" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Oomori + ni + dekimasu ka (大盛りにできますか) — cực hữu ích khi đi bộ cả ngày đói bụng!"
      },
      {
        id: "p2l2-ex6",
        type: "situation",
        prompt: "Vào tiệm cơm cà ri Nhật, nhân viên hỏi bạn muốn chọn cấp độ cay từ 1 đến 10. Bạn hầu như không ăn được đồ cay nên muốn nhờ chọn mức dịu nhất, bạn nói gì?",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "Karai no wa nigate desu", ja: "辛いのは苦手です", vi: "Tôi không giỏi ăn cay lắm" },
          { id: "b", romaji: "Mochikaeri de onegaishimasu", ja: "持ち帰りでお願いします", vi: "Cho tôi gói mang về ạ" },
          { id: "c", romaji: "Oomori ni dekimasu ka", ja: "大盛りにできますか", vi: "Có làm suất lớn được không ạ?" }
        ],
        correctId: "a",
        explanation: "Nghe 'Karai no wa nigate desu', nhân viên sẽ gợi ý ngay mức 'Amakuchi' (vị dịu không cay) cho bạn!"
      },
      {
        id: "p2l2-ex7",
        type: "listening",
        prompt: "Nghe yêu cầu tại quầy đồ ăn nhanh và chọn nghĩa đúng:",
        audioText: "持ち帰りでお願いします",
        displayRef: { romaji: "Mochikaeri de onegaishimasu", ja: "持ち帰りでお願いします" },
        options: [
          { id: "a", label: "Làm ơn đừng bỏ hành" },
          { id: "b", label: "Tôi không ăn được thịt heo" },
          { id: "c", label: "Có làm suất lớn được không ạ?" },
          { id: "d", label: "Cho tôi gói mang về ạ" }
        ],
        correctId: "d",
        explanation: "'Mochikaeri' nghĩa là cầm/gói mang về nhà."
      },
      {
        id: "p2l2-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Tôi không ăn được thịt heo\"",
        hintVi: "Thịt heo (Butaniku) + trợ từ (wa) + không ăn được (taberaremasen)",
        audioText: "豚肉は食べられません",
        tokens: [
          { id: "t1", romaji: "Butaniku", ja: "豚肉" },
          { id: "t2", romaji: "wa", ja: "は" },
          { id: "t3", romaji: "taberaremasen", ja: "食べられません" },
          { id: "t4", romaji: "mochikaeri", ja: "持ち帰り" },
          { id: "t5", romaji: "dekimasu ka", ja: "できますか" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Butaniku + wa + taberaremasen (豚肉は食べられません) — rõ ràng và lịch sự."
      },
      {
        id: "p2l2-ex9",
        type: "situation",
        prompt: "Bạn gọi một tô mì Ramen ở Fukuoka nhưng không ăn được hành lá rắc phía trên. Lúc đưa vé ăn cho đầu bếp, bạn dặn thêm câu nào?",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Butaniku wa taberaremasen", ja: "豚肉は食べられません", vi: "Tôi không ăn được thịt heo" },
          { id: "b", romaji: "Karai no wa nigate desu", ja: "辛いのは苦手です", vi: "Tôi không giỏi ăn cay lắm" },
          { id: "c", romaji: "Negi nuki de onegaishimasu", ja: "ネギ抜きでお願いします", vi: "Làm ơn đừng bỏ hành" }
        ],
        correctId: "c",
        explanation: "Báo 'Negi nuki de onegaishimasu' ngay lúc đưa vé ăn, đầu bếp sẽ để bát mì không hành chuẩn ý bạn!"
      }
    ]
  },
  {
    id: "p2-l3",
    part: 2,
    order: 3,
    title: "Hỏi giá, Giảm giá & Thanh toán",
    shortLabel: "Hỏi giá & Trả tiền",
    icon: "receipt",
    xp: 25,
    introHeading: "5 câu hỏi giá, tách bill & tính tiền mượt mà",
    intro: [
      {
        id: "p2l3-1",
        romaji: "Kore wa ikura desu ka",
        romajiChunked: "Ko-re · wa · i-ku-ra · de-su · ka",
        ja: "これはいくらですか",
        kana: "これはいくらですか",
        vi: "Cái này bao nhiêu tiền ạ?",
        nuance: "Cực kỳ hữu dụng khi dạo chợ hải sản, tiệm đồ gốm thủ công hoặc gian hàng lễ hội chưa dán sẵn bảng giá kèm thuế."
      },
      {
        id: "p2l3-2",
        romaji: "Kaado wa tsukaemasu ka",
        romajiChunked: "Kaa-do · wa · tsu-ka-e-ma-su · ka",
        ja: "カードは使えますか",
        kana: "カードはつかえますか",
        vi: "Có dùng thẻ được không?",
        nuance: "Một số tiệm mì truyền thống hoặc quán nhỏ lâu đời ở Nhật chỉ nhận tiền mặt, nên hỏi câu này trước sẽ tránh bối rối ở quầy."
      },
      {
        id: "p2l3-3",
        romaji: "Okaikei onegaishimasu",
        romajiChunked: "O-kai-kei · o-ne-gai-shi-ma-su",
        ja: "お会計お願いします",
        kana: "おかいけいおねがいします",
        vi: "Cho tôi tính tiền ạ",
        nuance: "Dùng khi kết thúc bữa ăn; ở nhiều quán Nhật, bạn có thể cầm luôn tờ phiếu nhỏ đặt trên bàn ra quầy thu ngân gần cửa và nói câu này."
      },
      {
        id: "p2l3-4",
        romaji: "Betsubetsu de onegaishimasu",
        romajiChunked: "Be-tsu-be-tsu · de · o-ne-gai-shi-ma-su",
        ja: "別々でお願いします",
        kana: "べつべつでおねがいします",
        vi: "Cho chúng tôi trả riêng từng người",
        nuance: "Dùng khi đi ăn cùng bạn bè muốn tách hóa đơn riêng; tuy nhiên nếu quán quá đông giờ trưa, trả gộp rồi chia lại bên ngoài sẽ nhanh hơn."
      },
      {
        id: "p2l3-5",
        romaji: "Gochisousama deshita",
        romajiChunked: "Go-chi-sou-sa-ma · de-shi-ta",
        ja: "ごちそうさまでした",
        kana: "ごちそうさまでした",
        vi: "Cảm ơn vì bữa ăn ngon ạ",
        nuance: "Câu nói ấm áp nhất văn hóa ẩm thực Nhật: nói với đầu bếp và nhân viên khi bước ra khỏi quán sẽ luôn nhận lại lời cảm ơn rạng rỡ."
      }
    ],
    exercises: [
      {
        id: "p2l3-ex1",
        type: "listening",
        prompt: "Nghe câu hỏi tại quầy lưu niệm và chọn nghĩa đúng:",
        audioText: "これはいくらですか",
        displayRef: { romaji: "Kore wa ikura desu ka", ja: "これはいくらですか" },
        options: [
          { id: "a", label: "Cái này bao nhiêu tiền ạ?" },
          { id: "b", label: "Có dùng thẻ được không?" },
          { id: "c", label: "Cho tôi tính tiền ạ" },
          { id: "d", label: "Cho chúng tôi trả riêng từng người" }
        ],
        correctId: "a",
        explanation: "'Ikura' là bao nhiêu tiền — 'Kore wa ikura desu ka' là 'Cái này bao nhiêu tiền ạ?'."
      },
      {
        id: "p2l3-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Có dùng thẻ được không?\"",
        hintVi: "Thẻ tín dụng (Kaado) + trợ từ (wa) + có dùng được không (tsukaemasu ka)",
        audioText: "カードは使えますか",
        tokens: [
          { id: "t1", romaji: "Kaado", ja: "カード" },
          { id: "t2", romaji: "wa", ja: "は" },
          { id: "t3", romaji: "tsukaemasu ka", ja: "使えますか" },
          { id: "t4", romaji: "ikura", ja: "いくら" },
          { id: "t5", romaji: "deshita", ja: "でした" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation: "Kaado + wa + tsukaemasu ka (カードは使えますか) — hỏi thanh toán thẻ cực chuẩn!"
      },
      {
        id: "p2l3-ex3",
        type: "situation",
        prompt: "Bạn đã dùng xong bữa tối ngon lành ở quán Izakaya và muốn gọi nhân viên lại để thanh toán hóa đơn. Bạn nói câu nào?",
        mascotMood: "happy",
        options: [
          { id: "a", romaji: "Kore wa ikura desu ka", ja: "これはいくらですか", vi: "Cái này bao nhiêu tiền ạ?" },
          { id: "b", romaji: "Betsubetsu de onegaishimasu", ja: "別々でお願いします", vi: "Cho chúng tôi trả riêng từng người" },
          { id: "c", romaji: "Okaikei onegaishimasu", ja: "お会計お願いします", vi: "Cho tôi tính tiền ạ" }
        ],
        correctId: "c",
        explanation: "'Okaikei onegaishimasu' là câu gọi tính tiền lịch sự, phổ biến ở mọi nhà hàng Nhật Bản."
      },
      {
        id: "p2l3-ex4",
        type: "listening",
        prompt: "Nghe yêu cầu ở quầy thu ngân và chọn nghĩa đúng:",
        audioText: "別々でお願いします",
        displayRef: { romaji: "Betsubetsu de onegaishimasu", ja: "別々でお願いします" },
        options: [
          { id: "a", label: "Cảm ơn vì bữa ăn ngon ạ" },
          { id: "b", label: "Cho chúng tôi trả riêng từng người" },
          { id: "c", label: "Cho tôi tính tiền ạ" },
          { id: "d", label: "Cái này bao nhiêu tiền ạ?" }
        ],
        correctId: "b",
        explanation: "'Betsubetsu' nghĩa là tách riêng từng phần — dùng khi muốn chia hóa đơn trả riêng."
      },
      {
        id: "p2l3-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Cảm ơn vì bữa ăn ngon ạ\"",
        hintVi: "Ghép cụm cảm ơn sau bữa ăn ở thì quá khứ lịch sự",
        audioText: "ごちそうさまでした",
        tokens: [
          { id: "t1", romaji: "Gochisousama", ja: "ごちそうさま" },
          { id: "t2", romaji: "deshita", ja: "でした" },
          { id: "t3", romaji: "okaikei", ja: "お会計" },
          { id: "t4", romaji: "desu ka", ja: "ですか" }
        ],
        correctOrder: ["t1", "t2"],
        explanation: "Gochisousama + deshita (ごちそうさまでした) — lời cảm ơn tinh tế dành cho người nấu sau khi ăn xong."
      },
      {
        id: "p2l3-ex6",
        type: "situation",
        prompt: "Trước khi bước vào một tiệm mì Soba cổ ở Asakusa, trong ví bạn còn rất ít tiền mặt nên muốn hỏi nhân viên xem quán có nhận thẻ Visa không. Bạn hỏi sao?",
        mascotMood: "surprised",
        options: [
          { id: "a", romaji: "Okaikei onegaishimasu", ja: "お会計お願いします", vi: "Cho tôi tính tiền ạ" },
          { id: "b", romaji: "Kaado wa tsukaemasu ka", ja: "カードは使えますか", vi: "Có dùng thẻ được không?" },
          { id: "c", romaji: "Gochisousama deshita", ja: "ごちそうさまでした", vi: "Cảm ơn vì bữa ăn ngon ạ" }
        ],
        correctId: "b",
        explanation: "Hỏi trước 'Kaado wa tsukaemasu ka' giúp bạn yên tâm gọi món mà không lo thiếu tiền mặt!"
      },
      {
        id: "p2l3-ex7",
        type: "listening",
        prompt: "Nghe câu khách nói khi rời khỏi quán ăn và chọn nghĩa đúng:",
        audioText: "ごちそうさまでした",
        displayRef: { romaji: "Gochisousama deshita", ja: "ごちそうさまでした" },
        options: [
          { id: "a", label: "Có dùng thẻ được không?" },
          { id: "b", label: "Cho tôi tính tiền ạ" },
          { id: "c", label: "Cái này bao nhiêu tiền ạ?" },
          { id: "d", label: "Cảm ơn vì bữa ăn ngon ạ" }
        ],
        correctId: "d",
        explanation: "Ăn xong đứng dậy ra về, người Nhật luôn nói 'Gochisousama deshita' để bày tỏ lòng biết ơn."
      },
      {
        id: "p2l3-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Cái này bao nhiêu tiền ạ?\"",
        hintVi: "Cái này (Kore) + trợ từ (wa) + bao nhiêu tiền (ikura) + đuôi câu hỏi (desu ka)",
        audioText: "これはいくらですか",
        tokens: [
          { id: "t1", romaji: "Kore", ja: "これ" },
          { id: "t2", romaji: "wa", ja: "は" },
          { id: "t3", romaji: "ikura", ja: "いくら" },
          { id: "t4", romaji: "desu ka", ja: "ですか" },
          { id: "t5", romaji: "kaado", ja: "カード" },
          { id: "t6", romaji: "betsubetsu", ja: "別々" }
        ],
        correctOrder: ["t1", "t2", "t3", "t4"],
        explanation: "Kore + wa + ikura + desu ka (これはいくらですか) — câu hỏi giá kinh điển khi mua sắm."
      },
      {
        id: "p2l3-ex9",
        type: "situation",
        prompt: "Bạn đi ăn trưa cùng đồng nghiệp và cả hai đứng trước quầy thu ngân. Nhân viên hỏi tính gộp hay tính riêng, bạn muốn mỗi người tự trả phần mình thì đáp sao?",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Betsubetsu de onegaishimasu", ja: "別々でお願いします", vi: "Cho chúng tôi trả riêng từng người" },
          { id: "b", romaji: "Kore wa ikura desu ka", ja: "これはいくらですか", vi: "Cái này bao nhiêu tiền ạ?" },
          { id: "c", romaji: "Kaado wa tsukaemasu ka", ja: "カードは使えますか", vi: "Có dùng thẻ được không?" }
        ],
        correctId: "a",
        explanation: "'Betsubetsu de onegaishimasu' báo thu ngân tách bill riêng từng người rõ ràng, nhanh chóng!"
      }
    ]
  }
];
