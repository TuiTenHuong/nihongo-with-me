export const INTERMEDIATE_CONVERSATIONS = [
  {
    id: 'conv-7',
    title: 'Hỏi đường chuyển tuyến tàu ở Tokyo',
    levelTag: 'Trung cấp',
    levelOrder: 2,
    partHint: 'Part 2 & 3',
    setting: 'Ga Shinjuku đông đúc giờ tan tầm',
    emoji: '🚉',
    avatarType: 'local',
    partnerName: 'Nhân viên ga Haruka',
    tip: "Ở các ga lớn như Shinjuku, hai từ khóa vàng là 'norikae' (chuyển tuyến) và 'nanban hoomu' (sân ga số mấy). Nếu nhân viên nói nhanh, đừng ngại nhờ 'Mou sukoshi yukkuri onegaishimasu' nhé!",
    lines: [
      {
        id: 'c7-1',
        speaker: 'user',
        promptVi: 'Hỏi nhân viên nhà ga cách chuyển sang tuyến tàu Yamanote:',
        options: [
          {
            id: 'a',
            intentVi: 'Lịch sự hỏi lối chuyển tuyến (khuyên dùng)',
            romaji: 'Sumimasen, Yamanote-sen e no norikae wa doko desu ka?',
            romajiChunked: 'Su-mi-ma-sen, · Ya-ma-no-te-sen e no · no-ri-ka-e wa do-ko de-su ka?',
            ja: 'すみません、山手線への乗り換えはどこですか？',
            kana: 'すみません、やまのてせんへののりかえはどこですか？',
            vi: 'Xin lỗi, lối chuyển sang tuyến Yamanote ở đâu vậy ạ?',
            pitchHint: "Nhấn rõ 'Yamanote-sen' và từ khóa 'norikae' (chuyển tuyến)."
          },
          {
            id: 'b',
            intentVi: 'Hỏi thẳng số sân ga (ngắn gọn)',
            romaji: 'Ano, Yamanote-sen wa nanban hoomu desu ka?',
            romajiChunked: 'A-no, Ya-ma-no-te-sen wa · nan-ban hoo-mu de-su ka?',
            ja: 'あの、山手線は何番ホームですか？',
            kana: 'あの、やまのてせんはなんばんほーむですか？',
            vi: 'Cho tôi hỏi tuyến Yamanote ở sân ga số mấy ạ?',
            pitchHint: "Kéo dài âm 'hoo-mu' (sân ga) và lên giọng nhẹ ở 'desu ka?'."
          },
          {
            id: 'c',
            intentVi: 'Mềm mỏng nhờ hướng dẫn đường đi',
            romaji: 'Sumimasen, Yamanote-sen ni noritai no desu ga, dochira desu ka?',
            romajiChunked: 'Su-mi-ma-sen, · Ya-ma-no-te-sen ni no-ri-tai no de-su ga, · do-chi-ra de-su ka?',
            ja: 'すみません、山手線に乗りたいのですが、どちらですか？',
            kana: 'すみません、やまのてせんにのりたいのですが、どちらですか？',
            vi: 'Xin lỗi, tôi muốn đi tuyến Yamanote thì đi hướng nào ạ?',
            pitchHint: "Mẫu '~tai no desu ga' nghe rất lịch sự khi nhờ người Nhật chỉ đường."
          }
        ]
      },
      {
        id: 'c7-2',
        speaker: 'partner',
        romaji: 'Yamanote-sen desu ne! Kono kaidan o orite, chuuou tsuuro o massugu susunde migigawa no kaidan o agatte kudasai.',
        romajiChunked: 'Ya-ma-no-te-sen de-su ne! · Ko-no kai-dan o o-ri-te, · chuu-ou tsuu-ro o mas-su-gu su-sun-de · mi-gi-ga-wa no kai-dan o a-gat-te ku-da-sa-i.',
        ja: '山手線ですね！この階段を下りて、中央通路をまっすぐ進んで右側の階段を上がってください。',
        kana: 'やまのてせんですね！このかいだんをおりて、ちゅうおうつうろをまっすぐすすんでみぎがわのかいだんをあがってください。',
        vi: 'Tuyến Yamanote đúng không ạ! Quý khách đi xuống cầu thang này, đi thẳng lối đi trung tâm rồi lên cầu thang phía bên phải nhé.',
        pitchHint: 'Câu chỉ đường giờ cao điểm khá nhanh — bắt các từ khóa: kaidan (cầu thang), massugu (đi thẳng), migigawa (bên phải).'
      },
      {
        id: 'c7-3',
        speaker: 'user',
        promptVi: 'Nhân viên nói khá nhanh, hãy lịch sự nhờ nói chậm lại hoặc nhắc lại:',
        options: [
          {
            id: 'a',
            intentVi: 'Lịch sự nhờ nói chậm lại một chút',
            romaji: 'Sumimasen, mou sukoshi yukkuri hanashite itadakemasu ka?',
            romajiChunked: 'Su-mi-ma-sen, · mou su-ko-shi yuk-ku-ri · ha-na-shi-te i-ta-da-ke-ma-su ka?',
            ja: 'すみません、もう少しゆっくり話していただけますか？',
            kana: 'すみません、もうすこしゆっくりはなしていただけますか？',
            vi: 'Xin lỗi, chị có thể nói chậm hơn một chút giúp tôi được không ạ?',
            pitchHint: "Ngắt nhẹ ở âm gấp 'yuk-ku-ri' và hạ giọng lễ phép trước khi lên nhẹ 'ka?'."
          },
          {
            id: 'b',
            intentVi: 'Nhờ nhắc lại kèm hỏi rõ số sân ga',
            romaji: 'Sumimasen, mou ichido oshiete kudasai. Nanban hoomu desu ka?',
            romajiChunked: 'Su-mi-ma-sen, · mou i-chi-do o-shi-e-te ku-da-sa-i. · Nan-ban hoo-mu de-su ka?',
            ja: 'すみません、もう一度教えてください。何番ホームですか？',
            kana: 'すみません、もういちどおしえてください。なんばんほーむですか？',
            vi: 'Xin lỗi, làm ơn chỉ lại giúp tôi một lần nữa. Là sân ga số mấy ạ?',
            pitchHint: "Nhấn rõ 'mou ichido' (một lần nữa) và 'nanban hoomu'."
          },
          {
            id: 'c',
            intentVi: 'Thật thà chia sẻ chưa thạo tiếng Nhật',
            romaji: 'Nihongo ga mada nigate na node, yukkuri onegaishimasu.',
            romajiChunked: 'Ni-hon-go ga ma-da ni-ga-te na no-de, · yuk-ku-ri o-ne-gai-shi-ma-su.',
            ja: '日本語がまだ苦手なので、ゆっくりお願いします。',
            kana: 'にほんごがまだにがてなので、ゆっくりおねがいします。',
            vi: 'Vì tiếng Nhật của tôi vẫn chưa giỏi lắm, làm ơn nói chậm giúp tôi nhé ạ.',
            pitchHint: "Giọng chân thành, nghỉ nửa nhịp sau 'nigate na node'."
          }
        ]
      },
      {
        id: 'c7-4',
        speaker: 'partner',
        romaji: 'Shitsurei shimashita! Juuyon-ban hoomu desu. Kono kaidan o orite, massugu itte, midori no kanban o migi desu yo.',
        romajiChunked: 'Shi-tsu-rei shi-ma-shi-ta! · Juu-yon-ban hoo-mu de-su. · Ko-no kai-dan o o-ri-te, · mas-su-gu it-te, · mi-do-ri no kan-ban o mi-gi de-su yo.',
        ja: '失礼しました！14番ホームです。この階段を下りて、まっすぐ行って、緑の看板を右ですよ。',
        kana: 'しつれいしました！じゅうよんばんほーむです。このかいだんをおりて、まっすぐいって、みどりのかんばんをみぎですよ。',
        vi: 'Xin lỗi quý khách nhé! Là sân ga số 14 ạ. Đi xuống cầu thang này, đi thẳng, thấy biển hiệu màu xanh lá thì rẽ phải nhé.',
        pitchHint: "'Juuyon-ban hoomu' = sân ga số 14; 'midori no kanban' = biển hiệu màu xanh lá (màu đặc trưng của tuyến Yamanote)."
      },
      {
        id: 'c7-5',
        speaker: 'user',
        promptVi: 'Xác nhận lại sân ga 14 / hỏi thời gian hoặc vé chuyển tuyến rồi cảm ơn:',
        options: [
          {
            id: 'a',
            intentVi: 'Xác nhận sân ga 14 & hỏi mất mấy phút',
            romaji: 'Juuyon-ban hoomu desu ne! Aruite nanpun kurai kakarimasu ka? Arigatou gozaimasu.',
            romajiChunked: 'Juu-yon-ban hoo-mu de-su ne! · A-ru-i-te nan-pun ku-rai ka-ka-ri-ma-su ka? · A-ri-ga-tou go-za-i-ma-su.',
            ja: '14番ホームですね！歩いて何分くらいかかりますか？ありがとうございます。',
            kana: 'じゅうよんばんほーむですね！あるいてなんぷんくらいかかりますか？ありがとうございます。',
            vi: 'Sân ga số 14 đúng không ạ! Đi bộ mất khoảng mấy phút thế chị? Cảm ơn chị nhiều ạ.',
            pitchHint: "Nhấn nhẹ 'desu ne!' để xác nhận thông tin thật tự nhiên."
          },
          {
            id: 'b',
            intentVi: 'Hỏi xác nhận thẻ tàu Suica & cảm ơn',
            romaji: 'Midori no kanban desu ne. Kono Suika no mama de daijoubu desu ka? Tasukarimashita!',
            romajiChunked: 'Mi-do-ri no kan-ban de-su ne. · Ko-no Su-i-ka no ma-ma de dai-jou-bu de-su ka? · Ta-su-ka-ri-ma-shi-ta!',
            ja: '緑の看板ですね。このスイカのままで大丈夫ですか？助かりました！',
            kana: 'みどりのかんばんですね。このすいかのままでだいじょうぶですか？たすかりました！',
            vi: 'Biển màu xanh lá đúng không ạ. Tôi cứ đi thẳng bằng thẻ Suica này có được không? May quá có chị giúp!',
            pitchHint: "'Tasukarimashita!' (May quá được giúp đỡ!) là câu cảm ơn người Nhật cực kỳ yêu thích."
          },
          {
            id: 'c',
            intentVi: 'Xác nhận ngắn gọn, rõ ràng & cảm ơn',
            romaji: 'Wakarimashita, juuyon-ban hoomu desu ne! Hontou ni arigatou gozaimasu.',
            romajiChunked: 'Wa-ka-ri-ma-shi-ta, · juu-yon-ban hoo-mu de-su ne! · Hon-tou ni a-ri-ga-tou go-za-i-ma-su.',
            ja: '分かりました、14番ホームですね！本当にありがとうございます。',
            kana: 'わかりました、じゅうよんばんほーむですね！ほんとうにありがとうございます。',
            vi: 'Tôi hiểu rồi, là sân ga số 14 nhỉ! Thật sự cảm ơn chị rất nhiều ạ.',
            pitchHint: 'Giọng tươi tỉnh, dứt khoát khi đã nắm rõ đường đi.'
          }
        ]
      },
      {
        id: 'c7-6',
        speaker: 'partner',
        romaji: 'Aruite sanpun kurai de, kaisatsu o denai node tsuika ryoukin mo irimasen yo. Ki o tsukete itterasshaimase!',
        romajiChunked: 'A-ru-i-te san-pun ku-rai de, · kai-sa-tsu o de-nai no-de · tsui-ka ryou-kin mo i-ri-ma-sen yo. · Ki o tsu-ke-te it-te-ras-shai-ma-se!',
        ja: '歩いて3分くらいで、改札を出ないので追加料金もいりませんよ。気をつけて行ってらっしゃいませ！',
        kana: 'あるいてさんぷんくらいで、かいさつをでないのでついかりょうきんもいりませんよ。きをつけていってらっしゃいませ！',
        vi: 'Đi bộ khoảng 3 phút thôi, vì không ra khỏi cổng soát vé nên cũng không tốn phí phụ thêm đâu ạ. Chúc quý khách đi đường cẩn thận nhé!',
        pitchHint: "'Ki o tsukete itterasshaimase!' là lời tiễn khách ấm áp, lịch sự của nhân viên nhà ga Nhật."
      }
    ]
  },
  {
    id: 'conv-8',
    title: 'Mua thuốc khi ốm ở hiệu thuốc',
    levelTag: 'Trung cấp',
    levelOrder: 2,
    partHint: 'Part 3',
    setting: 'Nhà thuốc Matsumoto Kiyoshi gần nhà',
    emoji: '💊',
    avatarType: 'pharmacist',
    partnerName: 'Dược sĩ Aoi',
    tip: "Thuốc cảm tổng hợp ở Nhật thường có thành phần dễ gây buồn ngủ. Nếu bạn còn phải đi học hoặc đi làm, hãy nhớ cụm 'nemuku naranai kusuri' (thuốc không gây buồn ngủ) và hỏi kỹ 'shokugo' (uống sau bữa ăn) nhé!",
    lines: [
      {
        id: 'c8-1',
        speaker: 'partner',
        romaji: 'Konnichiwa. Nanika osagashi desu ka? Donna shoujou ga arimasu ka?',
        romajiChunked: 'Kon-ni-chi-wa. · Na-ni-ka o-sa-ga-shi de-su ka? · Don-na shou-jou ga a-ri-ma-su ka?',
        ja: 'こんにちは。何かお探しですか？どんな症状がありますか？',
        kana: 'こんにちは。なにかおさがしですか？どんなしょうじょうがありますか？',
        vi: 'Xin chào quý khách. Anh/chị đang tìm thuốc gì ạ? Mình đang có những triệu chứng nào thế?',
        pitchHint: "Chú ý từ khóa 'shoujou' (triệu chứng) khi dược sĩ hỏi thăm."
      },
      {
        id: 'c8-2',
        speaker: 'user',
        promptVi: 'Mô tả triệu chứng cảm từ hôm qua (đau họng, hơi sốt):',
        options: [
          {
            id: 'a',
            intentVi: 'Mô tả rõ triệu chứng từ hôm qua (khuyên dùng)',
            romaji: 'Kinou kara nodo ga itakute, sukoshi netsu mo arimasu.',
            romajiChunked: 'Ki-nou ka-ra no-do ga i-ta-ku-te, · su-ko-shi ne-tsu mo a-ri-ma-su.',
            ja: '昨日から喉が痛くて、少し熱もあります。',
            kana: 'きのうからのどがいたくて、すこしねつもあります。',
            vi: 'Từ hôm qua tôi bị đau họng và cũng hơi sốt một chút ạ.',
            pitchHint: "Nối hai triệu chứng mượt mà bằng thể te: 'nodo ga itakute' (đau họng và...)."
          },
          {
            id: 'b',
            intentVi: 'Nói mình bị cảm kèm sốt nhẹ',
            romaji: 'Kaze o hiita mitai desu. Nodo ga itakute, binetsu ga arimasu.',
            romajiChunked: 'Ka-ze o hii-ta mi-tai de-su. · No-do ga i-ta-ku-te, bi-ne-tsu ga a-ri-ma-su.',
            ja: '風邪をひいたみたいです。喉が痛くて、微熱があります。',
            kana: 'かぜをひいたみたいです。のどがいたくて、びねつがあります。',
            vi: 'Hình như tôi bị cảm rồi ạ. Tôi bị đau họng và có sốt nhẹ.',
            pitchHint: "'Binetsu' = sốt nhẹ; kéo dài nhẹ nguyên âm đôi trong 'hii-ta'."
          },
          {
            id: 'c',
            intentVi: 'Hỏi thẳng thuốc trị đau họng & sốt',
            romaji: 'Kinou kara nodo no itami to netsu ga arimasu. Kazegusuri wa arimasu ka?',
            romajiChunked: 'Ki-nou ka-ra no-do no i-ta-mi to ne-tsu ga a-ri-ma-su. · Ka-ze-gu-su-ri wa a-ri-ma-su ka?',
            ja: '昨日から喉の痛みと熱があります。風邪薬はありますか？',
            kana: 'きのうからのどのいたみとねつがあります。かぜぐすりはありますか？',
            vi: 'Từ hôm qua tôi bị đau họng và sốt. Ở đây có thuốc cảm không ạ?',
            pitchHint: "Phát âm rõ 'kazegusuri' (ka-ze-gu-su-ri = thuốc cảm)."
          }
        ]
      },
      {
        id: 'c8-3',
        speaker: 'partner',
        romaji: 'Sore wa otsurai desu ne. Kusuri no arerugii wa arimasu ka? Ato, nemuku natte mo daijoubu desu ka?',
        romajiChunked: 'So-re wa o-tsu-rai de-su ne. · Ku-su-ri no a-re-ru-gii wa a-ri-ma-su ka? · A-to, ne-mu-ku nat-te mo dai-jou-bu de-su ka?',
        ja: 'それはお辛いですね。薬のアレルギーはありますか？あと、眠くなっても大丈夫ですか？',
        kana: 'それはおつらいですね。くすりのあれるぎーはありますか？あと、ねむくなってもだいじょうぶですか？',
        vi: 'Vậy chắc anh/chị mệt lắm nhỉ. Mình có dị ứng thuốc không? Ngoài ra nếu uống vào hơi buồn ngủ thì có sao không ạ?',
        pitchHint: "Hai câu hỏi quan trọng nhất ở hiệu thuốc Nhật: 'arerugii' (dị ứng) và 'nemuku natte mo' (bị buồn ngủ)."
      },
      {
        id: 'c8-4',
        speaker: 'user',
        promptVi: 'Báo không bị dị ứng và yêu cầu loại thuốc không gây buồn ngủ:',
        options: [
          {
            id: 'a',
            intentVi: 'Giải thích còn phải làm việc, xin thuốc không buồn ngủ',
            romaji: 'Arerugii wa arimasen. Kore kara shigoto na node, nemuku naranai kusuri o onegaishimasu.',
            romajiChunked: 'A-re-ru-gii wa a-ri-ma-sen. · Ko-re ka-ra shi-go-to na no-de, · ne-mu-ku na-ra-nai ku-su-ri o o-ne-gai-shi-ma-su.',
            ja: 'アレルギーはありません。これから仕事なので、眠くならない薬をお願いします。',
            kana: 'あれるぎーはありません。これからしごとなので、ねむくならないくすりをおねがいします。',
            vi: 'Tôi không bị dị ứng ạ. Vì lát nữa tôi còn phải đi làm nên cho tôi xin loại thuốc không gây buồn ngủ nhé.',
            pitchHint: "Nhấn rõ cụm vàng 'nemuku naranai kusuri' (thuốc không gây buồn ngủ)."
          },
          {
            id: 'b',
            intentVi: 'Ngắn gọn, dễ nói khi đang đau họng',
            romaji: 'Arerugii wa nai desu. Dekireba nemuku naranai kusuri ga ii desu.',
            romajiChunked: 'A-re-ru-gii wa nai de-su. · De-ki-re-ba ne-mu-ku na-ra-nai ku-su-ri ga ii de-su.',
            ja: 'アレルギーはないです。できれば眠くならない薬がいいです。',
            kana: 'あれるぎーはないです。できればねむくならないくすりがいいです。',
            vi: 'Tôi không bị dị ứng. Nếu được thì tôi muốn loại thuốc không gây buồn ngủ ạ.',
            pitchHint: "Thêm 'dekireba' (nếu có thể) giúp lời đề nghị mềm mại hơn hẳn."
          },
          {
            id: 'c',
            intentVi: 'Hỏi dược sĩ có dòng thuốc không buồn ngủ không',
            romaji: 'Arerugii wa daijoubu desu. Nemuku naranai kusuri wa arimasu ka?',
            romajiChunked: 'A-re-ru-gii wa dai-jou-bu de-su. · Ne-mu-ku na-ra-nai ku-su-ri wa a-ri-ma-su ka?',
            ja: 'アレルギーは大丈夫です。眠くならない薬はありますか？',
            kana: 'あれるぎーはだいじょうぶです。ねむくならないくすりはありますか？',
            vi: 'Dị ứng thì tôi không sao ạ. Có loại thuốc nào không gây buồn ngủ không chị?',
            pitchHint: 'Nhịp vừa phải, lên giọng nhẹ ở cuối câu hỏi.'
          }
        ]
      },
      {
        id: 'c8-5',
        speaker: 'partner',
        romaji: 'Hai, kochira no sougou kazegusuri nara nemuku narimasen yo. Ichinichi sankai, shokugo ni mizu de nonde kudasai ne.',
        romajiChunked: 'Ha-i, ko-chi-ra no sou-gou ka-ze-gu-su-ri na-ra · ne-mu-ku na-ri-ma-sen yo. · I-chi-ni-chi san-kai, · sho-ku-go ni mi-zu de non-de ku-da-sa-i ne.',
        ja: 'はい、こちらの総合風邪薬なら眠くなりませんよ。1日3回、食後に水で飲んでくださいね。',
        kana: 'はい、こちらのそうごうかぜぐすりならねむくなりませんよ。いちにちさんかい、しょくごにみずでのんでくださいね。',
        vi: 'Vâng, loại thuốc cảm tổng hợp này thì không gây buồn ngủ đâu ạ. Anh/chị nhớ uống với nước ngày 3 lần sau bữa ăn nhé.',
        pitchHint: "Ghi nhớ liều dùng: 'ichinichi sankai' (ngày 3 lần) và 'shokugo' (sau bữa ăn)."
      },
      {
        id: 'c8-6',
        speaker: 'user',
        promptVi: 'Xác nhận lại cách uống (ngày 3 lần sau ăn), chốt mua và cảm ơn:',
        options: [
          {
            id: 'a',
            intentVi: 'Xác nhận rõ liều dùng & chốt lấy hộp thuốc',
            romaji: 'Ichinichi sankai, shokugo desu ne. Jaa, kore o kudasai. Arigatou gozaimasu!',
            romajiChunked: 'I-chi-ni-chi san-kai, sho-ku-go de-su ne. · Jaa, ko-re o ku-da-sa-i. · A-ri-ga-tou go-za-i-ma-su!',
            ja: '1日3回、食後ですね。じゃあ、これをください。ありがとうございます！',
            kana: 'いちにちさんかい、しょくごですね。じゃあ、これをください。ありがとうございます！',
            vi: 'Ngày 3 lần sau bữa ăn đúng không ạ. Vậy cho tôi lấy hộp này nhé. Cảm ơn chị nhiều!',
            pitchHint: 'Nhắc lại liều uống giúp bạn không bao giờ nhầm khi dùng thuốc ngoại.'
          },
          {
            id: 'b',
            intentVi: 'Cảm ơn sự tư vấn tận tình của dược sĩ',
            romaji: 'Shokugo ni sankai desu ne, wakarimashita! Kore o itadakimasu. Tasukarimashita.',
            romajiChunked: 'Sho-ku-go ni san-kai de-su ne, wa-ka-ri-ma-shi-ta! · Ko-re o i-ta-da-ki-ma-su. · Ta-su-ka-ri-ma-shi-ta.',
            ja: '食後に3回ですね、分かりました！これをいただきます。助かりました。',
            kana: 'しょくごにさんかいですね、わかりました！これをいただきます。たすかりました。',
            vi: 'Uống 3 lần sau ăn nhỉ, tôi rõ rồi ạ! Tôi xin lấy hộp này. Cảm ơn chị đã giúp đỡ.',
            pitchHint: "'Kore o itadakimasu' là cách nói lịch thiệp hơn của 'Kore o kudasai' khi mua hàng."
          }
        ]
      },
      {
        id: 'c8-7',
        speaker: 'partner',
        romaji: 'Arigatou gozaimasu. Kyou wa atatakaku shite yukkuri yasunde kudasai ne. Odaiji ni douzo!',
        romajiChunked: 'A-ri-ga-tou go-za-i-ma-su. · Kyou wa a-ta-ta-ka-ku shi-te · yuk-ku-ri ya-sun-de ku-da-sa-i ne. · O-dai-ji ni dou-zo!',
        ja: 'ありがとうございます。今日は暖かくしてゆっくり休んでくださいね。お大事にどうぞ！',
        kana: 'ありがとうございます。きょうはあたたかくしてゆっくりやすんでくださいね。おだいじにどうぞ！',
        vi: 'Cảm ơn quý khách. Hôm nay nhớ giữ ấm cơ thể và nghỉ ngơi thật tốt nhé. Chúc anh/chị mau khỏe ạ!',
        pitchHint: "'Odaiji ni' (Chúc mau khỏe / Hãy giữ gìn sức khỏe) là câu chúc đặc trưng ở bệnh viện và nhà thuốc Nhật."
      }
    ]
  },
  {
    id: 'conv-9',
    title: 'Xin lỗi bạn vì đến muộn',
    levelTag: 'Trung cấp',
    levelOrder: 2,
    partHint: 'Part 4',
    setting: 'Trước cổng ga Shibuya (trễ 10 phút)',
    emoji: '⏰',
    avatarType: 'friend',
    partnerName: 'Yuki',
    tip: "Người Nhật rất coi trọng giờ giấc, nhưng giữa bạn thân với nhau, hãy dùng lối nói thân mật như 'Matasete gomen!' kèm lý do tàu trễ và chủ động mời bạn ly nước ('koohii ogoru yo') để không khí vui vẻ ngay!",
    lines: [
      {
        id: 'c9-1',
        speaker: 'user',
        promptVi: 'Chạy tới xin lỗi Yuki thân mật vì để bạn đợi và giải thích tàu bị trễ:',
        options: [
          {
            id: 'a',
            intentVi: 'Thân mật tự nhiên kiểu bạn thân (khuyên dùng)',
            romaji: 'Yuki, matasete gomen! Densha ga okurechatte...',
            romajiChunked: 'Yu-ki, ma-ta-se-te go-men! · Den-sha ga o-ku-re-chat-te...',
            ja: 'ユキ、待たせてごめん！電車が遅れちゃって…。',
            kana: 'ゆき、またせてごめん！でんしゃがおくれちゃって…。',
            vi: 'Yuki ơi, xin lỗi đã bắt cậu đợi nhé! Tại tàu bị trễ mất...',
            pitchHint: "Mẫu '~chatte' (okurechatte = lỡ trễ mất) thể hiện sự tiếc nuối rất tự nhiên trong văn nói."
          },
          {
            id: 'b',
            intentVi: 'Xin lỗi vì lạc lúc chuyển tàu nên trễ 10 phút',
            romaji: 'Gomen ne, matta? Norikae de mayocchatte, juppun mo okurechatta!',
            romajiChunked: 'Go-men ne, mat-ta? · No-ri-ka-e de ma-yoc-chat-te, · jup-pun mo o-ku-re-chat-ta!',
            ja: 'ごめんね、待った？乗り換えで迷っちゃって、10分も遅れちゃった！',
            kana: 'ごめんね、まった？のりかえでまよっちゃって、じゅっぷんもおくれちゃった！',
            vi: 'Xin lỗi nha, cậu đợi lâu không? Mình bị lạc lúc chuyển tuyến nên trễ mất tận 10 phút!',
            pitchHint: "Lên giọng quan tâm ở 'matta?' (đợi lâu không?)."
          },
          {
            id: 'c',
            intentVi: 'Giải thích tàu dừng đột xuất và rất đông',
            romaji: 'Hontou ni gomen! Densha ga tomatte ite, sugoku konde ita n da.',
            romajiChunked: 'Hon-tou ni go-men! · Den-sha ga to-mat-te i-te, · su-go-ku kon-de i-ta n da.',
            ja: '本当にごめん！電車が止まっていて、すごく混んでいたんだ。',
            kana: 'ほんとうにごめん！でんしゃがとまっていて、すごくこんでいたんだ。',
            vi: 'Thật sự xin lỗi cậu nha! Tàu bị tạm dừng nên đông khủng khiếp luôn.',
            pitchHint: "Đuôi '~n da' dùng để giải thích lý do rất hay gặp khi trò chuyện thân mật."
          }
        ]
      },
      {
        id: 'c9-2',
        speaker: 'partner',
        romaji: 'Zenzen daijoubu da yo! Watashi mo ima tsuita tokoro dakara, ki ni shinaide. Hashitte kita no?',
        romajiChunked: 'Zen-zen dai-jou-bu da yo! · Wa-ta-shi mo i-ma tsui-ta to-ko-ro da-ka-ra, · ki ni shi-nai-de. · Ha-shit-te ki-ta no?',
        ja: '全然大丈夫だよ！私も今着いたところだから、気にしないで。走ってきたの？',
        kana: 'ぜんぜんだいじょうぶだよ！わたしもいまついたところだから、きにしないで。はしってきたの？',
        vi: 'Không sao chút nào đâu! Mình cũng vừa mới tới thôi nên đừng bận tâm nhé. Cậu chạy tới đấy hả?',
        pitchHint: "'Ima tsuita tokoro' = vừa mới tới tức thì; 'ki ni shinaide' = đừng bận tâm nha."
      },
      {
        id: 'c9-3',
        speaker: 'user',
        promptVi: 'Cảm ơn Yuki thông cảm và đề nghị khao bạn cà phê / đồ uống để chuộc lỗi:',
        options: [
          {
            id: 'a',
            intentVi: 'Vui vẻ đề nghị khao cà phê chuộc lỗi',
            romaji: 'Un, sukoshi hashitta! Owabi ni koohii ogoru yo. Nanika nomou!',
            romajiChunked: 'Un, su-ko-shi ha-shit-ta! · O-wa-bi ni koo-hii o-go-ru yo. · Na-ni-ka no-mou!',
            ja: 'うん、少し走った！お詫びにコーヒーおごるよ。何か飲もう！',
            kana: 'うん、すこしはしった！おわびにこーひーおごるよ。なにかのもう！',
            vi: 'Ừa, mình có chạy một xíu! Để chuộc lỗi mình khao cậu cà phê nha. Đi uống gì đó thôi!',
            pitchHint: "'Ogoru yo' (để mình khao) là từ cửa miệng cực kỳ thân thiện giữa bạn bè."
          },
          {
            id: 'b',
            intentVi: 'Dễ thương khen bạn tâm lý & mời nước',
            romaji: 'Yasashii, arigatou! Kyou wa watashi ga dorinku gochisou suru ne.',
            romajiChunked: 'Ya-sa-shii, a-ri-ga-tou! · Kyou wa wa-ta-shi ga do-rin-ku go-chi-sou su-ru ne.',
            ja: '優しい、ありがとう！今日は私がドリンクごちそうするね。',
            kana: 'やさしい、ありがとう！きょうはわたしがどりんくごちそうするね。',
            vi: 'Cậu dễ thương ghê, cảm ơn nha! Hôm nay để mình chiêu đãi cậu đồ uống nhé.',
            pitchHint: "'Gochisou suru' nghe ấm áp và lịch sự hơn một chút so với 'ogoru'."
          },
          {
            id: 'c',
            intentVi: 'Rủ vào quán cà phê gần đó nghỉ chân, mình trả',
            romaji: 'Yokatta! Jaa, chikaku no kafe de sukoshi yasumou. Watashi ga dasu yo!',
            romajiChunked: 'Yo-kat-ta! · Jaa, chi-ka-ku no ka-fe de su-ko-shi ya-su-mou. · Wa-ta-shi ga da-su yo!',
            ja: 'よかった！じゃあ、近くのカフェで少し休もう。私が出すよ！',
            kana: 'よかった！じゃあ、ちかくのかふぇですこしやすもう。わたしがだすよ！',
            vi: 'May quá! Vậy vào quán cà phê gần đây nghỉ chút đi. Để mình trả tiền cho!',
            pitchHint: "'Watashi ga dasu yo' = Phần này để mình trả nhé!"
          }
        ]
      },
      {
        id: 'c9-4',
        speaker: 'partner',
        romaji: 'E, ii no? Yatta, arigatou! Jaa, asoko no atarashii matcha kafe ni itte mitai na.',
        romajiChunked: 'E, ii no? · Yat-ta, a-ri-ga-tou! · Jaa, a-so-ko no a-ta-ra-shii mat-cha ka-fe ni · it-te mi-tai na.',
        ja: 'えっ、いいの？やった、ありがとう！じゃあ、あそこの新しい抹茶カフェに行ってみたいな。',
        kana: 'えっ、いいの？やった、ありがとう！じゃあ、あそこのあたらしいまっちゃかふぇにいってみたいな。',
        vi: 'Ủa, được thật hả? Yay, cảm ơn cậu nha! Vậy mình muốn đi thử quán cà phê matcha mới mở đằng kia kìa.',
        pitchHint: "Ngữ điệu reo vui ở 'E, ii no? Yatta!' rất đặc trưng của giới trẻ Nhật."
      },
      {
        id: 'c9-5',
        speaker: 'user',
        promptVi: 'Hưởng ứng quán matcha Yuki chọn và rủ cùng đi vào ngay:',
        options: [
          {
            id: 'a',
            intentVi: 'Chốt luôn và rủ đi ngay',
            romaji: 'Ii ne, soko ni shiyou! Sassoku ikou!',
            romajiChunked: 'Ii ne, so-ko ni shi-you! · Sas-so-ku i-kou!',
            ja: 'いいね、そこにしよう！さっそく行こう！',
            kana: 'いいね、そこにしよう！さっそくいこう！',
            vi: 'Tuyệt đấy, chọn quán đó đi! Đi ngay thôi nào!',
            pitchHint: "'Soko ni shiyou!' = Quyết định chọn chỗ đó nhé!"
          },
          {
            id: 'b',
            intentVi: 'Khen bánh ngọt ở đó nhìn ngon và rủ đi cùng',
            romaji: 'Matcha kafe ii ne! Keeki mo oishisou da shi, issho ni ikou!',
            romajiChunked: 'Mat-cha ka-fe ii ne! · Kee-ki mo o-i-shi-sou da shi, · is-sho ni i-kou!',
            ja: '抹茶カフェいいね！ケーキも美味しそうだし、一緒に行こう！',
            kana: 'まっちゃかふぇいいね！けーきもおいしそうだし、いっしょにいこう！',
            vi: 'Quán cà phê matcha hay quá! Bánh ngọt nhìn cũng ngon nữa, tụi mình cùng vào thôi!',
            pitchHint: "Nhịp điệu rộn ràng, nhấn vui ở cuối 'ikou!'."
          }
        ]
      },
      {
        id: 'c9-6',
        speaker: 'partner',
        romaji: 'Un, ikou ikou! Saikin hanashitai koto ga ippai aru n da. Tanoshimi!',
        romajiChunked: 'Un, i-kou i-kou! · Sai-kin ha-na-shi-tai ko-to ga ip-pai a-ru n da. · Ta-no-shi-mi!',
        ja: 'うん、行こう行こう！最近話したいことがいっぱいあるんだ。楽しみ！',
        kana: 'うん、いこういこう！さいきんはなしたいことがいっぱいあるんだ。たのしみ！',
        vi: 'Ừa, đi thôi đi thôi! Dạo này mình có bao nhiêu chuyện muốn kể cho cậu nghe luôn. Háo hức ghê!',
        pitchHint: "Lặp từ 'ikou ikou!' tạo cảm giác hào hứng, thân thiết."
      }
    ]
  },
  {
    id: 'conv-10',
    title: 'Rủ bạn đi xem lễ hội pháo hoa cuối tuần',
    levelTag: 'Trung cấp',
    levelOrder: 2,
    partHint: 'Part 3 & 4',
    setting: 'Trò chuyện giờ nghỉ trưa cùng bạn thân người Nhật',
    emoji: '🎆',
    avatarType: 'friend',
    partnerName: 'Kenta',
    tip: "Mẹo rủ bạn Nhật đi chơi siêu tinh tế: luôn hỏi xem họ có rảnh trước ('Konshuu no doyoubi, aiteru?'), sau đó rủ bằng đuôi phủ định '~issho ni ikanai?' (đi cùng không?). Chốt giờ hẹn sớm một chút vì lễ hội pháo hoa mùa hè cực đông!",
    lines: [
      {
        id: 'c10-1',
        speaker: 'user',
        promptVi: 'Hỏi Kenta thứ Bảy tuần này có rảnh không và rủ đi xem pháo hoa sông Sumida:',
        options: [
          {
            id: 'a',
            intentVi: 'Hỏi lịch trống rồi rủ tự nhiên (chuẩn bản xứ)',
            romaji: 'Kenta, konshuu no doyoubi aiteru? Sumidagawa no hanabi taikai ni issho ni ikanai?',
            romajiChunked: 'Ken-ta, kon-shuu no do-you-bi ai-te-ru? · Su-mi-da-ga-wa no ha-na-bi tai-kai ni · is-sho ni i-ka-nai?',
            ja: 'ケンタ、今週の土曜日空いてる？隅田川の花火大会に一緒に行かない？',
            kana: 'けんた、こんしゅうのどようびあいてる？すみだがわのはなびたいかいにいっしょにいかない？',
            vi: 'Kenta ơi, thứ Bảy tuần này cậu rảnh không? Đi xem lễ hội pháo hoa sông Sumida cùng mình không?',
            pitchHint: "Lên giọng tự nhiên ở 'aiteru?' và 'ikanai?'."
          },
          {
            id: 'b',
            intentVi: 'Hỏi kế hoạch cuối tuần & rủ sôi nổi',
            romaji: 'Konshuu no doyoubi, yotei aru? Yokattara Sumidagawa no hanabi o mi ni ikou yo!',
            romajiChunked: 'Kon-shuu no do-you-bi, yo-tei a-ru? · Yo-kat-ta-ra Su-mi-da-ga-wa no ha-na-bi o · mi ni i-kou yo!',
            ja: '今週の土曜日、予定ある？よかったら隅田川の花火を見に行こうよ！',
            kana: 'こんしゅうのどようび、よていある？よかったらすみだがわのはなびをみにいこうよ！',
            vi: 'Thứ Bảy tuần này cậu có lịch gì chưa? Nếu rảnh thì tụi mình đi xem pháo hoa sông Sumida đi!',
            pitchHint: "Thêm 'yokattara' (nếu tiện / nếu cậu thích) giúp lời rủ rất lịch thiệp."
          },
          {
            id: 'c',
            intentVi: 'Hỏi tối thứ Bảy có rảnh không',
            romaji: 'Doyoubi no yoru wa hima? Sumidagawa de hanabi taikai ga aru kara, issho ni dou kana?',
            romajiChunked: 'Do-you-bi no yo-ru wa hi-ma? · Su-mi-da-ga-wa de ha-na-bi tai-kai ga a-ru ka-ra, · is-sho ni dou ka-na?',
            ja: '土曜日の夜は暇？隅田川で花火大会があるから、一緒にどうかな？',
            kana: 'どようびのよるはひま？すみだがわではなびたいかいがあるから、いっしょにどうかな？',
            vi: 'Tối thứ Bảy cậu có rảnh không? Ở sông Sumida có lễ hội pháo hoa đấy, đi cùng nhau thấy sao?',
            pitchHint: "'Issho ni dou kana?' = Đi cùng nhau cậu thấy thế nào?"
          }
        ]
      },
      {
        id: 'c10-2',
        speaker: 'partner',
        romaji: 'Doyoubi? Aiteru yo! Sumidagawa no hanabi, metcha ikitai! Nanji ni doko de machiawase suru?',
        romajiChunked: 'Do-you-bi? Ai-te-ru yo! · Su-mi-da-ga-wa no ha-na-bi, met-cha i-ki-tai! · Nan-ji ni do-ko de ma-chi-a-wa-se su-ru?',
        ja: '土曜日？空いてるよ！隅田川の花火、めっちゃ行きたい！何時にどこで待ち合わせする？',
        kana: 'どようび？あいてるよ！すみだがわのはなび、めっちゃいきたい！なんじにどこでまちあわせする？',
        vi: 'Thứ Bảy hả? Mình rảnh đấy! Pháo hoa sông Sumida mình cực kỳ muốn đi luôn! Mấy giờ hẹn nhau ở đâu nhỉ?',
        pitchHint: "'Machiawase' = điểm hẹn / hẹn gặp nhau; 'metcha' = cực kỳ (khẩu ngữ giới trẻ)."
      },
      {
        id: 'c10-3',
        speaker: 'user',
        promptVi: 'Đề xuất hẹn lúc 5 giờ chiều trước nhà ga Asakusa:',
        options: [
          {
            id: 'a',
            intentVi: 'Đề xuất 5 giờ chiều trước ga Asakusa để đi sớm',
            romaji: 'Yuugata no goji ni Asakusa-eki no mae wa dou? Hito ga ooi kara hayame ni ikou!',
            romajiChunked: 'Yuu-ga-ta no go-ji ni · A-sa-ku-sa-e-ki no ma-e wa dou? · Hi-to ga oo-i ka-ra ha-ya-me ni i-kou!',
            ja: '夕方の5時に浅草駅の前はどう？人が多いから早めに行こう！',
            kana: 'ゆうがたのごじにあさくさえきのまえはどう？ひとがおおいからはやめにいこう！',
            vi: '5 giờ chiều ở trước ga Asakusa thấy sao? Vì đông người lắm nên mình đi sớm chút nha!',
            pitchHint: "Nhấn rõ giờ 'go-ji' và địa điểm 'Asakusa-eki no mae'."
          },
          {
            id: 'b',
            intentVi: 'Chốt giờ hẹn ngắn gọn, dễ nhớ',
            romaji: 'Goji ni Asakusa-eki no mae de machiawase shiyou! Daijoubu?',
            romajiChunked: 'Go-ji ni A-sa-ku-sa-e-ki no ma-e de · ma-chi-a-wa-se shi-you! · Dai-jou-bu?',
            ja: '5時に浅草駅の前で待ち合わせしよう！大丈夫？',
            kana: 'ごじにあさくさえきのまえでまちあわせしよう！だいじょうぶ？',
            vi: 'Mình hẹn nhau lúc 5 giờ trước cửa ga Asakusa nhé! Cậu thấy ổn không?',
            pitchHint: "Hỏi nhẹ 'Daijoubu?' ở cuối câu để tôn trọng lịch của bạn."
          }
        ]
      },
      {
        id: 'c10-4',
        speaker: 'partner',
        romaji: 'Goji ni Asakusa-eki no mae ne, ryoukai! Bashotori mo shiyou. Nomimono toka yakisoba mo katte ikou ka?',
        romajiChunked: 'Go-ji ni A-sa-ku-sa-e-ki no ma-e ne, ryou-kai! · Ba-sho-to-ri mo shi-you. · No-mi-mo-no to-ka ya-ki-so-ba mo kat-te i-kou ka?',
        ja: '5時に浅草駅の前ね、了解！場所取りもしよう。飲み物とか焼きそばも買っていこうか？',
        kana: 'ごじにあさくさえきのまえね、りょうかい！ばしょとりもしよう。のみものとかやきそばもかっていこうか？',
        vi: '5 giờ trước ga Asakusa nhé, rõ luôn! Tụi mình giữ chỗ ngồi đẹp nữa. Hay mua thêm đồ uống với mì xào yakisoba mang theo nhỉ?',
        pitchHint: "'Ryoukai!' = Rõ rồi / Chốt luôn!; 'bashotori' = trải bạt giữ chỗ xem pháo hoa."
      },
      {
        id: 'c10-5',
        speaker: 'user',
        promptVi: 'Hào hứng đồng ý mua đồ ăn uống và bày tỏ sự mong chờ:',
        options: [
          {
            id: 'a',
            intentVi: 'Xung phong mang bạt ngồi & bày tỏ háo hức',
            romaji: 'Sore saikou da ne! Watashi wa shiito o motte iku yo. Sugoku tanoshimi!',
            romajiChunked: 'So-re sai-kou da ne! · Wa-ta-shi wa shii-to o mot-te i-ku yo. · Su-go-ku ta-no-shi-mi!',
            ja: 'それ最高だね！私はシートを持って行くよ。すごく楽しみ！',
            kana: 'それさいこうだね！わたしはしーとをもっていくよ。すごくたのしみ！',
            vi: 'Ý đó đỉnh quá! Để mình mang tấm bạt trải ngồi theo nha. Háo hức quá đi!',
            pitchHint: "Bật cảm xúc tươi vui ở 'Sore saikou da ne!' và 'Sugoku tanoshimi!'."
          },
          {
            id: 'b',
            intentVi: 'Hào hứng rủ mua đồ ở quầy lễ hội (yatai)',
            romaji: 'Ii ne, yatai de kau no mo tanoshisou! Doyoubi ga machidooshii na, tanoshimi!',
            romajiChunked: 'Ii ne, ya-tai de ka-u no mo ta-no-shi-sou! · Do-you-bi ga ma-chi-doo-shii na, ta-no-shi-mi!',
            ja: 'いいね、屋台で買うのも楽しそう！土曜日が待ち遠しいな、楽しみ！',
            kana: 'いいね、やたいでかうのもたのしそう！どようびがまちどおしいな、たのしみ！',
            vi: 'Tuyệt đấy, mua đồ ăn ở các quầy lễ hội chắc vui lắm! Mong tới thứ Bảy quá, háo hức ghê!',
            pitchHint: "'Machidooshii' = nôn nao mong ngóng đến ngày hẹn."
          },
          {
            id: 'c',
            intentVi: 'Đồng tình ngắn gọn, năng lượng cao',
            romaji: 'Sansei! Tsumetai nomimono mo katte ikou. Metcha tanoshimi da ne!',
            romajiChunked: 'San-sei! · Tsu-me-tai no-mi-mo-no mo kat-te i-kou. · Met-cha ta-no-shi-mi da ne!',
            ja: '賛成！冷たい飲み物も買っていこう。めっちゃ楽しみだね！',
            kana: 'さんせい！つめたいのみものもかっていこう。めっちゃたのしみだね！',
            vi: 'Tán thành luôn! Mua thêm cả nước mát mang đi nhé. Hóng quá đi mất!',
            pitchHint: "Nhấn gọn chữ 'Sansei!' (Tán thành!) ở đầu câu."
          }
        ]
      },
      {
        id: 'c10-6',
        speaker: 'partner',
        romaji: 'Yoshi, kimari da ne! Hareru to ii na. Jaa, mata doyoubi ni ne!',
        romajiChunked: 'Yo-shi, ki-ma-ri da ne! · Ha-re-ru to ii na. · Jaa, ma-ta do-you-bi ni ne!',
        ja: 'よし、決まりだね！晴れるといいな。じゃあ、また土曜日にね！',
        kana: 'よし、きまりだね！はれるといいな。じゃあ、またどようびにね！',
        vi: 'Ngon lành, chốt vậy nha! Mong là hôm đó trời quang tạnh ráo. Vậy hẹn gặp lại cậu thứ Bảy nhé!',
        pitchHint: "'Mata doyoubi ni ne!' = Hẹn gặp lại vào thứ Bảy nhé!"
      }
    ]
  },
  {
    id: 'conv-11',
    title: 'Báo thất lạc ví ở đồn cảnh sát (Koban)',
    levelTag: 'Trung cấp',
    levelOrder: 2,
    partHint: 'Part 2 & 3',
    setting: 'Đồn cảnh sát nhỏ (Koban) cạnh nhà ga',
    emoji: '🚓',
    avatarType: 'clerk',
    partnerName: 'Cảnh sát Daiki',
    tip: "Khi mất đồ ở Nhật, hãy ghé ngay Koban (交番 - bốt cảnh sát cạnh nhà ga) để làm 'ishitsutodoke' (đơn báo mất đồ). Hãy chuẩn bị nói rõ thời điểm, địa điểm, màu sắc ví và thẻ cư trú 'zairyuu kaado' bên trong nhé!",
    lines: [
      {
        id: 'c11-1',
        speaker: 'user',
        promptVi: 'Bước vào đồn cảnh sát Koban và trình báo việc bạn bị mất ví:',
        options: [
          {
            id: 'a',
            intentVi: 'Lịch sự báo mất ví và nhờ hỗ trợ (khuyên dùng)',
            romaji: 'Sumimasen, saifu o nakushite shimaimashita. Tasukete itadakemasu ka?',
            romajiChunked: 'Su-mi-ma-sen, · sai-fu o na-ku-shi-te shi-mai-ma-shi-ta. · Ta-su-ke-te i-ta-da-ke-ma-su ka?',
            ja: 'すみません、財布をなくしてしまいました。助けていただけますか？',
            kana: 'すみません、さいふをなくしてしまいました。たすけていただけますか？',
            vi: 'Xin lỗi anh, tôi lỡ làm mất ví mất rồi ạ. Anh có thể giúp tôi được không?',
            pitchHint: "Mẫu '~te shimaimashita' diễn tả sự cố lỡ xảy ra ngoài ý muốn rất chuẩn xác."
          },
          {
            id: 'b',
            intentVi: 'Ngắn gọn, dễ nói ngay khi đang hoảng',
            romaji: 'Ano, sumimasen! Saifu o nakushimashita.',
            romajiChunked: 'A-no, su-mi-ma-sen! · Sai-fu o na-ku-shi-ma-shi-ta.',
            ja: 'あの、すみません！財布をなくしました。',
            kana: 'あの、すみません！さいふをなくしました。',
            vi: 'Dạ xin lỗi anh! Tôi bị mất ví rồi ạ.',
            pitchHint: "Chỉ cần nói rõ 3 từ 'Saifu o nakushimashita' là cảnh sát hiểu ngay tình huống."
          },
          {
            id: 'c',
            intentVi: 'Hỏi xem có ai nhặt được mang tới nộp chưa',
            romaji: 'Sumimasen, saifu o otoshita no desu ga, todokede wa arimasu ka?',
            romajiChunked: 'Su-mi-ma-sen, · sai-fu o o-to-shi-ta no de-su ga, · to-do-ke-de wa a-ri-ma-su ka?',
            ja: 'すみません、財布を落としたのですが、届け出はありますか？',
            kana: 'すみません、さいふをおとしたのですが、とどけではありますか？',
            vi: 'Xin lỗi, tôi đánh rơi ví, không biết đã có ai nhặt được mang tới nộp chưa ạ?',
            pitchHint: "'Otoshita' = làm rơi; 'todokede' = việc trình báo / nộp đồ nhặt được."
          }
        ]
      },
      {
        id: 'c11-2',
        speaker: 'partner',
        romaji: 'Ochitsuite kudasai ne, issho ni sagashimashou. Itsu, dono atari de nakushimashita ka?',
        romajiChunked: 'O-chi-tsui-te ku-da-sa-i ne, · is-sho ni sa-ga-shi-ma-shou. · I-tsu, do-no a-ta-ri de na-ku-shi-ma-shi-ta ka?',
        ja: '落ち着いてくださいね、一緒に探しましょう。いつ、どのあたりでなくしましたか？',
        kana: 'おちついてくださいね、いっしょにさがしましょう。いつ、どのあたりでなくしましたか？',
        vi: 'Anh/chị cứ bình tĩnh nhé, chúng ta cùng tìm nào. Mình làm mất lúc nào và ở khoảng khu vực nào ạ?',
        pitchHint: "Nghe hai câu hỏi chính: 'itsu' (khi nào) và 'dono atari' (khoảng khu vực nào)."
      },
      {
        id: 'c11-3',
        speaker: 'user',
        promptVi: 'Báo lại bạn bị mất khoảng 30 phút trước ở gần ga tàu / công viên:',
        options: [
          {
            id: 'a',
            intentVi: 'Nêu rõ 30 phút trước ở công viên gần ga',
            romaji: 'Sanjuppun kurai mae ni, eki no chikaku no kouen de nakushita to omoimasu.',
            romajiChunked: 'San-jup-pun ku-rai ma-e ni, · e-ki no chi-ka-ku no kou-en de · na-ku-shi-ta to o-mo-i-ma-su.',
            ja: '30分くらい前に、駅の近くの公園でなくしたと思います。',
            kana: 'さんじゅっぷんくらいまえに、えきのちかくのこうえんでなくしたとおもいます。',
            vi: 'Tôi nghĩ là mình làm mất khoảng 30 phút trước ở công viên gần nhà ga ạ.',
            pitchHint: "Đọc rõ âm gấp 'san-jup-pun' (30 phút) và 'to omoimasu' (tôi nghĩ là)."
          },
          {
            id: 'b',
            intentVi: 'Nghi rơi trên tàu hoặc công viên trước ga',
            romaji: 'Sanjuppun mae goro, densha ka ekimae no kouen de otoshimashita.',
            romajiChunked: 'San-jup-pun ma-e go-ro, · den-sha ka e-ki-ma-e no kou-en de · o-to-shi-ma-shi-ta.',
            ja: '30分前ごろ、電車か駅前の公園で落としました。',
            kana: 'さんじゅっぷんまえごろ、でんしゃかえきまえのこうえんでおとしました。',
            vi: 'Tầm 30 phút trước, tôi đánh rơi trên tàu hoặc ở công viên trước cửa ga ạ.',
            pitchHint: "Dùng 'A ka B' (densha ka kouen = tàu hoặc công viên) khi bạn chưa chắc chắn vị trí."
          }
        ]
      },
      {
        id: 'c11-4',
        speaker: 'partner',
        romaji: 'Eki no chikaku no kouen desu ne. Donna iro ya katachi no saifu desu ka? Naka ni wa nani ga haitte imasu ka?',
        romajiChunked: 'E-ki no chi-ka-ku no kou-en de-su ne. · Don-na i-ro ya ka-ta-chi no sai-fu de-su ka? · Na-ka ni wa na-ni ga hait-te i-ma-su ka?',
        ja: '駅の近くの公園ですね。どんな色や形の財布ですか？中には何が入っていますか？',
        kana: 'えきのちかくのこうえんですね。どんないろやかたちのさいふですか？なかにはなにがはいっていますか？',
        vi: 'Ở công viên gần nhà ga đúng không ạ. Chiếc ví có màu sắc và hình dáng thế nào? Bên trong có những gì ạ?',
        pitchHint: "Từ khóa cần bắt: 'iro' (màu sắc), 'katachi' (hình dáng), 'naka ni wa' (ở bên trong)."
      },
      {
        id: 'c11-5',
        speaker: 'user',
        promptVi: 'Mô tả ví màu đen, bên trong có thẻ cư trú (Zairyuu kaado) và tiền mặt:',
        options: [
          {
            id: 'a',
            intentVi: 'Mô tả rõ ví đen nhỏ, có thẻ cư trú & tiền mặt',
            romaji: 'Kuroi chiisai saifu desu. Naka ni zairyuu kaado to genkin ga haitte imasu.',
            romajiChunked: 'Ku-ro-i chii-sai sai-fu de-su. · Na-ka ni zai-ryuu kaa-do to · gen-kin ga hait-te i-ma-su.',
            ja: '黒い小さい財布です。中に在留カードと現金が入っています。',
            kana: 'くろいちいさいさいふです。なかにざいりゅうかーどとげんきんがはいっています。',
            vi: 'Đó là chiếc ví nhỏ màu đen ạ. Bên trong có thẻ cư trú và tiền mặt.',
            pitchHint: "Phát âm thật rõ 'zairyuu kaado' (thẻ cư trú) và 'genkin' (tiền mặt)."
          },
          {
            id: 'b',
            intentVi: 'Mô tả ví da đen kèm số tiền ước chừng',
            romaji: 'Kuro no kawa no saifu desu. Zairyuu kaado to gosen-en kurai haitte imasu.',
            romajiChunked: 'Ku-ro no ka-wa no sai-fu de-su. · Zai-ryuu kaa-do to go-sen-en ku-rai hait-te i-ma-su.',
            ja: '黒の革の財布です。在留カードと5000円くらい入っています。',
            kana: 'くろのかわのさいふです。ざいりゅうかーどとごせんえんくらいはいっています。',
            vi: 'Là ví da màu đen ạ. Bên trong có thẻ cư trú và khoảng 5.000 yên.',
            pitchHint: "'Kawa no saifu' = ví bằng da; 'gosen-en kurai' = khoảng 5.000 yên."
          },
          {
            id: 'c',
            intentVi: 'Liệt kê thẻ cư trú, thẻ ngân hàng và ít tiền',
            romaji: 'Kuroi saifu de, zairyuu kaado to ginkou no kaado, sukoshi okane ga arimasu.',
            romajiChunked: 'Ku-ro-i sai-fu de, · zai-ryuu kaa-do to gin-kou no kaa-do, · su-ko-shi o-ka-ne ga a-ri-ma-su.',
            ja: '黒い財布で、在留カードと銀行のカード、少しお金があります。',
            kana: 'くろいさいふで、ざいりゅうかーどとぎんこうのかーど、すこしおかねがあります。',
            vi: 'Là ví màu đen, có thẻ cư trú, thẻ ngân hàng và một ít tiền ạ.',
            pitchHint: 'Nghỉ nhịp ngắn giữa từng món đồ để cảnh sát kịp ghi chép.'
          }
        ]
      },
      {
        id: 'c11-6',
        speaker: 'partner',
        romaji: 'Mada koko ni wa todoite imasen ga, ishitsutodoke o dashimashou. Kochira no youshi ni onamae to denwa bangou o kaite kudasai.',
        romajiChunked: 'Ma-da ko-ko ni wa to-doi-te i-ma-sen ga, · i-shi-tsu-to-do-ke o da-shi-ma-shou. · Ko-chi-ra no you-shi ni · o-na-ma-e to den-wa ban-gou o kai-te ku-da-sa-i.',
        ja: 'まだここには届いていませんが、遺失届を出しましょう。こちらの用紙にお名前と電話番号を書いてください。',
        kana: 'まだここにはとどいていませんが、いしつとどけをだしましょう。こちらのようしにおなまえとでんわばんごうをかいてください。',
        vi: 'Hiện chưa có ai nộp về đây, nhưng chúng ta làm tờ khai mất đồ nhé. Xin anh/chị ghi họ tên và số điện thoại vào mẫu giấy này ạ.',
        pitchHint: "'Ishitsutodoke' = tờ khai báo thất lạc tài sản; 'denwa bangou' = số điện thoại."
      },
      {
        id: 'c11-7',
        speaker: 'user',
        promptVi: 'Đồng ý điền thông tin liên lạc và chân thành cảm ơn anh cảnh sát:',
        options: [
          {
            id: 'a',
            intentVi: 'Đồng ý viết ngay & cảm ơn sự tận tình',
            romaji: 'Hai, ima kakimasu! Goshinsetsu ni hontou ni arigatou gozaimasu.',
            romajiChunked: 'Ha-i, i-ma ka-ki-ma-su! · Go-shin-se-tsu ni · hon-tou ni a-ri-ga-tou go-za-i-ma-su.',
            ja: 'はい、今書きます！ご親切に本当にありがとうございます。',
            kana: 'はい、いまかきます！ごしんせつにほんとうにありがとうございます。',
            vi: 'Vâng, tôi viết ngay đây ạ! Thật sự cảm ơn anh đã giúp đỡ rất tận tình.',
            pitchHint: "'Goshinsetsu ni arigatou gozaimasu' là lời cảm ơn cực kỳ trang trọng và ấm lòng."
          },
          {
            id: 'b',
            intentVi: 'Nhờ liên lạc khi tìm thấy & cảm ơn',
            romaji: 'Wakarimashita. Mitsukattara renraku o onegaishimasu. Hontou ni tasukarimashita!',
            romajiChunked: 'Wa-ka-ri-ma-shi-ta. · Mi-tsu-kat-ta-ra ren-ra-ku o o-ne-gai-shi-ma-su. · Hon-tou ni ta-su-ka-ri-ma-shi-ta!',
            ja: '分かりました。見つかったら連絡をお願いします。本当に助かりました！',
            kana: 'わかりました。みつかったられんらくをおねがいします。ほんとうにたすかりました！',
            vi: 'Vâng tôi rõ rồi ạ. Nếu tìm thấy xin hãy liên lạc giúp tôi nhé. Thật sự may quá có anh giúp!',
            pitchHint: "'Mitsukattara' = nếu/khi tìm thấy; giọng nhẹ nhõm và biết ơn."
          }
        ]
      }
    ]
  },
  {
    id: 'conv-12',
    title: 'Đổi món bị mang nhầm ở nhà hàng',
    levelTag: 'Trung cấp',
    levelOrder: 2,
    partHint: 'Part 2 & 4',
    setting: 'Quán ăn gia đình buổi tối',
    emoji: '🍛',
    avatarType: 'chef',
    partnerName: 'Phục vụ Rina',
    tip: "Ở nhà hàng Nhật, khi bị mang nhầm món, hãy tránh chạm đũa vào đĩa và mở lời thật nhẹ bằng 'Sumimasen, chuumon to chigau mitai desu ga...' (Xin lỗi, hình như khác món tôi gọi...). Nhân viên sẽ đổi mới ngay lập tức với thái độ cực kỳ trân trọng!",
    lines: [
      {
        id: 'c12-1',
        speaker: 'partner',
        romaji: 'Omatase itashimashita! Karakuchi biifu karee de gozaimasu. Goyukkuri douzo!',
        romajiChunked: 'O-ma-ta-se i-ta-shi-ma-shi-ta! · Ka-ra-ku-chi bii-fu ka-ree de go-za-i-ma-su. · Go-yuk-ku-ri dou-zo!',
        ja: 'お待たせいたしました！辛口ビーフカレーでございます。ごゆっくりどうぞ！',
        kana: 'おまたせいたしました！からくちびーふかれーでございます。ごゆっくりどうぞ！',
        vi: 'Xin lỗi đã để quý khách chờ ạ! Đây là món cà ri bò vị cay của quý khách. Chúc quý khách dùng bữa ngon miệng!',
        pitchHint: "Nghe kỹ tên món nhân viên đọc: 'karakuchi biifu karee' (cà ri bò cay)."
      },
      {
        id: 'c12-2',
        speaker: 'user',
        promptVi: 'Lịch sự báo với nhân viên rằng món mang ra khác với món bạn đã gọi:',
        options: [
          {
            id: 'a',
            intentVi: 'Mềm mỏng chuẩn phong cách Nhật (khuyên dùng)',
            romaji: 'Ano, sumimasen. Kore, chuumon to chigau mitai desu ga...',
            romajiChunked: 'A-no, su-mi-ma-sen. · Ko-re, chuu-mon to chi-ga-u mi-tai de-su ga...',
            ja: 'あの、すみません。これ、注文と違うみたいですが…。',
            kana: 'あの、すみません。これ、ちゅうもんとちがうみたいですが…。',
            vi: 'À xin lỗi bạn ơi. Món này hình như khác với món tôi gọi thì phải...',
            pitchHint: "Thêm 'mitai desu ga...' và bỏ lửng nhẹ cuối câu giúp lời góp ý cực kỳ tinh tế."
          },
          {
            id: 'b',
            intentVi: 'Lịch sự nhờ kiểm tra lại món đã gọi',
            romaji: 'Sumimasen, chuumon shita mono to chigaimasu. Kakunin shite itadakemasu ka?',
            romajiChunked: 'Su-mi-ma-sen, · chuu-mon shi-ta mo-no to chi-ga-i-ma-su. · Ka-ku-nin shi-te i-ta-da-ke-ma-su ka?',
            ja: 'すみません、注文したものと違います。確認していただけますか？',
            kana: 'すみません、ちゅうもんしたものとちがいます。かくにんしていただけますか？',
            vi: 'Xin lỗi, món này khác với món tôi đã đặt ạ. Bạn kiểm tra lại giúp tôi được không?',
            pitchHint: "Giữ giọng điềm đạm, nhấn nhẹ 'chuumon shita mono' (món đã gọi)."
          },
          {
            id: 'c',
            intentVi: 'Nhẹ nhàng báo mình không gọi cà ri bò',
            romaji: 'Sumimasen, biifu karee wa tanonde inai no desu ga...',
            romajiChunked: 'Su-mi-ma-sen, · bii-fu ka-ree wa ta-non-de i-nai no de-su ga...',
            ja: 'すみません、ビーフカレーは頼んでいないのですが…。',
            kana: 'すみません、びーふかれーはたのんでいないのですが…。',
            vi: 'Xin lỗi bạn, tôi không có gọi món cà ri bò ạ...',
            pitchHint: "'Tanonde inai' = tôi không gọi (từ động từ tanomu = gọi món/nhờ)."
          }
        ]
      },
      {
        id: 'c12-3',
        speaker: 'partner',
        romaji: 'Taihen moushiwake gozaimasen! Sugu denpyou o kakunin itashimasu. Gochuumon wa nan deshita deshou ka?',
        romajiChunked: 'Tai-hen mou-shi-wa-ke go-za-i-ma-sen! · Su-gu den-pyou o ka-ku-nin i-ta-shi-ma-su. · Go-chuu-mon wa nan de-shi-ta de-shou ka?',
        ja: '大変申し訳ございません！すぐ伝票を確認いたします。ご注文は何でしたでしょうか？',
        kana: 'たいへんもうしわけございません！すぐでんぴょうをかくにんいたします。ごちゅうもんはなんでしたでしょうか？',
        vi: 'Thành thật vô cùng xin lỗi quý khách! Để em kiểm tra phiếu gọi món ngay ạ. Món quý khách đã gọi là gì thế ạ?',
        pitchHint: "Kính ngữ nhà hàng: 'denpyou' (phiếu order) và 'gochuumon wa nan deshita deshou ka?' (quý khách đã gọi món gì ạ?)."
      },
      {
        id: 'c12-4',
        speaker: 'user',
        promptVi: 'Giải thích rõ bạn đã gọi món cà ri gà loại không cay (vị ngọt - amakuchi):',
        options: [
          {
            id: 'a',
            intentVi: 'Nêu rõ cà ri gà không cay & giải thích không ăn được cay',
            romaji: 'Amakuchi no chikin karee o onegai shimashita. Karai no ga nigate na node...',
            romajiChunked: 'A-ma-ku-chi no chi-kin ka-ree o o-ne-gai shi-ma-shi-ta. · Ka-ra-i no ga ni-ga-te na no-de...',
            ja: '甘口のチキンカレーをお願いしました。辛いのが苦手なので…。',
            kana: 'あまくちのちきんかれーをおねがいしました。からいのがにがてなので…。',
            vi: 'Tôi đã gọi cà ri gà loại không cay ạ. Vì tôi không ăn được đồ cay...',
            pitchHint: "'Amakuchi' (vị dịu/không cay) trái ngược với 'karakuchi' (vị cay)."
          },
          {
            id: 'b',
            intentVi: 'Ngắn gọn, rõ ràng đúng món',
            romaji: 'Karaku nai chikin karee o chuumon shimashita.',
            romajiChunked: 'Ka-ra-ku nai chi-kin ka-ree o · chuu-mon shi-ma-shi-ta.',
            ja: '辛くないチキンカレーを注文しました。',
            kana: 'からくないちきんかれーをちゅうもんしました。',
            vi: 'Tôi đã gọi món cà ri gà không cay ạ.',
            pitchHint: "Nhấn rõ 'karaku nai' (không cay) và 'chikin karee' (cà ri gà)."
          },
          {
            id: 'c',
            intentVi: 'Nhắc lại tên món lịch sự bằng cấu trúc nhấn mạnh',
            romaji: 'Watashi ga tanonda no wa, chikin karee no amakuchi desu.',
            romajiChunked: 'Wa-ta-shi ga ta-non-da no wa, · chi-kin ka-ree no a-ma-ku-chi de-su.',
            ja: '私が頼んだのは、チキンカレーの甘口です。',
            kana: 'わたしがたのんだのは、ちきんかれーのあまくちです。',
            vi: 'Món mà tôi đã gọi là cà ri gà loại không cay ạ.',
            pitchHint: "Mẫu 'Watashi ga tanonda no wa...' giúp nhấn mạnh rõ món mình đã chọn."
          }
        ]
      },
      {
        id: 'c12-5',
        speaker: 'partner',
        romaji: 'Amakuchi no chikin karee desu ne, watashi no misu desu. Sanpun de sugu ni atarashii mono o omochi itashimasu!',
        romajiChunked: 'A-ma-ku-chi no chi-kin ka-ree de-su ne, · wa-ta-shi no mi-su de-su. · San-pun de su-gu ni a-ta-ra-shii mo-no o · o-mo-chi i-ta-shi-ma-su!',
        ja: '甘口のチキンカレーですね、私のミスです。3分ですぐに新しいものをお持ちいたします！',
        kana: 'あまくちのちきんかれーですね、わたしのみすです。さんぷんですぐにあたらしいものをおもちいたします！',
        vi: 'Dạ là cà ri gà không cay đúng không ạ, lỗi của em rồi. Chỉ 3 phút thôi em sẽ mang ngay phần mới ra cho quý khách ạ!',
        pitchHint: "'Omochi itashimasu' là khiêm nhường ngữ của 'motte kimasu' (mang ra cho quý khách)."
      },
      {
        id: 'c12-6',
        speaker: 'user',
        promptVi: 'Đáp lại nhã nhặn để nhân viên đỡ ngại và nhờ đổi món giúp:',
        options: [
          {
            id: 'a',
            intentVi: 'Nhã nhặn, lịch sự (chuẩn giao tiếp Nhật)',
            romaji: 'Daijoubu desu yo, yoroshiku onegaishimasu.',
            romajiChunked: 'Dai-jou-bu de-su yo, · yo-ro-shi-ku o-ne-gai-shi-ma-su.',
            ja: '大丈夫ですよ、よろしくお願いします。',
            kana: 'だいじょうぶですよ、よろしくおねがいします。',
            vi: 'Không sao đâu ạ, nhờ bạn mang giúp tôi nhé.',
            pitchHint: "Thêm 'yo' nhẹ nhàng sau 'Daijoubu desu' giúp nhân viên bớt căng thẳng ngay."
          },
          {
            id: 'b',
            intentVi: 'Thông cảm ấm áp vì thấy quán đang đông',
            romaji: 'Zenzen daijoubu desu! Isogashii tokoro sumimasen, onegaishimasu.',
            romajiChunked: 'Zen-zen dai-jou-bu de-su! · I-so-ga-shii to-ko-ro su-mi-ma-sen, · o-ne-gai-shi-ma-su.',
            ja: '全然大丈夫です！忙しいところすみません、お願いします。',
            kana: 'ぜんぜんだいじょうぶです！いそがしいところすみません、おねがいします。',
            vi: 'Hoàn toàn không sao đâu ạ! Xin lỗi làm phiền lúc quán đang bận nhé, nhờ bạn giúp tôi.',
            pitchHint: "'Isogashii tokoro sumimasen' (xin lỗi lúc bạn đang bận) là câu nói cực kỳ ghi điểm ở Nhật."
          },
          {
            id: 'c',
            intentVi: 'Ngắn gọn, thân thiện cảm ơn trước',
            romaji: 'Hai, daijoubu desu. Onegaishimasu, arigatou gozaimasu!',
            romajiChunked: 'Ha-i, dai-jou-bu de-su. · O-ne-gai-shi-ma-su, a-ri-ga-tou go-za-i-ma-su!',
            ja: 'はい、大丈夫です。お願いします、ありがとうございます！',
            kana: 'はい、だいじょうぶです。おねがいします、ありがとうございます！',
            vi: 'Vâng, không sao đâu ạ. Nhờ bạn nhé, cảm ơn nhiều ạ!',
            pitchHint: 'Mỉm cười nhẹ khi kết câu, kết thúc tình huống thật vui vẻ.'
          }
        ]
      }
    ]
  }
];
