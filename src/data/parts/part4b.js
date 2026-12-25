export const PART4_LESSONS_B = [
  {
    id: "p4-l4",
    part: 4,
    order: 4,
    title: "Xin lời khuyên & Khuyên nhủ",
    shortLabel: "Lời khuyên",
    icon: "bulb",
    xp: 25,
    introHeading: "5 câu tâm sự xin ý kiến & động viên bạn bè",
    intro: [
      {
        id: "p4l4-1",
        romaji: "Dou shitara ii to omou?",
        romajiChunked: "Dou · shi-ta-ra · ii to · o-mou?",
        ja: "どうしたらいいと思う？",
        kana: "どうしたらいいとおもう？",
        vi: "Cậu nghĩ mình nên làm sao đây?",
        nuance:
          "Khi đang rối bời cần bạn thân quân sư, thêm đuôi 'to omou?' giúp câu hỏi chân thành và thể hiện bạn rất coi trọng góc nhìn của đối phương."
      },
      {
        id: "p4l4-2",
        romaji: "Kore, docchi ga ii kana?",
        romajiChunked: "Ko-re, · doc-chi ga · ii · ka-na?",
        ja: "これ、どっちがいいかな？",
        kana: "これ、どっちがいいかな？",
        vi: "Cái này chọn bên nào ổn nhỉ?",
        nuance:
          "'Docchi' là dạng văn nói thân mật của 'dochira', chuyên dùng khi phân vân giữa đúng hai lựa chọn như hai màu áo hay hai món tráng miệng."
      },
      {
        id: "p4l4-3",
        romaji: "Hayaku neta hou ga ii yo",
        romajiChunked: "Ha-ya-ku · ne-ta · hou ga · ii yo",
        ja: "早く寝たほうがいいよ",
        kana: "はやくねたほうがいいよ",
        vi: "Cậu nên đi ngủ sớm đi",
        nuance:
          "Mẫu 'Động từ thể Ta + hou ga ii yo' là công thức khuyên nhủ đầy quan tâm khi thấy bạn bè có dấu hiệu mệt mỏi hoặc thức quá khuya."
      },
      {
        id: "p4l4-4",
        romaji: "Shinpai shinakute ii yo",
        romajiChunked: "Shin-pai · shi-na-ku-te · ii yo",
        ja: "心配しなくていいよ",
        kana: "しんぱいしなくていいよ",
        vi: "Không cần lo lắng đâu mà",
        nuance:
          "Câu động viên dịu dàng để xoa dịu bạn bè trước kỳ thi hay buổi phỏng vấn, hạ nhẹ giọng ở âm 'yo' cuối câu nghe sẽ càng ấm áp."
      },
      {
        id: "p4l4-5",
        romaji: "Toriaezu yatte miyou!",
        romajiChunked: "To-ri-a-e-zu · yat-te · mi-you!",
        ja: "とりあえずやってみよう！",
        kana: "とりあえずやってみよう！",
        vi: "Trước mắt cứ thử làm xem sao!",
        nuance:
          "'Toriaezu' (trước mắt / khoan tính chuyện xa) ghép với 'yatte miyou!' truyền năng lượng tích cực, rủ nhau bắt tay hành động thay vì chần chừ."
      }
    ],
    exercises: [
      {
        id: "p4l4-ex1",
        type: "listening",
        prompt: "Nghe câu xin lời khuyên sau và chọn nghĩa tiếng Việt đúng:",
        audioText: "どうしたらいいと思う？",
        displayRef: {
          romaji: "Dou shitara ii to omou?",
          ja: "どうしたらいいと思う？"
        },
        options: [
          { id: "a", label: "Cậu nghĩ mình nên làm sao đây?" },
          { id: "b", label: "Cậu đang nghĩ gì trong đầu thế?" },
          { id: "c", label: "Mình không cần giúp đỡ đâu" },
          { id: "d", label: "Khi nào tụi mình xuất phát vậy?" }
        ],
        correctId: "a",
        explanation:
          "'Dou shitara ii' = nên làm thế nào thì tốt, 'to omou?' = cậu nghĩ sao?"
      },
      {
        id: "p4l4-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Cái này chọn bên nào ổn nhỉ?\"",
        hintVi: "Cái này (Kore,) + bên nào (docchi ga) + ổn nhỉ? (ii kana?)",
        audioText: "これ、どっちがいいかな？",
        tokens: [
          { id: "t1", romaji: "Kore,", ja: "これ、" },
          { id: "t2", romaji: "docchi ga", ja: "どっちが" },
          { id: "t3", romaji: "ii kana?", ja: "いいかな？" },
          { id: "t4", romaji: "ikura", ja: "いくら" },
          { id: "t5", romaji: "desu ka", ja: "ですか" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation:
          "Kore, + docchi ga + ii kana? (これ、どっちがいいかな？) — câu hỏi ý bạn bè cực hay dùng khi đi shopping."
      },
      {
        id: "p4l4-ex3",
        type: "situation",
        prompt:
          "Đi mua quà lưu niệm ở Harajuku, bạn cầm trên tay hai mẫu quạt giấy màu hồng và xanh lam đều đẹp, liền quay sang hỏi bạn thân:",
        mascotMood: "happy",
        options: [
          {
            id: "a",
            romaji: "Hayaku neta hou ga ii yo",
            ja: "早く寝たほうがいいよ",
            vi: "Cậu nên đi ngủ sớm đi"
          },
          {
            id: "b",
            romaji: "Kore, docchi ga ii kana?",
            ja: "これ、どっちがいいかな？",
            vi: "Cái này chọn bên nào ổn nhỉ?"
          },
          {
            id: "c",
            romaji: "Shinpai shinakute ii yo",
            ja: "心配しなくていいよ",
            vi: "Không cần lo lắng đâu mà"
          }
        ],
        correctId: "b",
        explanation:
          "Phân vân giữa đúng 2 món đồ trên tay thì 'Kore, docchi ga ii kana?' là chuẩn xác 100%!"
      },
      {
        id: "p4l4-ex4",
        type: "listening",
        prompt: "Nghe lời khuyên quan tâm sau và chọn nghĩa đúng:",
        audioText: "早く寝たほうがいいよ",
        displayRef: {
          romaji: "Hayaku neta hou ga ii yo",
          ja: "早く寝たほうがいいよ"
        },
        options: [
          { id: "a", label: "Sáng mai nhớ dậy thật sớm nhé" },
          { id: "b", label: "Không cần vội vàng đâu mà" },
          { id: "c", label: "Cậu nên đi ngủ sớm đi" },
          { id: "d", label: "Tối nay thức xem phim cùng mình nha" }
        ],
        correctId: "c",
        explanation:
          "'Hayaku neta' = ngủ sớm (thể Ta), 'hou ga ii yo' = nên ... thì tốt hơn đấy."
      },
      {
        id: "p4l4-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Cậu nên đi ngủ sớm đi\"",
        hintVi: "Sớm (Hayaku) + ngủ thể Ta (neta) + nên... đấy (hou ga ii yo)",
        audioText: "早く寝たほうがいいよ",
        tokens: [
          { id: "t1", romaji: "Hayaku", ja: "早く" },
          { id: "t2", romaji: "neta", ja: "寝た" },
          { id: "t3", romaji: "hou ga ii yo", ja: "ほうがいいよ" },
          { id: "t4", romaji: "docchi", ja: "どっち" },
          { id: "t5", romaji: "masen", ja: "ません" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation:
          "Hayaku + neta + hou ga ii yo (早く寝たほうがいいよ) — công thức khuyên bạn giữ sức khỏe rất tự nhiên."
      },
      {
        id: "p4l4-ex6",
        type: "situation",
        prompt:
          "Bạn cùng phòng cứ thấp thỏm lo ngày mai phỏng vấn baito sẽ bị run, dù bạn ấy đã luyện trả lời cực kỳ trôi chảy. Bạn trấn an bạn:",
        mascotMood: "cheer",
        options: [
          {
            id: "a",
            romaji: "Shinpai shinakute ii yo",
            ja: "心配しなくていいよ",
            vi: "Không cần lo lắng đâu mà"
          },
          {
            id: "b",
            romaji: "Dou shitara ii to omou?",
            ja: "どうしたらいいと思う？",
            vi: "Cậu nghĩ mình nên làm sao đây?"
          },
          {
            id: "c",
            romaji: "Kore, docchi ga ii kana?",
            ja: "これ、どっちがいいかな？",
            vi: "Cái này chọn bên nào ổn nhỉ?"
          }
        ],
        correctId: "a",
        explanation:
          "'Shinpai shinakute ii yo' giúp bạn bè trút bớt áp lực tâm lý và tự tin hơn rất nhiều."
      },
      {
        id: "p4l4-ex7",
        type: "listening",
        prompt: "Nghe lời khích lệ năng động sau và chọn nghĩa đúng:",
        audioText: "とりあえずやってみよう！",
        displayRef: {
          romaji: "Toriaezu yatte miyou!",
          ja: "とりあえずやってみよう！"
        },
        options: [
          { id: "a", label: "Thôi khó quá bỏ cuộc đi!" },
          { id: "b", label: "Để tuần sau hãy tính tiếp!" },
          { id: "c", label: "Cậu làm một mình trước đi nhé!" },
          { id: "d", label: "Trước mắt cứ thử làm xem sao!" }
        ],
        correctId: "d",
        explanation:
          "'Toriaezu' = trước mắt / tạm thời, 'yatte miyou!' = cùng thử làm xem sao!"
      },
      {
        id: "p4l4-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Trước mắt cứ thử làm xem sao!\"",
        hintVi: "Trước mắt (Toriaezu) + làm thử (yatte) + xem sao! (miyou!)",
        audioText: "とりあえずやってみよう！",
        tokens: [
          { id: "t1", romaji: "Toriaezu", ja: "とりあえず" },
          { id: "t2", romaji: "yatte", ja: "やって" },
          { id: "t3", romaji: "miyou!", ja: "みよう！" },
          { id: "t4", romaji: "shinpai", ja: "心配" },
          { id: "t5", romaji: "neta", ja: "寝た" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation:
          "Toriaezu + yatte + miyou! (とりあえずやってみよう！) — câu khích lệ bắt tay vào thử thách cực truyền cảm hứng."
      },
      {
        id: "p4l4-ex9",
        type: "situation",
        prompt:
          "Cả nhóm đang ngần ngại chưa biết tự quay vlog bằng tiếng Nhật có khó quá không. Bạn mỉm cười khích lệ cả nhóm bắt đầu luôn:",
        mascotMood: "cheer",
        options: [
          {
            id: "a",
            romaji: "Dou shitara ii to omou?",
            ja: "どうしたらいいと思う？",
            vi: "Cậu nghĩ mình nên làm sao đây?"
          },
          {
            id: "b",
            romaji: "Hayaku neta hou ga ii yo",
            ja: "早く寝たほうがいいよ",
            vi: "Cậu nên đi ngủ sớm đi"
          },
          {
            id: "c",
            romaji: "Toriaezu yatte miyou!",
            ja: "とりあえずやってみよう！",
            vi: "Trước mắt cứ thử làm xem sao!"
          }
        ],
        correctId: "c",
        explanation:
          "'Toriaezu yatte miyou!' phá tan sự do dự và khuấy động tinh thần cả nhóm ngay lập tức."
      }
    ]
  },
  {
    id: "p4-l5",
    part: 4,
    order: 5,
    title: "Phản xạ trong tin nhắn & Gọi điện",
    shortLabel: "Chat & Gọi điện",
    icon: "chat",
    xp: 30,
    introHeading: "5 câu nhắn LINE & nghe điện thoại siêu thực tế",
    intro: [
      {
        id: "p4l5-1",
        romaji: "Moshimoshi, ima daijoubu?",
        romajiChunked: "Mo-shi-mo-shi, · i-ma · dai-jou-bu?",
        ja: "もしもし、今大丈夫？",
        kana: "もしもし、いまだいじょうぶ？",
        vi: "Alo, giờ nói chuyện tiện không?",
        nuance:
          "Phép lịch sự tinh tế của người Nhật khi gọi điện: vừa 'Moshimoshi' xong sẽ hỏi ngay 'Ima daijoubu?' để chắc chắn bạn không đang trên tàu điện hay bận việc."
      },
      {
        id: "p4l5-2",
        romaji: "Ima mukatteru yo!",
        romajiChunked: "I-ma · mu-kat-te-ru yo!",
        ja: "今向かってるよ！",
        kana: "いまむかってるよ！",
        vi: "Mình đang trên đường tới rồi nè!",
        nuance:
          "'Mukatteru' là dạng lược âm 'i' từ 'mukatte iru', câu nhắn LINE kinh điển giúp bạn bè yên tâm rằng bạn đang di chuyển tới điểm hẹn."
      },
      {
        id: "p4l5-3",
        romaji: "Henshin osokunatte gomen!",
        romajiChunked: "Hen-shin · o-so-ku-nat-te · go-men!",
        ja: "返信遅くなってごめん！",
        kana: "へんしんおそくなってごめん！",
        vi: "Xin lỗi trả lời tin nhắn trễ nha!",
        nuance:
          "Trong văn hóa nhắn LINE ở Nhật, dù chỉ phản hồi muộn vài tiếng thì mở đầu bằng câu xin lỗi nhẹ nhàng này vẫn giúp bạn ghi điểm chu đáo tuyệt đối."
      },
      {
        id: "p4l5-4",
        romaji: "Ryoukai, ato de okuru ne",
        romajiChunked: "Ryou-kai, · a-to de · o-ku-ru ne",
        ja: "了解、あとで送るね",
        kana: "りょうかい、あとでおくるね",
        vi: "Rõ rồi, lát mình gửi cho nhé",
        nuance:
          "'Ryoukai' (Ok rõ rồi) được dùng liên tục trên chat nhóm bạn bè hoặc đồng nghiệp ngang hàng, nhưng với cấp trên bạn nên đổi sang 'Shouchi shimashita'."
      },
      {
        id: "p4l5-5",
        romaji: "Denwa kirechatta!",
        romajiChunked: "Den-wa · ki-re-chat-ta!",
        ja: "電話切れちゃった！",
        kana: "でんわきれちゃった！",
        vi: "Điện thoại bị ngắt mất tiêu!",
        nuance:
          "Đuôi '-chatta' (rút gọn từ '-te shimatta') diễn tả sự cố ngoài ý muốn như tụt sóng trong hầm tàu hay máy sập nguồn làm cuộc gọi tắt ngang."
      }
    ],
    exercises: [
      {
        id: "p4l5-ex1",
        type: "listening",
        prompt: "Nghe câu mở đầu cuộc gọi điện thoại và chọn nghĩa đúng:",
        audioText: "もしもし、今大丈夫？",
        displayRef: {
          romaji: "Moshimoshi, ima daijoubu?",
          ja: "もしもし、今大丈夫？"
        },
        options: [
          { id: "a", label: "Alo, cậu đang ở nhà ga nào thế?" },
          { id: "b", label: "Alo, giờ nói chuyện tiện không?" },
          { id: "c", label: "Xin lỗi mình gọi nhầm số rồi" },
          { id: "d", label: "Lát nữa gọi lại cho mình sau nhé" }
        ],
        correctId: "b",
        explanation:
          "'Moshimoshi' = Alo, 'ima daijoubu?' = bây giờ có tiện nghe máy không?"
      },
      {
        id: "p4l5-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Mình đang trên đường tới rồi nè!\"",
        hintVi: "Bây giờ (Ima) + đang hướng tới (mukatteru) + nè! (yo!)",
        audioText: "今向かってるよ！",
        tokens: [
          { id: "t1", romaji: "Ima", ja: "今" },
          { id: "t2", romaji: "mukatteru", ja: "向かってる" },
          { id: "t3", romaji: "yo!", ja: "よ！" },
          { id: "t4", romaji: "okuru", ja: "送る" },
          { id: "t5", romaji: "kinou", ja: "昨日" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation:
          "Ima + mukatteru + yo! (今向かってるよ！) — câu báo tin trên LINE siêu thực tế khi đang tới chỗ hẹn."
      },
      {
        id: "p4l5-ex3",
        type: "situation",
        prompt:
          "Do bận ca làm thêm không cầm điện thoại nên tối muộn bạn mới đọc tin nhắn LINE bạn thân gửi từ chiều. Bạn nhắn mở lời thế nào?",
        mascotMood: "surprised",
        options: [
          {
            id: "a",
            romaji: "Moshimoshi, ima daijoubu?",
            ja: "もしもし、今大丈夫？",
            vi: "Alo, giờ nói chuyện tiện không?"
          },
          {
            id: "b",
            romaji: "Ima mukatteru yo!",
            ja: "今向かってるよ！",
            vi: "Mình đang trên đường tới rồi nè!"
          },
          {
            id: "c",
            romaji: "Henshin osokunatte gomen!",
            ja: "返信遅くなってごめん！",
            vi: "Xin lỗi trả lời tin nhắn trễ nha!"
          }
        ],
        correctId: "c",
        explanation:
          "Mở đầu bằng 'Henshin osokunatte gomen!' khi trả lời tin nhắn muộn là thói quen cực kỳ dễ mến của người Nhật."
      },
      {
        id: "p4l5-ex4",
        type: "listening",
        prompt: "Nghe tin nhắn thoại ngắn và chọn nghĩa chính xác:",
        audioText: "了解、あとで送るね",
        displayRef: {
          romaji: "Ryoukai, ato de okuru ne",
          ja: "了解、あとで送るね"
        },
        options: [
          { id: "a", label: "Rõ rồi, lát mình gửi cho nhé" },
          { id: "b", label: "Xin lỗi mình xóa nhầm file rồi" },
          { id: "c", label: "Cậu gửi lại địa chỉ giúp mình nha" },
          { id: "d", label: "Điện thoại mình sắp hết pin rồi" }
        ],
        correctId: "a",
        explanation:
          "'Ryoukai' = rõ rồi / ok, 'ato de okuru ne' = lát nữa mình gửi cho nhé."
      },
      {
        id: "p4l5-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Xin lỗi trả lời tin nhắn trễ nha!\"",
        hintVi: "Phản hồi (Henshin) + bị trễ (osokunatte) + xin lỗi nha! (gomen!)",
        audioText: "返信遅くなってごめん！",
        tokens: [
          { id: "t1", romaji: "Henshin", ja: "返信" },
          { id: "t2", romaji: "osokunatte", ja: "遅くなって" },
          { id: "t3", romaji: "gomen!", ja: "ごめん！" },
          { id: "t4", romaji: "ryoukai", ja: "了解" },
          { id: "t5", romaji: "arigatou", ja: "ありがとう" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation:
          "Henshin + osokunatte + gomen! (返信遅くなってごめん！) — câu cửa miệng không thể thiếu trên LINE."
      },
      {
        id: "p4l5-ex6",
        type: "situation",
        prompt:
          "Bạn cùng nhóm nhắn nhờ gửi file slide thuyết trình, nhưng bạn đang đi tàu chưa mở laptop được nên hẹn lát về nhà gửi ngay:",
        mascotMood: "happy",
        options: [
          {
            id: "a",
            romaji: "Denwa kirechatta!",
            ja: "電話切れちゃった！",
            vi: "Điện thoại bị ngắt mất tiêu!"
          },
          {
            id: "b",
            romaji: "Ryoukai, ato de okuru ne",
            ja: "了解、あとで送るね",
            vi: "Rõ rồi, lát mình gửi cho nhé"
          },
          {
            id: "c",
            romaji: "Moshimoshi, ima daijoubu?",
            ja: "もしもし、今大丈夫？",
            vi: "Alo, giờ nói chuyện tiện không?"
          }
        ],
        correctId: "b",
        explanation:
          "'Ryoukai, ato de okuru ne' vừa xác nhận đã đọc yêu cầu, vừa hẹn rõ thời điểm gửi file."
      },
      {
        id: "p4l5-ex7",
        type: "listening",
        prompt: "Nghe câu báo sự cố cuộc gọi sau và chọn nghĩa đúng:",
        audioText: "電話切れちゃった！",
        displayRef: { romaji: "Denwa kirechatta!", ja: "電話切れちゃった！" },
        options: [
          { id: "a", label: "Mình vừa mua điện thoại mới nè!" },
          { id: "b", label: "Cậu đừng cúp máy vội nhé!" },
          { id: "c", label: "Mình đang trên đường tới ga rồi!" },
          { id: "d", label: "Điện thoại bị ngắt mất tiêu!" }
        ],
        correctId: "d",
        explanation:
          "'Denwa' = điện thoại / cuộc gọi, 'kirechatta!' = bị ngắt / đứt kết nối mất tiêu!"
      },
      {
        id: "p4l5-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Rõ rồi, lát mình gửi cho nhé\"",
        hintVi: "Rõ rồi (Ryoukai,) + lát nữa (ato de) + gửi nhé (okuru ne)",
        audioText: "了解、あとで送るね",
        tokens: [
          { id: "t1", romaji: "Ryoukai,", ja: "了解、" },
          { id: "t2", romaji: "ato de", ja: "あとで" },
          { id: "t3", romaji: "okuru ne", ja: "送るね" },
          { id: "t4", romaji: "denwa", ja: "電話" },
          { id: "t5", romaji: "kirechatta", ja: "切れちゃった" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation:
          "Ryoukai, + ato de + okuru ne (了解、あとで送るね) — gọn lẹ, chuẩn phong cách chat tiếng Nhật."
      },
      {
        id: "p4l5-ex9",
        type: "situation",
        prompt:
          "Đang gọi điện tám chuyện với bạn thân thì máy bạn hết pin sập nguồn cái phụt. Vừa cắm sạc bật máy lên lại, bạn nhắn ngay:",
        mascotMood: "surprised",
        options: [
          {
            id: "a",
            romaji: "Denwa kirechatta!",
            ja: "電話切れちゃった！",
            vi: "Điện thoại bị ngắt mất tiêu!"
          },
          {
            id: "b",
            romaji: "Ima mukatteru yo!",
            ja: "今向かってるよ！",
            vi: "Mình đang trên đường tới rồi nè!"
          },
          {
            id: "c",
            romaji: "Ryoukai, ato de okuru ne",
            ja: "了解、あとで送るね",
            vi: "Rõ rồi, lát mình gửi cho nhé"
          }
        ],
        correctId: "a",
        explanation:
          "Đuôi '-chatta' trong 'Denwa kirechatta!' diễn tả chuẩn xác việc cuộc gọi tự bị ngắt ngoài ý muốn."
      }
    ]
  },
  {
    id: "p4-l6",
    part: 4,
    order: 6,
    title: "Câu rút gọn giới trẻ hay dùng",
    shortLabel: "Văn nói trẻ",
    icon: "star",
    xp: 30,
    introHeading: "5 cách nói rút gọn nghe hiểu ngay phim & vlog Nhật",
    intro: [
      {
        id: "p4l6-1",
        romaji: "Maji de sugoi!",
        romajiChunked: "Ma-ji de · su-go-i!",
        ja: "マジですごい！",
        kana: "まじですごい！",
        vi: "Đỉnh thật sự luôn!",
        nuance:
          "'Maji de' (rút từ 'majime' - nghiêm túc/thật sự) thường được viết bằng Katakana 'マジで', là câu khen ngợi tràn đầy năng lượng giữa bạn bè trẻ."
      },
      {
        id: "p4l6-2",
        romaji: "Chotto mendokusai na",
        romajiChunked: "Chot-to · men-do-ku-sa-i na",
        ja: "ちょっとめんどくさいな",
        kana: "ちょっとめんどくさいな",
        vi: "Hơi phiền / lười ghê á",
        nuance:
          "'Mendokusai' (biến âm gọn của 'mendoukusai') diễn tả cảm giác ngại làm những việc lặt vặt rắc rối như đi đổ rác trời mưa hay điền giấy tờ dài."
      },
      {
        id: "p4l6-3",
        romaji: "Kore tabechau?",
        romajiChunked: "Ko-re · ta-be-chau?",
        ja: "これ食べちゃう？",
        kana: "これたべちゃう？",
        vi: "Tụi mình ăn nốt cái này luôn ha?",
        nuance:
          "Đuôi '-chau' là dạng rút gọn văn nói của '-te shimau', mang sắc thái rủ rê tinh nghịch kiểu 'lỡ rồi xử sạch miếng cuối luôn ha?'."
      },
      {
        id: "p4l6-4",
        romaji: "Shiranakatta, oshiete!",
        romajiChunked: "Shi-ra-na-kat-ta, · o-shi-e-te!",
        ja: "知らなかった、教えて！",
        kana: "しらなかった、おしえて！",
        vi: "Giờ mới biết luôn, chỉ mình với!",
        nuance:
          "Người Nhật dùng thì quá khứ 'Shiranakatta' cho điều trước đó mình chưa biết (nay nghe mới biết!) và lược 'kudasai' sau 'oshiete!' khi hỏi bạn thân."
      },
      {
        id: "p4l6-5",
        romaji: "Otsukare! Mata ashita",
        romajiChunked: "O-tsu-ka-re! · Ma-ta · a-shi-ta",
        ja: "お疲れ！また明日",
        kana: "おつかれ！またあした",
        vi: "Hôm nay vất vả rồi! Mai gặp nha",
        nuance:
          "Rút gọn thân mật từ 'Otsukaresama deshita', đây là câu chào tạm biệt ấm áp nhất giữa bạn học hoặc đồng nghiệp ngang tuổi khi tan trường, tan ca."
      }
    ],
    exercises: [
      {
        id: "p4l6-ex1",
        type: "listening",
        prompt: "Nghe lời trầm trồ kiểu giới trẻ Nhật và chọn nghĩa đúng:",
        audioText: "マジですごい！",
        displayRef: { romaji: "Maji de sugoi!", ja: "マジですごい！" },
        options: [
          { id: "a", label: "Hơi phiền và lười ghê á" },
          { id: "b", label: "Chuyện đó bình thường thôi mà" },
          { id: "c", label: "Đỉnh thật sự luôn!" },
          { id: "d", label: "Mình chưa từng nghe chuyện này" }
        ],
        correctId: "c",
        explanation:
          "'Maji de' = thật sự / không đùa đâu, 'sugoi!' = đỉnh quá / tuyệt vời!"
      },
      {
        id: "p4l6-ex2",
        type: "builder",
        prompt: "Ghép câu: \"Tụi mình ăn nốt cái này luôn ha?\"",
        hintVi: "Cái này (Kore) + ăn nốt luôn dạng rút gọn -chau (tabechau?)",
        audioText: "これ食べちゃう？",
        tokens: [
          { id: "t1", romaji: "Kore", ja: "これ" },
          { id: "t2", romaji: "tabechau?", ja: "食べちゃう？" },
          { id: "t3", romaji: "tabemasen", ja: "食べません" },
          { id: "t4", romaji: "kudasai", ja: "ください" }
        ],
        correctOrder: ["t1", "t2"],
        explanation:
          "Kore + tabechau? (これ食べちゃう？) — 'tabete shimau' rút thành 'tabechau' nghe cực trẻ trung!"
      },
      {
        id: "p4l6-ex3",
        type: "situation",
        prompt:
          "Bạn thân vừa khoe bức tranh ký họa phố cổ Kyoto tự vẽ tay đẹp như bưu thiếp in sẵn. Bạn trầm trồ khen hết lời:",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Maji de sugoi!", ja: "マジですごい！", vi: "Đỉnh thật sự luôn!" },
          {
            id: "b",
            romaji: "Chotto mendokusai na",
            ja: "ちょっとめんどくさいな",
            vi: "Hơi phiền / lười ghê á"
          },
          {
            id: "c",
            romaji: "Otsukare! Mata ashita",
            ja: "お疲れ！また明日",
            vi: "Hôm nay vất vả rồi! Mai gặp nha"
          }
        ],
        correctId: "a",
        explanation:
          "'Maji de sugoi!' bộc lộ sự ngưỡng mộ hào hứng đúng điệu người trẻ Nhật."
      },
      {
        id: "p4l6-ex4",
        type: "listening",
        prompt: "Nghe câu than nhẹ đời thường sau và chọn nghĩa đúng:",
        audioText: "ちょっとめんどくさいな",
        displayRef: {
          romaji: "Chotto mendokusai na",
          ja: "ちょっとめんどくさいな"
        },
        options: [
          { id: "a", label: "Món bánh này ngon hết sẩy" },
          { id: "b", label: "Hơi phiền / lười ghê á" },
          { id: "c", label: "Giờ mới biết luôn, chỉ mình với!" },
          { id: "d", label: "Hôm nay vất vả rồi! Mai gặp nha" }
        ],
        correctId: "b",
        explanation:
          "'Mendokusai' diễn tả cảm giác thấy phiền phức, lười làm một việc lặt vặt nào đó."
      },
      {
        id: "p4l6-ex5",
        type: "builder",
        prompt: "Ghép câu: \"Giờ mới biết luôn, chỉ mình với!\"",
        hintVi: "Đã không biết/giờ mới biết (Shiranakatta,) + chỉ mình với! (oshiete!)",
        audioText: "知らなかった、教えて！",
        tokens: [
          { id: "t1", romaji: "Shiranakatta,", ja: "知らなかった、" },
          { id: "t2", romaji: "oshiete!", ja: "教えて！" },
          { id: "t3", romaji: "mendokusai", ja: "めんどくさい" },
          { id: "t4", romaji: "masu", ja: "ます" }
        ],
        correctOrder: ["t1", "t2"],
        explanation:
          "Shiranakatta, + oshiete! (知らなかった、教えて！) — phản xạ hào hứng khi bạn bè bật mí mẹo hay."
      },
      {
        id: "p4l6-ex6",
        type: "situation",
        prompt:
          "Đi ăn đồ ngọt cùng bạn thân, trên đĩa còn đúng chiếc bánh mochi dâu cuối cùng mà ai cũng ngại gắp. Bạn nháy mắt rủ xử nốt luôn:",
        mascotMood: "happy",
        options: [
          {
            id: "a",
            romaji: "Chotto mendokusai na",
            ja: "ちょっとめんどくさいな",
            vi: "Hơi phiền / lười ghê á"
          },
          {
            id: "b",
            romaji: "Shiranakatta, oshiete!",
            ja: "知らなかった、教えて！",
            vi: "Giờ mới biết luôn, chỉ mình với!"
          },
          {
            id: "c",
            romaji: "Kore tabechau?",
            ja: "これ食べちゃう？",
            vi: "Tụi mình ăn nốt cái này luôn ha?"
          }
        ],
        correctId: "c",
        explanation:
          "'Kore tabechau?' vừa vui vẻ vừa tự nhiên để rủ bạn chia nhau hoặc ăn nốt món trên bàn."
      },
      {
        id: "p4l6-ex7",
        type: "listening",
        prompt: "Nghe lời chào tạm biệt sau giờ học/làm và chọn nghĩa đúng:",
        audioText: "お疲れ！また明日",
        displayRef: { romaji: "Otsukare! Mata ashita", ja: "お疲れ！また明日" },
        options: [
          { id: "a", label: "Hôm nay vất vả rồi! Mai gặp nha" },
          { id: "b", label: "Chào buổi sáng! Chúc ngày tốt lành" },
          { id: "c", label: "Xin lỗi hôm nay mình tới trễ" },
          { id: "d", label: "Tụi mình ăn nốt cái này luôn ha?" }
        ],
        correctId: "a",
        explanation:
          "'Otsukare!' = hôm nay vất vả rồi (dạng rút gọn thân mật), 'Mata ashita' = mai gặp lại nha!"
      },
      {
        id: "p4l6-ex8",
        type: "builder",
        prompt: "Ghép câu: \"Hôm nay vất vả rồi! Mai gặp nha\"",
        hintVi: "Vất vả rồi! (Otsukare!) + hẹn gặp lại (Mata) + ngày mai (ashita)",
        audioText: "お疲れ！また明日",
        tokens: [
          { id: "t1", romaji: "Otsukare!", ja: "お疲れ！" },
          { id: "t2", romaji: "Mata", ja: "また" },
          { id: "t3", romaji: "ashita", ja: "明日" },
          { id: "t4", romaji: "kinou", ja: "昨日" },
          { id: "t5", romaji: "gozaimasu", ja: "ございます" }
        ],
        correctOrder: ["t1", "t2", "t3"],
        explanation:
          "Otsukare! + Mata + ashita (お疲れ！また明日) — câu tạm biệt thân thương mỗi chiều tan học hay tan ca."
      },
      {
        id: "p4l6-ex9",
        type: "situation",
        prompt:
          "Tan buổi học nhóm căng thẳng ở thư viện trường, bạn khoác balo vẫy tay tạm biệt hội bạn thân để mai lên lớp gặp lại:",
        mascotMood: "cheer",
        options: [
          { id: "a", romaji: "Kore tabechau?", ja: "これ食べちゃう？", vi: "Tụi mình ăn nốt cái này luôn ha?" },
          {
            id: "b",
            romaji: "Otsukare! Mata ashita",
            ja: "お疲れ！また明日",
            vi: "Hôm nay vất vả rồi! Mai gặp nha"
          },
          {
            id: "c",
            romaji: "Shiranakatta, oshiete!",
            ja: "知らなかった、教えて！",
            vi: "Giờ mới biết luôn, chỉ mình với!"
          }
        ],
        correctId: "b",
        explanation:
          "Kết thúc một ngày học tập hay làm việc cùng bạn bè, 'Otsukare! Mata ashita' là lời chào chuẩn chất Nhật nhất!"
      }
    ]
  }
];
