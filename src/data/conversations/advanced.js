export const ADVANCED_CONVERSATIONS = [
  {
    id: 'conv-13',
    title: 'Giới thiệu bản thân trong nhóm dự án mới',
    levelTag: 'Nâng cao',
    levelOrder: 3,
    partHint: 'Part 3 & 5',
    setting: 'Buổi họp kick-off dự án đầu tuần tại văn phòng Tokyo',
    emoji: '🤝',
    avatarType: 'boss',
    partnerName: 'Trưởng nhóm Saito',
    tip: "Khi chào nhóm mới trong công ty Nhật, hãy nói gọn 3 ý: xuất thân/vai trò, điểm mạnh hoặc kinh nghiệm, và lời cam kết phối hợp ('Yoroshiku onegaishimasu').",
    lines: [
      {
        id: 'c13-1',
        speaker: 'partner',
        romaji: 'Minasan, kyou kara chiimu ni sanka suru Minh-san desu. Jikoshoukai o onegaishimasu.',
        romajiChunked: 'Mi-na-san, kyou ka-ra chii-mu ni san-ka su-ru Min-san de-su. · Ji-ko-shou-kai o o-ne-gai-shi-ma-su.',
        ja: '皆さん、今日からチームに参加するミンさんです。自己紹介をお願いします。',
        kana: 'みなさん、きょうからちーむにさんかするみんさんです。じこしょうかいをおねがいします。',
        vi: 'Mọi người ơi, đây là bạn Minh sẽ gia nhập nhóm từ hôm nay. Mời bạn tự giới thiệu nhé.',
        pitchHint: "'Jikoshoukai' = tự giới thiệu bản thân."
      },
      {
        id: 'c13-2',
        speaker: 'user',
        promptVi: 'Đứng dậy chào cả nhóm và giới thiệu xuất thân cùng mục tiêu đóng góp:',
        options: [
          {
            id: 'a',
            intentVi: 'Chuyên nghiệp, khiêm nhường chuẩn công sở',
            romaji: 'Hajimemashite, Minh to moushimasu. Betonamu kara kimashita. Seiippai ganbarimasu.',
            romajiChunked: 'Ha-ji-me-ma-shi-te, Min to mou-shi-ma-su. · Be-to-na-mu ka-ra ki-ma-shi-ta. · Se-i-ip-pai gan-ba-ri-ma-su.',
            ja: 'はじめまして、ミンと申します。ベトナムから来ました。精一杯頑張ります。',
            kana: 'はじめまして、みんともうします。べとなむからきました。せいいっぱいがんばります。',
            vi: 'Xin chào mọi người, tôi tên là Minh, đến từ Việt Nam. Tôi sẽ cố gắng hết sức mình ạ.',
            pitchHint: "'~to moushimasu' trang trọng hơn '~desu' khi giới thiệu ở công ty."
          },
          {
            id: 'b',
            intentVi: 'Tự nhiên, cởi mở với đồng nghiệp',
            romaji: 'Otsukaresama desu. Kyou kara yoroshiku onegaishimasu. Minh desu.',
            romajiChunked: 'O-tsu-ka-re-sa-ma de-su. · Kyou ka-ra yo-ro-shi-ku o-ne-gai-shi-ma-su. · Min de-su.',
            ja: 'お疲れ様です。今日からよろしくお願いします。ミンです。',
            kana: 'おつかれさまです。きょうからよろしくおねがいします。みんです。',
            vi: 'Chào anh/chị ạ. Từ hôm nay rất mong được mọi người giúp đỡ. Em là Minh.',
            pitchHint: 'Nói to rõ, giao tiếp mắt với cả phòng.'
          }
        ]
      },
      {
        id: 'c13-3',
        speaker: 'partner',
        romaji: 'Kore made wa donna shigoto o tantou shite imashita ka?',
        romajiChunked: 'Ko-re ma-de wa don-na shi-go-to o tan-tou shi-te i-ma-shi-ta ka?',
        ja: 'これまではどんな仕事を担当していましたか？',
        kana: 'これまではどんなしごとをたんとうしていましたか？',
        vi: 'Trước đây bạn đã phụ trách mảng công việc nào vậy?',
        pitchHint: "'Tantou' = phụ trách."
      },
      {
        id: 'c13-4',
        speaker: 'user',
        promptVi: 'Chia sẻ kinh nghiệm cũ và tinh thần sẵn sàng học hỏi lĩnh vực mới:',
        options: [
          {
            id: 'a',
            intentVi: 'Chia sẻ kinh nghiệm IT & tinh thần thử sức mới',
            romaji: 'Web kaihatsu o tantou shite imashita. Atarashii bunya ni chousen shitai desu.',
            romajiChunked: 'We-bu kai-ha-tsu o tan-tou shi-te i-ma-shi-ta. · A-ta-ra-shii bun-ya ni chou-sen shi-tai de-su.',
            ja: 'Web開発を担当していました。新しい分野に挑戦したいです。',
            kana: 'うぇぶかいはつをたんとうしていました。あたらしいぶんやにちょうせんしたいです。',
            vi: 'Tôi từng phụ trách phát triển Web. Tôi muốn thử sức ở lĩnh vực mới này ạ.',
            pitchHint: "'Chousen shitai desu' tạo ấn tượng năng động."
          },
          {
            id: 'b',
            intentVi: 'Nhấn mạnh tinh thần học hỏi và phối hợp',
            romaji: 'Mada narenai koto mo arimasu ga, hayaku oboete o-yaku ni tachitai desu.',
            romajiChunked: 'Ma-da na-re-na-i ko-to mo a-ri-ma-su ga, · ha-ya-ku o-bo-e-te o-ya-ku ni ta-chi-tai de-su.',
            ja: 'まだ慣れないこともありますが、早く覚えてお役に立ちたいです。',
            kana: 'まだなれないこともありますが、はやくおぼえておやくにたちたいです。',
            vi: 'Tuy còn nhiều điều chưa quen nhưng em sẽ nắm bắt nhanh để đóng góp cho nhóm ạ.',
            pitchHint: "'O-yaku ni tachitai' = muốn trở nên hữu ích / đóng góp."
          }
        ]
      },
      {
        id: 'c13-5',
        speaker: 'partner',
        romaji: 'Wakari-nikui koto ga areba, enryo naku soudan shite kudasai ne. Hou-Ren-Sou ga daiji desu.',
        romajiChunked: 'Wa-ka-ri-ni-ku-i ko-to ga a-re-ba, en-ryo na-ku sou-dan shi-te ku-da-sa-i ne. · Hou-Ren-Sou ga dai-ji de-su.',
        ja: '分かりにくいことがあれば、遠慮なく相談してくださいね。報連相が大事です。',
        kana: 'わかりにくいことがあれば、えんりょなくそうだんしてくださいね。ほうれんそうがだいじです。',
        vi: 'Có gì khó hiểu thì đừng ngại trao đổi nhé. Nguyên tắc Báo-Liên-Thảo rất quan trọng đấy.',
        pitchHint: "'Enryo naku' = đừng ngại ngùng."
      },
      {
        id: 'c13-6',
        speaker: 'user',
        promptVi: 'Xác nhận đã nắm rõ văn hóa nhóm bằng kính ngữ chuyên nghiệp:',
        options: [
          {
            id: 'a',
            intentVi: 'Kính ngữ chuẩn mực (ghi điểm cao)',
            romaji: 'Shouchi itashimashita! Korekara yoroshiku onegaishimasu.',
            romajiChunked: 'Shou-chi i-ta-shi-ma-shi-ta! · Ko-re-ka-ra yo-ro-shi-ku o-ne-gai-shi-ma-su.',
            ja: '承知いたしました！これからよろしくお願いします。',
            kana: 'しょうちいたしました！これからよろしくおねがいします。',
            vi: 'Vâng, em đã nắm rõ ạ! Từ nay rất mong được anh/chị giúp đỡ!',
            pitchHint: "'Shouchi itashimashita' thể hiện phong thái công sở chuyên nghiệp."
          },
          {
            id: 'b',
            intentVi: 'Lịch sự & chủ động hỏi tài liệu',
            romaji: 'Arigatou gozaimasu. Shiryou o kakunin sasete itadakemasu ka?',
            romajiChunked: 'A-ri-ga-tou go-za-i-ma-su. · Shi-ryou o ka-ku-nin sa-se-te i-ta-da-ke-ma-su ka?',
            ja: 'ありがとうございます。資料を確認させていただけますか？',
            kana: 'ありがとうございます。しりょうをかくにんさせていただけますか？',
            vi: 'Cảm ơn anh ạ. Em xin phép xem trước tài liệu dự án được không ạ?',
            pitchHint: 'Chủ động xem tài liệu rất được sếp Nhật đánh giá cao.'
          }
        ]
      }
    ]
  },
  {
    id: 'conv-14',
    title: 'Xin nghỉ phép đột xuất với sếp',
    levelTag: 'Nâng cao',
    levelOrder: 3,
    partHint: 'Part 5',
    setting: 'Trao đổi riêng với trưởng phòng buổi sáng',
    emoji: '🏢',
    avatarType: 'boss',
    partnerName: 'Sếp Sato',
    tip: "Khi xin nghỉ phép ở công ty Nhật, hãy luôn kèm theo phương án bàn giao công việc ('hikitsugi') hoặc chia sẻ tài liệu để sếp yên tâm.",
    lines: [
      {
        id: 'c14-1',
        speaker: 'user',
        promptVi: 'Mở lời lịch sự xin gặp sếp trao đổi vài phút:',
        options: [
          {
            id: 'a',
            intentVi: 'Chuẩn mực công sở',
            romaji: 'Otsukaresama desu. Chotto soudan shitai koto ga arimasu.',
            romajiChunked: 'O-tsu-ka-re-sa-ma de-su. · Chot-to sou-dan shi-tai ko-to ga a-ri-ma-su.',
            ja: 'お疲れ様です。ちょっと相談したいことがあります。',
            kana: 'おつかれさまです。ちょっとそうだんしたいことがあります。',
            vi: 'Chào sếp ạ. Em có chuyện muốn xin trao đổi một chút ạ.',
            pitchHint: 'Ngắt nhẹ sau Otsukaresama desu, giọng điềm tĩnh.'
          },
          {
            id: 'b',
            intentVi: 'Hỏi xem sếp có rảnh không trước',
            romaji: 'Sumimasen, ima chotto o-jikan yoroshii deshou ka?',
            romajiChunked: 'Su-mi-ma-sen, i-ma chot-to o-ji-kan yo-ro-shii de-shou ka?',
            ja: 'すみません、今ちょっとお時間よろしいでしょうか？',
            kana: 'すみません、いまちょっとおじかんよろしいでしょうか？',
            vi: 'Xin lỗi sếp, bây giờ sếp có chút thời gian không ạ?',
            pitchHint: "'O-jikan yoroshii deshou ka?' cực kỳ lịch thiệp."
          }
        ]
      },
      {
        id: 'c14-2',
        speaker: 'partner',
        romaji: 'Otsukaresama. Hai, daijoubu desu yo. Dou shita no desu ka?',
        romajiChunked: 'O-tsu-ka-re-sa-ma. · Ha-i, dai-jou-bu de-su yo. · Dou shi-ta no de-su ka?',
        ja: 'お疲れ様。はい、大丈夫ですよ。どうしたのですか？',
        kana: 'おつかれさま。はい、だいじょうぶですよ。どうしたのですか？',
        vi: 'Chào bạn. Ừ được chứ. Có chuyện gì thế?',
        pitchHint: 'Sếp trả lời thân thiện hơn chút nhưng bạn vẫn giữ kính ngữ nhé.'
      },
      {
        id: 'c14-3',
        speaker: 'user',
        promptVi: 'Trình bày lý do sức khỏe / việc gấp và xin nghỉ phép ngày mai:',
        options: [
          {
            id: 'a',
            intentVi: 'Xin nghỉ phép vì hơi sốt / không khỏe',
            romaji: 'Moushiwake arimasen. Sukoshi taichou ga warukute, ashita oyasumi o itadaite mo yoroshii desu ka?',
            romajiChunked: 'Mou-shi-wa-ke a-ri-ma-sen. · Su-ko-shi tai-chou ga wa-ru-ku-te, · a-shi-ta o-ya-su-mi o i-ta-dai-te mo yo-ro-shii de-su ka?',
            ja: '申し訳ありません。少し体調が悪くて、明日お休みをいただいてもよろしいですか？',
            kana: 'もうしわけありません。すこしたいちょうがわるくて、あしたおやすみをいただいてもよろしいですか？',
            vi: 'Em thành thật xin lỗi. Sức khỏe em hơi không ổn nên ngày mai em xin phép nghỉ có được không ạ?',
            pitchHint: "'Taichou ga warui' = sức khỏe không tốt."
          },
          {
            id: 'b',
            intentVi: 'Xin nghỉ vì có việc gia đình gấp',
            romaji: 'Kyuuna onegai de moushiwake arimasen ga, ashita yuukyuu o torasete itadakemasu ka?',
            romajiChunked: 'Kyuu-na o-ne-ga-i de mou-shi-wa-ke a-ri-ma-sen ga, · a-shi-ta yuu-kyuu o to-ra-se-te i-ta-da-ke-ma-su ka?',
            ja: '急なお願いで申し訳ありませんが、明日有給を取らせていただけますか？',
            kana: 'きゅうなおねがいでもうしわけありませんが、あしたゆうきゅうをとらせていただけますか？',
            vi: 'Xin lỗi vì đề xuất đột xuất, nhưng ngày mai em xin dùng ngày nghỉ phép có lương được không ạ?',
            pitchHint: "'Yuukyuu' = nghỉ phép năm có lương."
          }
        ]
      },
      {
        id: 'c14-4',
        speaker: 'partner',
        romaji: 'Sore wa shinpai desu ne. Ashita no tantou gyoumu wa daijoubu desu ka?',
        romajiChunked: 'So-re wa shin-pai de-su ne. · A-shi-ta no tan-tou gyou-mu wa dai-jou-bu de-su ka?',
        ja: 'それは心配ですね。明日の担当業務は大丈夫ですか？',
        kana: 'それはしんぱいですね。あしたのたんとうぎょうむはだいじょうぶですか？',
        vi: 'Nghe lo quá nhỉ. Công việc bạn phụ trách ngày mai có ổn không?',
        pitchHint: "'Tantou gyoumu' = công việc phụ trách."
      },
      {
        id: 'c14-5',
        speaker: 'user',
        promptVi: 'Báo cáo rõ đã bàn giao tài liệu cho đồng nghiệp để sếp yên tâm:',
        options: [
          {
            id: 'a',
            intentVi: 'Đã chia sẻ tài liệu & nhờ đồng nghiệp hỗ trợ',
            romaji: 'Hai, shiryou o kyouyuu shite, Tanaka-san ni hikitsugi o onegai shimashita.',
            romajiChunked: 'Ha-i, shi-ryou o kyou-yuu shi-te, · Ta-na-ka-san ni hi-ki-tsu-gi o o-ne-gai shi-ma-shi-ta.',
            ja: 'はい、資料を共有して、田中さんに引き継ぎをお願いしました。',
            kana: 'はい、しりょうをきょうゆうして、たなかさんにひきつぎをおねがいしました。',
            vi: 'Vâng, em đã chia sẻ tài liệu và nhờ anh Tanaka tiếp quản hỗ trợ rồi ạ.',
            pitchHint: "'Hikitsugi' = bàn giao công việc."
          },
          {
            id: 'b',
            intentVi: 'Việc gấp làm xong hôm nay + sẵn sàng liên lạc',
            romaji: 'Kyuuna shigoto wa kyou chuu ni owarasemasu. Renraku mo toremasu.',
            romajiChunked: 'Kyuu-na shi-go-to wa kyou chuu ni o-wa-ra-se-ma-su. · Ren-ra-ku mo to-re-ma-su.',
            ja: '急な仕事は今日中に終わらせます。連絡も取れます。',
            kana: 'きゅうなしごとはきょうちゅうにおわらせます。れんらくもとれます。',
            vi: 'Việc gấp em sẽ hoàn thành trong hôm nay ạ. Cần gì vẫn liên lạc được với em.',
            pitchHint: "'Kyou chuu ni' = trong ngày hôm nay."
          }
        ]
      },
      {
        id: 'c14-6',
        speaker: 'partner',
        romaji: 'Sore nara anshin desu. Ashita wa yukkuri yasunde, hayaku naoshite kudasai ne.',
        romajiChunked: 'So-re na-ra an-shin de-su. · A-shi-ta wa yuk-ku-ri ya-sun-de, ha-ya-ku na-o-shi-te ku-da-sa-i ne.',
        ja: 'それなら安心です。明日はゆっくり休んで、早く治してくださいね。',
        kana: 'それならあんしんです。あしたはゆっくりやすんで、はやくなおしてくださいね。',
        vi: 'Thế thì tôi yên tâm rồi. Ngày mai cứ nghỉ ngơi thoải mái cho mau khỏe lại nhé.',
        pitchHint: "'Anshin desu' = yên tâm rồi."
      },
      {
        id: 'c14-7',
        speaker: 'user',
        promptVi: 'Cảm ơn sếp đã thông cảm và hỗ trợ:',
        options: [
          {
            id: 'a',
            intentVi: 'Cảm ơn sự thấu hiểu đầy chuyên nghiệp',
            romaji: 'Gokyouryoku arigatou gozaimasu. Gomeiwaku o okake shite moushiwake arimasen.',
            romajiChunked: 'Go-kyou-ryo-ku a-ri-ga-tou go-za-i-ma-su. · Go-mei-wa-ku o o-ka-ke shi-te mou-shi-wa-ke a-ri-ma-sen.',
            ja: 'ご協力ありがとうございます。ご迷惑をおかけして申し訳ありません。',
            kana: 'ごきょうりょくありがとうございます。ごめいわくをおかけしてもうしわけありません。',
            vi: 'Em cảm ơn sếp đã hỗ trợ ạ. Thành thật xin lỗi vì đã làm phiền mọi người.',
            pitchHint: 'Câu kinh điển tạo ấn tượng trách nhiệm cao.'
          },
          {
            id: 'b',
            intentVi: 'Cảm ơn & hẹn ngày kia quay lại đầy năng lượng',
            romaji: 'Arigatou gozaimasu! Asatte kara mata ganbarimasu.',
            romajiChunked: 'A-ri-ga-tou go-za-i-ma-su! · A-sat-te ka-ra ma-ta gan-ba-ri-ma-su.',
            ja: 'ありがとうございます！明後日からまた頑張ります。',
            kana: 'ありがとうございます！あさってからまたがんばります。',
            vi: 'Em cảm ơn sếp nhiều ạ! Từ ngày kia em sẽ cố gắng trở lại ạ.',
            pitchHint: "'Asatte' = ngày kia."
          }
        ]
      }
    ]
  },
  {
    id: 'conv-15',
    title: 'Thảo luận chọn quán liên hoan với đồng nghiệp',
    levelTag: 'Nâng cao',
    levelOrder: 3,
    partHint: 'Part 4 & 5',
    setting: 'Bàn kế hoạch tiệc chào mừng của phòng giờ nghỉ trưa',
    emoji: '🍲',
    avatarType: 'local',
    partnerName: 'Tiền bối Takahashi',
    tip: "Khi so sánh 2 phương án với đồng nghiệp Nhật, dùng mẫu 'A yori B no hou ga...' (B tốt hơn so với A) kèm lý do cụ thể sẽ rất thuyết phục mà vẫn mềm mại.",
    lines: [
      {
        id: 'c15-1',
        speaker: 'partner',
        romaji: 'Raishuu no kangeikai, izakaya to itarian docchi ga ii to omoimasu ka?',
        romajiChunked: 'Rai-shuu no kan-gei-kai, i-za-ka-ya to i-ta-ri-an dot-chi ga ii to o-mo-i-ma-su ka?',
        ja: '来週の歓迎会、居酒屋とイタリアンどっちがいいと思いますか？',
        kana: 'らいしゅうのかんげいかい、いざかやといたりあんどっちがいいとおもいますか？',
        vi: 'Tiệc chào mừng tuần sau, em nghĩ chọn quán nhậu Izakaya hay nhà hàng Ý thì hơn?',
        pitchHint: "'Kangeikai' = tiệc chào mừng thành viên mới."
      },
      {
        id: 'c15-2',
        speaker: 'user',
        promptVi: 'Nêu quan điểm cá nhân và so sánh ưu điểm một cách khéo léo:',
        options: [
          {
            id: 'a',
            intentVi: 'So sánh ưu điểm quán Izakaya có phòng riêng',
            romaji: 'Itarian yori izakaya no hou ga koshitsu ga atte hanashiyasui to omoimasu.',
            romajiChunked: 'I-ta-ri-an yo-ri i-za-ka-ya no hou ga · ko-shi-tsu ga at-te ha-na-shi-ya-su-i to o-mo-i-ma-su.',
            ja: 'イタリアンより居酒屋のほうが個室があって話しやすいと思います。',
            kana: 'いたりあんよりいざかやのほうがこしつがあってはなしやすいとおもいます。',
            vi: 'Em nghĩ Izakaya hơn nhà hàng Ý vì có phòng riêng nên cả nhóm dễ trò chuyện ạ.',
            pitchHint: "'Koshitsu' = phòng riêng, 'hanashiyasui' = dễ nói chuyện."
          },
          {
            id: 'b',
            intentVi: 'So sánh ưu điểm nhà hàng Ý hợp khẩu vị đa dạng',
            romaji: 'Kojinteki niwa itarian ni sansei desu. Osake o nomanai hito mo tanoshimemasu.',
            romajiChunked: 'Ko-jin-te-ki ni-wa i-ta-ri-an ni san-sei de-su. · O-sa-ke o no-ma-na-i hi-to mo ta-no-shi-me-ma-su.',
            ja: '個人的にはイタリアンに賛成です。お酒を飲まない人も楽しめます。',
            kana: 'こじんてきにはいたりあんにさんせいです。おさけをのまないひともたのしめます。',
            vi: 'Về cá nhân em tán thành nhà hàng Ý ạ. Người không uống rượu bia cũng ăn ngon được.',
            pitchHint: "'Kojinteki niwa' = về mặt cá nhân."
          }
        ]
      },
      {
        id: 'c15-3',
        speaker: 'partner',
        romaji: 'Tashika ni sou desu ne! Yosan wa hitori 4,000-en kurai de, eki no chikaku ga ii desu ne.',
        romajiChunked: 'Ta-shi-ka ni sou de-su ne! · Yo-san wa hi-to-ri yon-sen-en ku-rai de, e-ki no chi-ka-ku ga ii de-su ne.',
        ja: '確かにそうですね！予算は一人4,000円くらいで、駅の近くがいいですね。',
        kana: 'たしかにそうですね！よさんはひとりよんせんえんくらいで、えきのちかくがいいですね。',
        vi: 'Công nhận đúng thế thật! Ngân sách khoảng 4.000 yên mỗi người và gần nhà ga thì đẹp.',
        pitchHint: "'Yosan' = ngân sách."
      },
      {
        id: 'c15-4',
        speaker: 'user',
        promptVi: 'Đề xuất cụ thể một phương án gần ga hợp ngân sách:',
        options: [
          {
            id: 'a',
            intentVi: 'Đề xuất quán gần ga có gói trọn gói',
            romaji: 'Eki no mae no mise wa ikaga deshou ka? Nomihoudai koosu ga 4,000-en desu.',
            romajiChunked: 'E-ki no ma-e no mi-se wa i-ka-ga de-shou ka? · No-mi-hou-dai koo-su ga yon-sen-en de-su.',
            ja: '駅の前の店はいかがでしょうか？飲み放題コースが4,000円です。',
            kana: 'えきのまえのみせはいかがでしょうか？のみほうだいこーすがよんせんえんです。',
            vi: 'Quán ngay trước nhà ga thì anh thấy sao ạ? Có gói uống không giới hạn đúng 4.000 yên.',
            pitchHint: "'Nomihoudai' = gói uống thỏa thích cực phổ biến ở Nhật."
          },
          {
            id: 'b',
            intentVi: 'Gợi ý kiểm tra thêm khẩu vị kiêng ăn của cả phòng',
            romaji: 'Hitokoto tsuika shitemo yoroshii desu ka? Taberarenai mono ga aru hito ni kakunin shimashou.',
            romajiChunked: 'Hi-to-ko-to tsu-i-ka shi-te-mo yo-ro-shii de-su ka? · Ta-be-ra-re-na-i mo-no ga a-ru hi-to ni ka-ku-nin shi-ma-shou.',
            ja: '一言追加してもよろしいですか？食べられないものがある人に確認しましょう。',
            kana: 'ひとことついかしてもよろしいですか？たべられないものがあるひとにかくにんしましょう。',
            vi: 'Em bổ sung một ý được không ạ? Mình hỏi trước xem có ai kiêng món gì không nhé.',
            pitchHint: 'Cực kỳ tinh tế và chu đáo với tập thể!'
          }
        ]
      },
      {
        id: 'c15-5',
        speaker: 'partner',
        romaji: 'Sore wa ii an desu ne! Jaa, sono mise ni kimemashou ka.',
        romajiChunked: 'So-re wa ii an de-su ne! · Jaa, so-no mi-se ni ki-me-ma-shou ka.',
        ja: 'それはいい案ですね！じゃあ、その店に決めましょうか。',
        kana: 'それはいいあんですね！じゃあ、そのみせにきめましょうか。',
        vi: 'Ý kiến đó hay lắm! Vậy mình chốt quán đó luôn nhé.',
        pitchHint: "'Ii an desu ne' = phương án hay đấy."
      },
      {
        id: 'c15-6',
        speaker: 'user',
        promptVi: 'Xung phong đặt bàn và gửi thông tin cho mọi người:',
        options: [
          {
            id: 'a',
            intentVi: 'Chủ động nhận đặt bàn ngay',
            romaji: 'Shouchi itashimashita! Watashi ga sugu ni yoyaku shite, minasan ni kyouyuu shimasu.',
            romajiChunked: 'Shou-chi i-ta-shi-ma-shi-ta! · Wa-ta-shi ga su-gu ni yo-ya-ku shi-te, mi-na-san ni kyou-yuu shi-ma-su.',
            ja: '承知いたしました！私がすぐに予約して、皆さんに共有します。',
            kana: 'しょうちいたしました！わたしがすぐによやくして、みなさんにきょうゆうします。',
            vi: 'Vâng ạ! Để em đặt bàn ngay rồi chia sẻ thông tin cho cả phòng ạ.',
            pitchHint: 'Chủ động làm thư ký nhóm (Kanji) rất được quý.'
          },
          {
            id: 'b',
            intentVi: 'Chốt giờ hẹn & số người lại cho chắc',
            romaji: 'Wakarimashita! Ninzuu o kakunin shite kara yoyaku shimasu ne.',
            romajiChunked: 'Wa-ka-ri-ma-shi-ta! · Nin-zuu o ka-ku-nin shi-te ka-ra yo-ya-ku shi-ma-su ne.',
            ja: '分かりました！人数を確認してから予約しますね。',
            kana: 'わかりました！にんずうをかくにんしてからよやくしますね。',
            vi: 'Em rõ rồi! Để em chốt số người tham gia rồi đặt bàn ngay ạ.',
            pitchHint: "'Ninzuu' = số lượng người."
          }
        ]
      }
    ]
  },
  {
    id: 'conv-16',
    title: 'Phỏng vấn ứng tuyển công việc tại Nhật',
    levelTag: 'Nâng cao',
    levelOrder: 3,
    partHint: 'Part 5',
    setting: 'Phòng phỏng vấn công ty tại khu Shinjuku, Tokyo',
    emoji: '💼',
    avatarType: 'boss',
    partnerName: 'Quản lý Nakamura',
    tip: 'Trong phỏng vấn Nhật, trả lời rõ ràng lý do muốn làm việc tại Nhật, điểm mạnh thực tế, và luôn chuẩn bị sẵn 1 câu hỏi ngược lại cho nhà tuyển dụng để tỏ rõ sự nghiêm túc.',
    lines: [
      {
        id: 'c16-1',
        speaker: 'partner',
        romaji: 'Honjitsu wa arigatou gozaimasu. Mazu wa kantan ni jikoshoukai o onegaishimasu.',
        romajiChunked: 'Hon-ji-tsu wa a-ri-ga-tou go-za-i-ma-su. · Ma-zu wa kan-tan ni ji-ko-shou-kai o o-ne-gai-shi-ma-su.',
        ja: '本日はありがとうございます。まずは簡単に自己紹介をお願いします。',
        kana: 'ほんじつはありがとうございます。まずはかんたんにじこしょうかいをおねがいします。',
        vi: 'Cảm ơn bạn đã đến hôm nay. Trước tiên mời bạn giới thiệu ngắn gọn về bản thân.',
        pitchHint: "'Honjitsu' là cách nói trang trọng của 'kyou' (hôm nay)."
      },
      {
        id: 'c16-2',
        speaker: 'user',
        promptVi: 'Giới thiệu bản thân tự tin và nêu mong muốn làm việc tại Nhật:',
        options: [
          {
            id: 'a',
            intentVi: 'Giới thiệu + khát khao làm việc tại Nhật',
            romaji: 'Minh to moushimasu. Shourai wa Nihon de hatarakitai desu. Honjitsu wa yoroshiku onegaishimasu.',
            romajiChunked: 'Min to mou-shi-ma-su. · Shou-rai wa Ni-hon de ha-ta-ra-ki-tai de-su. · Hon-ji-tsu wa yo-ro-shi-ku o-ne-gai-shi-ma-su.',
            ja: 'ミンと申します。将来は日本で働きたいです。本日はよろしくお願いします。',
            kana: 'みんともうします。しょうらいはにほんではたらきたいです。ほんじつはよろしくおねがいします。',
            vi: 'Tôi tên là Minh. Tương lai tôi muốn làm việc lâu dài tại Nhật. Hôm nay rất mong được quý công ty chỉ giáo ạ.',
            pitchHint: 'Nói chắc nhịp, rõ âm cuối mỗi câu.'
          },
          {
            id: 'b',
            intentVi: 'Nhấn mạnh đam mê học hỏi & mục tiêu N2',
            romaji: 'Betonamu shusshin no Minh desu. Kotoshi chuu ni N2 o mezashite benkyou shite imasu.',
            romajiChunked: 'Be-to-na-mu shus-shin no Min de-su. · Ko-to-shi chuu ni e-nu-ni o me-za-shi-te ben-kyou shi-te i-ma-su.',
            ja: 'ベトナム出身のミンです。今年中にN2を目指して勉強しています。',
            kana: 'べとなむしゅっしんのみんです。ことしちゅうにえぬにをめざしてべんきょうしています。',
            vi: 'Tôi là Minh đến từ Việt Nam. Trong năm nay tôi đang nỗ lực đặt mục tiêu đạt N2 ạ.',
            pitchHint: 'Nêu mục tiêu rõ ràng luôn tạo ấn tượng cầu tiến.'
          }
        ]
      },
      {
        id: 'c16-3',
        speaker: 'partner',
        romaji: 'Subarashii desu ne. Anata no ichiban no tsuyomi wa nan desu ka?',
        romajiChunked: 'Su-ba-ra-shii de-su ne. · A-na-ta no i-chi-ban no tsu-yo-mi wa nan de-su ka?',
        ja: '素晴らしいですね。あなたの一番の強みは何ですか？',
        kana: 'すばらしいですね。あなたのいちばんのつよみはなんですか？',
        vi: 'Tuyệt vời quá. Điểm mạnh lớn nhất của bạn là gì vậy?',
        pitchHint: "'Tsuyomi' = điểm mạnh."
      },
      {
        id: 'c16-4',
        speaker: 'user',
        promptVi: 'Nêu điểm mạnh cá nhân gắn với tinh thần làm việc nhóm và phát triển:',
        options: [
          {
            id: 'a',
            intentVi: 'Chủ động thử thách & tiếp tục phát triển',
            romaji: 'Atarashii bunya ni chousen suru koto desu. Korekara mo seichou shi tsuzuketai desu.',
            romajiChunked: 'A-ta-ra-shii bun-ya ni chou-sen su-ru ko-to de-su. · Ko-re-ka-ra mo sei-chou shi tsu-zu-ke-tai de-su.',
            ja: '新しい分野に挑戦することです。これからも成長し続けたいです。',
            kana: 'あたらしいぶんやにちょうせんすることです。これからもせいちょうしつづけたいです。',
            vi: 'Điểm mạnh của tôi là dám thử sức ở lĩnh vực mới và luôn muốn tiếp tục phát triển bản thân ạ.',
            pitchHint: "'Seichou shi tsuzuketai' = muốn tiếp tục trưởng thành."
          },
          {
            id: 'b',
            intentVi: 'Giao tiếp tốt & phối hợp nhóm',
            romaji: 'Chiimu no minna to teinei ni renraku o toru koto ga tokui desu.',
            romajiChunked: 'Chii-mu no min-na to tei-nei ni ren-ra-ku o to-ru ko-to ga to-ku-i de-su.',
            ja: 'チームの皆と丁寧に連絡を取ることが得意です。',
            kana: 'ちーむのみんなとていねいにれんらくをとることがとくいです。',
            vi: 'Tôi có thế mạnh là trao đổi và liên lạc cẩn thận với mọi người trong nhóm ạ.',
            pitchHint: "'Tokui desu' = giỏi / có thế mạnh."
          }
        ]
      },
      {
        id: 'c16-5',
        speaker: 'partner',
        romaji: 'Yoku wakarimashita. Saigo ni, nanika shitsumon wa arimasu ka?',
        romajiChunked: 'Yo-ku wa-ka-ri-ma-shi-ta. · Sai-go ni, na-ni-ka shi-tsu-mon wa a-ri-ma-su ka?',
        ja: 'よく分かりました。最後に、何か質問はありますか？',
        kana: 'よくわかりました。さいごに、なにかしつもんはありますか？',
        vi: 'Tôi hiểu rõ rồi. Cuối cùng, bạn có câu hỏi nào dành cho công ty không?',
        pitchHint: "Đừng trả lời 'không có ạ' — hãy luôn hỏi 1 câu thể hiện sự quan tâm!"
      },
      {
        id: 'c16-6',
        speaker: 'user',
        promptVi: 'Đặt 1 câu hỏi thông minh cho nhà tuyển dụng:',
        options: [
          {
            id: 'a',
            intentVi: 'Hỏi về không khí làm việc trong đội ngũ',
            romaji: "Hai. Chiimu no fun'iki o oshiete itadakemasu ka?",
            romajiChunked: 'Ha-i. · Chii-mu no fun-i-ki o o-shi-e-te i-ta-da-ke-ma-su ka?',
            ja: 'はい。チームの雰囲気を教えていただけますか？',
            kana: 'はい。ちーむのふんいきをおしえていただけますか？',
            vi: 'Vâng ạ. Anh/chị có thể chia sẻ thêm về bầu không khí làm việc của đội ngũ được không ạ?',
            pitchHint: "'Fun'iki' = bầu không khí / môi trường."
          },
          {
            id: 'b',
            intentVi: 'Hỏi điều nên chuẩn bị trước khi vào làm',
            romaji: 'Nyuusha mae ni junbi shite oku beki koto wa arimasu ka?',
            romajiChunked: 'Nyuu-sha ma-e ni jun-bi shi-te o-ku be-ki ko-to wa a-ri-ma-su ka?',
            ja: '入社前に準備しておくべきことはありますか？',
            kana: 'にゅうしゃまえにじゅんびしておくべきことはありますか？',
            vi: 'Trước khi gia nhập công ty tôi nên chuẩn bị thêm điều gì không ạ?',
            pitchHint: 'Câu hỏi chứng tỏ bạn rất muốn nhận công việc này!'
          }
        ]
      },
      {
        id: 'c16-7',
        speaker: 'partner',
        romaji: 'Totemo akarukute soudan shiyasui chiimu desu yo. Kekka wa isshuukan inai ni gorenraku shimasu.',
        romajiChunked: 'To-te-mo a-ka-ru-ku-te sou-dan shi-ya-su-i chii-mu de-su yo. · Kek-ka wa is-shuu-kan i-na-i ni go-ren-ra-ku shi-ma-su.',
        ja: 'とても明るくて相談しやすいチームですよ。結果は一週間以内にご連絡します。',
        kana: 'とてもあかるくてそうだんしやすいちーむですよ。けっかはいっしゅうかんいないにごれんらくします。',
        vi: 'Đội ngũ rất cởi mở và dễ trao đổi lắm. Kết quả chúng tôi sẽ liên hệ trong vòng 1 tuần nhé.',
        pitchHint: "'Isshuukan inai ni' = trong vòng 1 tuần."
      }
    ]
  },
  {
    id: 'conv-17',
    title: 'Đề xuất phương án mới trong cuộc họp',
    levelTag: 'Nâng cao',
    levelOrder: 3,
    partHint: 'Part 5',
    setting: 'Cuộc họp cải tiến quy trình hằng tháng của phòng',
    emoji: '📊',
    avatarType: 'boss',
    partnerName: 'Trưởng phòng Watanabe',
    tip: "Trong họp hành Nhật, cấu trúc phản biện vàng là: Thừa nhận ý kiến sếp trước ('Ossharu toori desu ga...') → Đề xuất thử nghiệm nhỏ ('Tameshi ni... ikaga deshou ka').",
    lines: [
      {
        id: 'c17-1',
        speaker: 'partner',
        romaji: 'Ima no houkoku ruuru wa sukoshi jikan ga kakarimasu ne. Nanika ii aidea wa arimasu ka?',
        romajiChunked: 'I-ma no hou-ko-ku ruu-ru wa su-ko-shi ji-kan ga ka-ka-ri-ma-su ne. · Na-ni-ka ii a-i-de-a wa a-ri-ma-su ka?',
        ja: '今の報告ルールは少し時間がかかりますね。何かいいアイデアはありますか？',
        kana: 'いまのほうこくるーるはすこしじかんがかかりますね。なにかいいあいであはありますか？',
        vi: 'Quy trình báo cáo hiện tại hơi tốn thời gian nhỉ. Mọi người có ý tưởng cải tiến nào không?',
        pitchHint: "'Jikan ga kakarimasu' = tốn thời gian."
      },
      {
        id: 'c17-2',
        speaker: 'user',
        promptVi: 'Xin phép phát biểu và đề xuất sử dụng mẫu báo cáo dùng chung:',
        options: [
          {
            id: 'a',
            intentVi: 'Xin phép bổ sung & đưa đề xuất cụ thể',
            romaji: 'Hitokoto tsuika shitemo yoroshii desu ka? Tenpureeto o tsukau houhou wa ikaga deshou ka?',
            romajiChunked: 'Hi-to-ko-to tsu-i-ka shi-te-mo yo-ro-shii de-su ka? · Ten-pu-ree-to o tsu-ka-u hou-hou wa i-ka-ga de-shou ka?',
            ja: '一言追加してもよろしいですか？テンプレートを使う方法はいかがでしょうか？',
            kana: 'ひとことついかしてもよろしいですか？てんぷれーとをつかうほうほうはいかがでしょうか？',
            vi: 'Em xin góp một ý được không ạ? Cách dùng mẫu biểu có sẵn anh thấy thế nào ạ?',
            pitchHint: "'~wa ikaga deshou ka?' là cách gợi mở cực lịch sự."
          },
          {
            id: 'b',
            intentVi: 'So sánh hiệu suất của phương án mới',
            romaji: 'Ima yori kyouyuu shiito no hou ga kouritsuteki da to omoimasu.',
            romajiChunked: 'I-ma yo-ri kyou-yuu shii-to no hou ga · kou-ri-tsu-te-ki da to o-mo-i-ma-su.',
            ja: '今より共有シートのほうが効率的だと思います。',
            kana: 'いまよりきょうゆうしーとのほうがこうりつてきだとおもいます。',
            vi: 'Em nghĩ dùng bảng tính chia sẻ trực tuyến hiệu quả hơn cách hiện tại ạ.',
            pitchHint: "'Kouritsuteki' = hiệu quả, tiết kiệm công sức."
          }
        ]
      },
      {
        id: 'c17-3',
        speaker: 'partner',
        romaji: 'Naruhodo. Demo, ikinari zenbu kaeru no wa chotto muzukashii kamoshiremasen ne.',
        romajiChunked: 'Na-ru-ho-do. · De-mo, i-ki-na-ri zen-bu ka-e-ru no wa chot-to mu-zu-ka-shii ka-mo-shi-re-ma-sen ne.',
        ja: 'なるほど。でも、いきなり全部変えるのはちょっと難しいかもしれませんね。',
        kana: 'なるほど。でも、いきなりぜんぶかえるのはちょっとむずかしいかもしれませんね。',
        vi: 'Ra vậy. Nhưng thay đổi toàn bộ ngay lập tức thì e là hơi khó đấy.',
        pitchHint: 'Sếp đang nêu mối lo ngại về rủi ro chuyển đổi.'
      },
      {
        id: 'c17-4',
        speaker: 'user',
        promptVi: 'Đồng thuận khéo léo với lo ngại của sếp và đề xuất thử nghiệm nhỏ 1 tuần:',
        options: [
          {
            id: 'a',
            intentVi: 'Thừa nhận & đề xuất chạy thử 1 tuần',
            romaji: 'Ossharu toori desu ga, mazu isshuukan dake tameshite mitara dou deshou ka?',
            romajiChunked: 'Os-sha-ru too-ri de-su ga, · ma-zu is-shuu-kan da-ke ta-me-shi-te mi-ta-ra dou de-shou ka?',
            ja: 'おっしゃる通りですが、まず一週間だけ試してみたらどうでしょうか？',
            kana: 'おっしゃるとおりですが、まずいっしゅうかんだけためしてみたらどうでしょうか？',
            vi: 'Đúng như sếp nói ạ, nhưng trước mắt mình thử áp dụng 1 tuần thôi thì sao ạ?',
            pitchHint: "Câu phản biện mềm mẫu mực: 'Ossharu toori desu ga...'."
          },
          {
            id: 'b',
            intentVi: 'Đề xuất liệt kê ưu nhược điểm trước khi chốt',
            romaji: 'Meritto to demeritto o matomete, mou sukoshi kentou shimashou ka?',
            romajiChunked: 'Me-rit-to to de-me-rit-to o ma-to-me-te, · mou su-ko-shi ken-tou shi-ma-shou ka?',
            ja: 'メリットとデメリットをまとめて、もう少し検討しましょうか？',
            kana: 'めりっととでめりっとをまとめて、もうすこしけんとうしましょうか？',
            vi: 'Để em tổng hợp ưu nhược điểm rồi mình cân nhắc thêm một chút nhé?',
            pitchHint: "'Kentou' = xem xét, cân nhắc kỹ lưỡng."
          }
        ]
      },
      {
        id: 'c17-5',
        speaker: 'partner',
        romaji: 'Isshuukan no tesuto nara ii desu ne! Raishuu kara hajimete mimashou.',
        romajiChunked: 'Is-shuu-kan no te-su-to na-ra ii de-su ne! · Rai-shuu ka-ra ha-ji-me-te mi-ma-shou.',
        ja: '一週間のテストならいいですね！来週から始めてみましょう。',
        kana: 'いっしゅうかんのてすとならいいですね！らいしゅうからはじめてみましょう。',
        vi: 'Thử nghiệm 1 tuần thì tuyệt đấy! Tuần sau mình bắt đầu triển khai thử nhé.',
        pitchHint: 'Chốt được đề xuất nhờ giải pháp an toàn từng bước!'
      },
      {
        id: 'c17-6',
        speaker: 'user',
        promptVi: 'Nhận nhiệm vụ chuẩn bị mẫu tài liệu và cảm ơn sếp:',
        options: [
          {
            id: 'a',
            intentVi: 'Cam kết gửi mẫu trong hôm nay',
            romaji: 'Shouchi itashimashita. Kyou chuu ni shiryou o kyouyuu shimasu!',
            romajiChunked: 'Shou-chi i-ta-shi-ma-shi-ta. · Kyou chuu ni shi-ryou o kyou-yuu shi-ma-su!',
            ja: '承知いたしました。今日中に資料を共有します！',
            kana: 'しょうちいたしました。きょうちゅうにしりょうをきょうゆうします！',
            vi: 'Vâng em rõ rồi ạ. Trong hôm nay em sẽ chia sẻ tài liệu mẫu cho cả phòng!',
            pitchHint: 'Chốt mốc thời gian cụ thể thể hiện tính chuyên nghiệp.'
          },
          {
            id: 'b',
            intentVi: 'Cảm ơn sự ủng hộ của sếp',
            romaji: 'Gokyouryoku arigatou gozaimasu! Sugu ni junbi itashimasu.',
            romajiChunked: 'Go-kyou-ryo-ku a-ri-ga-tou go-za-i-ma-su! · Su-gu ni jun-bi i-ta-shi-ma-su.',
            ja: 'ご協力ありがとうございます！すぐに準備いたします。',
            kana: 'ごきょうりょくありがとうございます！すぐにじゅんびいたします。',
            vi: 'Em cảm ơn sếp đã ủng hộ ạ! Em sẽ chuẩn bị ngay lập tức!',
            pitchHint: "'Itashimasu' là khiêm nhường ngữ của 'shimasu'."
          }
        ]
      }
    ]
  },
  {
    id: 'conv-18',
    title: 'Xin lỗi khách hàng & xử lý giao hàng trễ',
    levelTag: 'Nâng cao',
    levelOrder: 3,
    partHint: 'Part 5',
    setting: 'Cuộc gọi xử lý sự cố gấp với đối tác Nhật Bản',
    emoji: '📦',
    avatarType: 'local',
    partnerName: 'Khách hàng Suzuki',
    tip: 'Khi khách hàng Nhật phàn nàn, tuyệt đối không đổ lỗi ngay. Quy trình 3 bước chuẩn là: (1) Xin lỗi trang trọng → (2) Kiểm tra & cam kết phương án xử lý ngay → (3) Tìm nguyên nhân phòng tái diễn.',
    lines: [
      {
        id: 'c18-1',
        speaker: 'partner',
        romaji: 'Moshimoshi, Suzuki desu. Gozenchuu ni todoku hazu no nimotsu ga mada kite imasen yo.',
        romajiChunked: 'Mo-shi-mo-shi, Su-zu-ki de-su. · Go-zen-chuu ni to-do-ku ha-zu no ni-mo-tsu ga ma-da ki-te i-ma-sen yo.',
        ja: 'もしもし、鈴木です。午前中に届くはずの荷物がまだ来ていませんよ。',
        kana: 'もしもし、すずきです。ごぜんちゅうにとどくはずのにもつがまだきていませんよ。',
        vi: 'Alo, tôi là Suzuki đây. Lô hàng đáng lẽ giao trong buổi sáng mà giờ vẫn chưa tới đâu.',
        pitchHint: "'Nimotsu' = hàng hóa / kiện hàng."
      },
      {
        id: 'c18-2',
        speaker: 'user',
        promptVi: 'Xin lỗi chân thành ngay lập tức và xin phép kiểm tra tình trạng giao hàng:',
        options: [
          {
            id: 'a',
            intentVi: 'Xin lỗi trang trọng & kiểm tra ngay',
            romaji: 'Moushiwake gozaimasen deshita! Sugu ni kakunin sasete itadakemasu ka?',
            romajiChunked: 'Mou-shi-wa-ke go-za-i-ma-sen de-shi-ta! · Su-gu ni ka-ku-nin sa-se-te i-ta-da-ke-ma-su ka?',
            ja: '申し訳ございませんでした！すぐに確認させていただけますか？',
            kana: 'もうしわけございませんでした！すぐにかくにんさせていただけますか？',
            vi: 'Thành thật vô cùng xin lỗi quý khách! Xin cho phép tôi kiểm tra ngay lập tức được không ạ?',
            pitchHint: 'Giọng trầm, chân thành và dứt khoát.'
          },
          {
            id: 'b',
            intentVi: 'Xin lỗi & xin khách chờ vài phút',
            romaji: 'Taihen moushiwake gozaimasen. Shoushou omachi itadakemasu ka?',
            romajiChunked: 'Tai-hen mou-shi-wa-ke go-za-i-ma-sen. · Shou-shou o-ma-chi i-ta-da-ke-ma-su ka?',
            ja: '大変申し訳ございません。少々お待ちいただけますか？',
            kana: 'たいへんもうしわけございません。しょうしょうおまちいただけますか？',
            vi: 'Vô cùng xin lỗi anh ạ. Anh có thể vui lòng chờ trong giây lát được không ạ?',
            pitchHint: "'Taihen' tăng mức độ trang trọng của lời xin lỗi."
          }
        ]
      },
      {
        id: 'c18-3',
        speaker: 'partner',
        romaji: 'Gogo no kaigi de tsukau node, 14-ji made ni wa kanarazu hitsuyou nan desu.',
        romajiChunked: 'Go-go no kai-gi de tsu-ka-u no-de, · juu-yo-ji ma-de ni wa ka-na-ra-zu hi-tsu-you nan de-su.',
        ja: '午後の会議で使うので、14時までには必ず必要なんです。',
        kana: 'ごごのかいぎでつかうので、じゅうよじまでにはかならずひつようなんです。',
        vi: 'Vì dùng cho cuộc họp chiều nên trước 14 giờ nhất định phải có đấy.',
        pitchHint: "'Kanarazu hitsuyou' = nhất định phải cần."
      },
      {
        id: 'c18-4',
        speaker: 'user',
        promptVi: 'Báo rõ phương án xử lý hỏa tốc kịp trước 14 giờ:',
        options: [
          {
            id: 'a',
            intentVi: 'Cam kết xử lý hỏa tốc giao trước 14h',
            romaji: 'Shouchi itashimashita. Sugu ni taiou itashimasu. 14-ji made ni kanarazu otodoke shimasu.',
            romajiChunked: 'Shou-chi i-ta-shi-ma-shi-ta. · Su-gu ni tai-ou i-ta-shi-ma-su. · Juu-yo-ji ma-de ni ka-na-ra-zu o-to-do-ke shi-ma-su.',
            ja: '承知いたしました。すぐに対応いたします。14時までに必ずお届けします。',
            kana: 'しょうちいたしました。すぐにたいおういたします。じゅうよじまでにかならずおとどけします。',
            vi: 'Vâng tôi đã nắm rõ ạ. Tôi sẽ xử lý ngay lập tức và đảm bảo giao tới trước 14 giờ ạ.',
            pitchHint: "'Otodoke shimasu' = giao hàng tới tận nơi."
          },
          {
            id: 'b',
            intentVi: 'Báo nhân viên đang đem bộ dự phòng sang ngay',
            romaji: 'Haisou no chien ga arimashita. Ima, tantousha ga chokusetsu omochi itashimasu.',
            romajiChunked: 'Hai-sou no chi-en ga a-ri-ma-shi-ta. · I-ma, tan-tou-sha ga cho-ku-se-tsu o-mo-chi i-ta-shi-ma-su.',
            ja: '配送の遅延がありました。今、担当者が直接お持ちいたします。',
            kana: 'はいそうのちえんがありました。いま、たんとうしゃがちょくせつおもちいたします。',
            vi: 'Đơn vị vận chuyển bị chậm trễ ạ. Hiện nhân viên phụ trách đang mang trực tiếp sang cho anh ngay!',
            pitchHint: "'Chokusetsu omochi itashimasu' tạo niềm tin rất lớn."
          }
        ]
      },
      {
        id: 'c18-5',
        speaker: 'partner',
        romaji: '14-ji ni maniau nara tasukarimasu. Kongo wa ki o tsukete kudasai ne.',
        romajiChunked: 'Juu-yo-ji ni ma-ni-a-u na-ra ta-su-ka-ri-ma-su. · Kon-go wa ki o tsu-ke-te ku-da-sa-i ne.',
        ja: '14時に間に合うなら助かります。今後は気をつけてくださいね。',
        kana: 'じゅうよじにまにあうならたすかります。こんごはきをつけてくださいね。',
        vi: 'Nếu kịp 14 giờ thì may quá. Lần sau bên bạn lưu ý hơn nhé.',
        pitchHint: "'Maniau' = kịp giờ."
      },
      {
        id: 'c18-6',
        speaker: 'user',
        promptVi: 'Cam kết điều tra nguyên nhân để không tái diễn và cảm ơn khách hàng:',
        options: [
          {
            id: 'a',
            intentVi: 'Tìm nguyên nhân & báo cáo lại chu đáo',
            romaji: "Hai, gen'in o shirabete houkoku shimasu. Gokyouryoku arigatou gozaimasu.",
            romajiChunked: 'Ha-i, gen-in o shi-ra-be-te hou-ko-ku shi-ma-su. · Go-kyou-ryo-ku a-ri-ga-tou go-za-i-ma-su.',
            ja: 'はい、原因を調べて報告します。ご協力ありがとうございます。',
            kana: 'はい、げんいんをしらべてほうこくします。ごきょうりょくありがとうございます。',
            vi: 'Vâng, tôi sẽ tìm hiểu nguyên nhân và báo cáo lại đầy đủ ạ. Cảm ơn anh đã thông cảm!',
            pitchHint: 'Cam kết báo cáo nguyên nhân cho thấy sự chuyên nghiệp.'
          },
          {
            id: 'b',
            intentVi: 'Xin lỗi lại lần nữa & cam kết cẩn trọng hơn',
            romaji: 'Kono tabi wa hontou ni moushiwake gozaimasen deshita. Kongo wa daburu chekku o tettei shimasu.',
            romajiChunked: 'Ko-no ta-bi wa hon-tou ni mou-shi-wa-ke go-za-i-ma-sen de-shi-ta. · Kon-go wa da-bu-ru chek-ku o tet-tei shi-ma-su.',
            ja: 'この度は本当に申し訳ございませんでした。今後はダブルチェックを徹底します。',
            kana: 'このたびはほんとうにもうしわけございませんでした。こんごはだぶるちぇっくをてっていします。',
            vi: 'Lần này thực sự vô cùng xin lỗi anh. Từ nay chúng tôi sẽ kiểm tra chéo hai lần thật chặt chẽ ạ.',
            pitchHint: "'Daburu chekku' = kiểm tra chéo (double check)."
          }
        ]
      },
      {
        id: 'c18-7',
        speaker: 'partner',
        romaji: 'Sugu ni taiou shite kurete arigatou. Yoroshiku tanomimasu yo.',
        romajiChunked: 'Su-gu ni tai-ou shi-te ku-re-te a-ri-ga-tou. · Yo-ro-shi-ku ta-no-mi-ma-su yo.',
        ja: 'すぐに対応してくれてありがとう。よろしく頼みますよ。',
        kana: 'すぐにたいおうしてくれてありがとう。よろしくたのみますよ。',
        vi: 'Cảm ơn bên bạn đã xử lý nhanh chóng nhé. Nhờ bên bạn đấy!',
        pitchHint: 'Khách hàng hạ giọng thân thiện chứng tỏ xử lý thành công!'
      }
    ]
  }
];
