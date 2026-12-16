/* Nội dung học của Tốt: lộ trình, thế cờ, ván đấu kinh điển.
   Mọi thế cờ ở đây được kiểm tra bằng scripts/validate-chess.mjs. */
window.TOT = {
  units: [
    {
      id: 'u1', piece: 'p', name: 'Tốt', title: 'Bàn cờ và cách đi quân',
      lessons: [
        { id: 'l01', title: 'Bàn cờ 64 ô', steps: [
          { t: 'read', h: 'Mỗi ô có một cái tên', p: 'Bàn cờ có 8 cột, gọi từ **a** đến **h**, và 8 hàng, đánh số từ **1** đến **8**. Tên ô ghép cột trước, hàng sau. Ô đang sáng là **e4**.', fen: '8/8/8/8/8/8/8/8 w - - 0 1', marks: ['e4'] },
          { t: 'find', h: 'Chạm vào ô {sq}', p: 'Tìm chữ cái của cột ở mép dưới, rồi dò lên theo số của hàng.', fen: '8/8/8/8/8/8/8/8 w - - 0 1', seq: ['e4', 'b6', 'h1', 'g7'], ok: 'Bạn đã đọc được tọa độ. Mọi nước cờ đều được ghi lại bằng những cái tên này.' },
          { t: 'choice', h: 'Xếp bàn cho đúng', p: 'Khi ngồi vào bàn, ô ở góc dưới bên phải của mỗi người phải là ô màu gì?', opts: ['Ô sáng', 'Ô tối', 'Màu nào cũng được'], a: 0, ok: 'Mẹo nhớ: "trắng bên phải". Xếp sai thì Vua và Hậu sẽ đứng nhầm chỗ.' }
        ] },
        { id: 'l02', title: 'Xe đi thẳng', steps: [
          { t: 'read', h: 'Xe đi theo hàng và cột', p: 'Xe đi thẳng, bao nhiêu ô cũng được, theo chiều ngang hoặc dọc. Đây là mọi ô quân Xe ở d4 có thể tới.', fen: '8/8/8/8/3R4/8/8/8 w - - 0 1', show: 'd4' },
          { t: 'targets', h: 'Xe a1 đi được tới đâu?', p: 'Chạm vào tất cả các ô Xe có thể tới. Lưu ý: Xe không nhảy qua quân khác.', fen: '8/8/8/8/P7/8/8/R7 w - - 0 1', sq: 'a1', ok: 'Quân Tốt cùng màu ở a4 chặn đường, nên Xe chỉ lên được tới a3.' },
          { t: 'move', h: 'Ăn quân', p: 'Một quân ăn quân đối phương bằng cách đi vào đúng ô của nó. Dùng Xe ăn quân Mã đen.', fen: '8/8/8/3n4/8/8/8/3R4 w - - 0 1', line: ['d1d5'], ok: 'Quân Mã bị lấy ra khỏi bàn, Xe đứng vào ô d5.' }
        ] },
        { id: 'l03', title: 'Tượng đi chéo', steps: [
          { t: 'read', h: 'Tượng đi theo đường chéo', p: 'Tượng đi chéo, bao nhiêu ô cũng được. Mỗi bên có hai Tượng: một quân chỉ đi ô sáng, một quân chỉ đi ô tối.', fen: '8/8/8/8/3B4/8/8/8 w - - 0 1', show: 'd4' },
          { t: 'targets', h: 'Tượng c1 đi được tới đâu?', p: 'Chạm vào tất cả các ô Tượng có thể tới.', fen: '8/8/8/8/8/8/8/2B5 w - - 0 1', sq: 'c1', ok: 'Hai đường chéo: một đường ngắn về phía a3, một đường dài tới h6.' },
          { t: 'choice', h: 'Màu ô của Tượng', p: 'Một quân Tượng đang đứng ở ô tối. Nó có bao giờ tới được ô sáng không?', opts: ['Có, sau vài nước', 'Không bao giờ', 'Chỉ khi ăn quân'], a: 1, ok: 'Đi chéo thì màu ô không đổi. Vì vậy có đủ cặp Tượng là một lợi thế.' }
        ] },
        { id: 'l04', title: 'Hậu, quân mạnh nhất', steps: [
          { t: 'read', h: 'Hậu bằng Xe cộng Tượng', p: 'Hậu đi thẳng như Xe và đi chéo như Tượng. Từ giữa bàn, Hậu khống chế tới 27 ô.', fen: '8/8/8/8/3Q4/8/8/8 w - - 0 1', show: 'd4' },
          { t: 'move', h: 'Hậu ăn Xe', p: 'Quân Xe đen đang đứng trên một đường chéo của Hậu. Hãy ăn nó.', fen: '8/8/5r2/8/3Q4/8/8/8 w - - 0 1', line: ['d4f6'], ok: 'Hậu đi chéo từ d4 qua e5 tới f6.' },
          { t: 'choice', h: 'Hậu có nhảy được không?', p: 'Hậu có thể nhảy qua một quân đang chắn đường không?', opts: ['Có', 'Không, chỉ Mã mới nhảy được', 'Chỉ nhảy qua Tốt'], a: 1, ok: 'Hậu, Xe và Tượng đều bị chặn bởi quân đứng trên đường đi.' }
        ] },
        { id: 'l05', title: 'Vua, từng bước một', steps: [
          { t: 'read', h: 'Vua đi một ô mỗi nước', p: 'Vua đi được mọi hướng, nhưng mỗi lần chỉ một ô. Mất Vua là thua, nên Vua không bao giờ được bước vào ô đang bị tấn công.', fen: '8/8/8/8/4K3/8/8/8 w - - 0 1', show: 'e4' },
          { t: 'targets', h: 'Vua e4 đi được tới đâu?', p: 'Xe đen ở d1 đang kiểm soát cả cột d. Chạm vào những ô an toàn cho Vua.', fen: 'k7/8/8/8/4K3/8/8/3r4 w - - 0 1', sq: 'e4', ok: 'Ba ô trên cột d bị Xe kiểm soát, Vua không được vào.' }
        ] },
        { id: 'l06', title: 'Mã nhảy chữ L', steps: [
          { t: 'read', h: 'Hai ô thẳng, một ô ngang', p: 'Mã đi theo hình chữ L: hai ô theo một hướng rồi rẽ một ô. Mã là quân duy nhất nhảy được qua quân khác.', fen: '8/8/8/8/3N4/8/8/8 w - - 0 1', show: 'd4' },
          { t: 'targets', h: 'Mã e4 nhảy được tới đâu?', p: 'Chạm vào cả 8 ô.', fen: '8/8/8/8/4N3/8/8/8 w - - 0 1', sq: 'e4', ok: 'Ở giữa bàn Mã có 8 ô để nhảy. Để ý: Mã luôn đáp xuống ô khác màu với ô nó vừa rời.' },
          { t: 'targets', h: 'Còn Mã ở góc a1?', p: 'Chạm vào các ô Mã có thể tới.', fen: '8/8/8/8/8/8/8/N7 w - - 0 1', sq: 'a1', ok: 'Chỉ còn 2 ô. Người chơi cờ có câu: Mã ở biên là Mã yếu.' },
          { t: 'move', h: 'Nhảy qua hàng Tốt', p: 'Mã b1 bị Tốt của mình vây quanh, nhưng vẫn nhảy qua được. Hãy ăn Tốt đen ở c3.', fen: '8/8/8/8/8/2p5/PPP5/1N6 w - - 0 1', line: ['b1c3'], ok: 'Không quân nào khác làm được việc này.' }
        ] },
        { id: 'l07', title: 'Tốt, nhỏ mà có võ', steps: [
          { t: 'read', h: 'Tốt chỉ tiến, không lùi', p: 'Tốt tiến thẳng một ô. Riêng nước đi đầu tiên, Tốt được chọn tiến hai ô.', fen: '8/8/8/8/8/8/4P3/8 w - - 0 1', show: 'e2' },
          { t: 'targets', h: 'Tốt ăn chéo', p: 'Tốt đi thẳng nhưng ăn quân theo đường chéo, một ô về phía trước. Chạm vào mọi ô Tốt e2 có thể tới.', fen: '8/8/8/8/8/3p4/4P3/8 w - - 0 1', sq: 'e2', ok: 'Hai ô đi thẳng và một ô ăn chéo ở d3.' },
          { t: 'choice', h: 'Tốt bị chặn', p: 'Một quân đứng ngay trước mặt Tốt. Tốt có ăn được quân đó không?', opts: ['Có', 'Không, Tốt chỉ ăn chéo', 'Chỉ khi đó là Tốt'], a: 1, ok: 'Tốt bị chặn thẳng thì đứng yên, cho tới khi có quân để ăn chéo.' }
        ] }
      ]
    },
    {
      id: 'u2', piece: 'n', name: 'Mã', title: 'Luật chơi đầy đủ',
      lessons: [
        { id: 'l08', title: 'Chiếu và ba cách thoát', steps: [
          { t: 'read', h: 'Chiếu là gì?', p: 'Khi Vua bị một quân đối phương tấn công, đó là **chiếu**. Bạn bắt buộc phải thoát chiếu ngay, bằng một trong ba cách: **chạy** Vua, **chặn** đường chiếu, hoặc **ăn** quân đang chiếu.', fen: '4k3/8/8/8/8/8/4r3/3QK3 w - - 0 1', marks: ['e2', 'e1'] },
          { t: 'move', h: 'Cách 1: ăn quân đang chiếu', p: 'Xe đen ở e2 đang chiếu Vua. Hãy ăn nó.', fen: '4k3/8/8/8/8/8/4r3/3QK3 w - - 0 1', line: [['d1e2', 'e1e2']], ok: 'Quân chiếu biến mất, Vua an toàn.' },
          { t: 'move', h: 'Cách 2: chặn đường chiếu', p: 'Xe đen chiếu từ xa theo cột e. Hãy đưa Tượng vào giữa để chặn.', fen: '4k3/8/8/8/4r3/8/3B4/4K3 w - - 0 1', line: ['d2e3'], wrong: 'Chạy Vua cũng thoát chiếu, nhưng bài này tập cách chặn. Đưa Tượng vào ô e3.', ok: 'Chỉ chặn được khi quân chiếu là Xe, Tượng hoặc Hậu. Mã và Tốt chiếu thì không chặn được.' }
        ] },
        { id: 'l09', title: 'Chiếu hết', steps: [
          { t: 'read', h: 'Hết đường thoát là hết ván', p: 'Nếu Vua bị chiếu mà không chạy, không chặn, không ăn được, đó là **chiếu hết**. Ván cờ kết thúc ngay.', fen: 'R5k1/5ppp/8/8/8/8/8/6K1 b - - 0 1', marks: ['a8', 'g8'] },
          { t: 'move', h: 'Chiếu hết trong 1 nước', p: 'Vua đen bị chính hàng Tốt của mình nhốt lại. Tìm nước kết thúc ván cờ.', fen: '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1', mate: 1, ok: 'Xe chiếu dọc hàng 8. Vua không có ô nào để chạy.' },
          { t: 'choice', h: 'Chiếu và chiếu hết', p: 'Điểm khác nhau là gì?', opts: ['Chiếu hết là chiếu bằng Hậu', 'Chiếu thì còn cách thoát, chiếu hết thì không', 'Chiếu hết là chiếu hai lần liền'], a: 1, ok: 'Mục tiêu của cả ván cờ là chiếu hết Vua đối phương.' }
        ] },
        { id: 'l10', title: 'Nhập thành', steps: [
          { t: 'read', h: 'Một nước, hai quân', p: 'Nhập thành là nước duy nhất đi hai quân cùng lúc: Vua đi **hai ô** về phía Xe, Xe nhảy qua đứng cạnh Vua. Vua được an toàn, Xe được ra trận.', fen: 'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1', marks: ['e1', 'g1', 'h1', 'f1'] },
          { t: 'move', h: 'Nhập thành cánh Vua', p: 'Chạm vào Vua, rồi chạm vào ô g1.', fen: 'r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1', line: ['e1g1'], wrong: 'Đó là một nước hợp lệ, nhưng chưa phải nhập thành cánh Vua. Đưa Vua từ e1 sang g1.', ok: 'Vua về g1, Xe tự động sang f1.' },
          { t: 'choice', h: 'Khi nào không được nhập thành?', p: 'Chọn trường hợp bị cấm.', opts: ['Vua đang bị chiếu', 'Bạn đã mất Hậu', 'Đối phương đã nhập thành trước'], a: 0, ok: 'Cũng bị cấm nếu Vua hoặc Xe đó đã từng di chuyển, có quân đứng giữa, hoặc Vua phải đi ngang qua ô bị tấn công.' }
        ] },
        { id: 'l11', title: 'Bắt tốt qua đường', steps: [
          { t: 'read', h: 'Luật lạ nhất của cờ vua', p: 'Tốt đen vừa tiến hai ô từ d7 xuống d5, lướt ngang qua tầm ăn của Tốt trắng. Ngay nước sau, và chỉ nước đó thôi, Tốt trắng được ăn như thể Tốt đen mới tiến một ô.', fen: '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1', marks: ['d5', 'd6'] },
          { t: 'move', h: 'Bắt tốt qua đường', p: 'Đưa Tốt e5 lên d6. Tốt đen ở d5 sẽ bị ăn.', fen: '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1', line: ['e5d6'], ok: 'Tốt trắng đáp xuống d6, còn Tốt đen ở d5 biến mất. Bỏ qua nước này thì mất quyền.' }
        ] },
        { id: 'l12', title: 'Phong cấp', steps: [
          { t: 'read', h: 'Tốt hóa Hậu', p: 'Tốt đi tới hàng cuối cùng sẽ được đổi thành Hậu, Xe, Tượng hoặc Mã. Gần như lúc nào người ta cũng chọn Hậu.', fen: '8/4P1k1/8/8/8/8/8/4K3 w - - 0 1', marks: ['e7', 'e8'] },
          { t: 'move', h: 'Phong Hậu', p: 'Đẩy Tốt lên e8 và chọn Hậu.', fen: '8/4P1k1/8/8/8/8/8/4K3 w - - 0 1', line: ['e7e8q'], wrong: 'Hãy đẩy Tốt e7 lên e8 và chọn Hậu, quân mạnh nhất.', ok: 'Một quân Tốt 1 điểm vừa thành quân Hậu 9 điểm. Đây là lý do Tốt thông rất nguy hiểm.' }
        ] },
        { id: 'l13', title: 'Hòa vì hết nước đi', steps: [
          { t: 'choice', h: 'Đen tới lượt. Kết quả là gì?', p: 'Vua đen không bị chiếu, nhưng mọi ô xung quanh đều bị kiểm soát. Đen không còn nước đi hợp lệ nào.', fen: '7k/5Q2/6K1/8/8/8/8/8 b - - 0 1', opts: ['Trắng thắng', 'Hòa', 'Đen mất lượt, Trắng đi tiếp'], a: 1, ok: 'Thế này gọi là **pat** (hết nước đi). Ván cờ hòa, dù Trắng hơn hẳn một Hậu.' },
          { t: 'move', h: 'Đừng để hòa', p: 'Trắng hơn một Hậu. Tìm nước chiếu hết, tránh nước làm Đen hết đường đi.', fen: '7k/4Q3/6K1/8/8/8/8/8 w - - 0 1', mate: 1, ok: 'Khi hơn nhiều quân, trước mỗi nước hãy tự hỏi: đối phương còn nước đi không?' }
        ] }
      ]
    },
    {
      id: 'u3', piece: 'b', name: 'Tượng', title: 'Giá trị quân và khai cuộc',
      lessons: [
        { id: 'l14', title: 'Giá trị các quân', steps: [
          { t: 'read', h: 'Bảng điểm cần thuộc', p: '**Tốt 1 · Mã 3 · Tượng 3 · Xe 5 · Hậu 9.** Vua không tính điểm vì mất Vua là thua. Dùng bảng này để biết một lần đổi quân là lời hay lỗ.', fen: '4k3/8/8/8/8/8/8/1NBRQK2 w - - 0 1' },
          { t: 'choice', h: 'Đổi quân', p: 'Bạn mất một Xe và ăn lại được một Tượng. Lời hay lỗ?', opts: ['Lời 2 điểm', 'Hòa vốn', 'Lỗ 2 điểm'], a: 2, ok: 'Xe 5 điểm đổi lấy Tượng 3 điểm. Người chơi cờ gọi đây là mất chất.' },
          { t: 'move', h: 'Ăn quân nào?', p: 'Tượng trắng ăn được cả Xe lẫn Mã. Chọn quân đáng giá hơn.', fen: '4k3/8/1r3n2/8/3B4/8/8/4K3 w - - 0 1', line: ['d4b6'], wrong: 'Mã chỉ đáng 3 điểm. Còn quân nào đáng giá hơn?', ok: 'Xe 5 điểm, Mã 3 điểm.' }
        ] },
        { id: 'l15', title: 'Ba nguyên tắc khai cuộc', steps: [
          { t: 'read', h: 'Mười nước đầu tiên', p: '**1.** Chiếm trung tâm bằng Tốt. **2.** Đưa Mã và Tượng ra khỏi hàng cuối. **3.** Nhập thành sớm để Vua an toàn. Bốn ô đang sáng là trung tâm.', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', marks: ['d4', 'e4', 'd5', 'e5'] },
          { t: 'move', h: 'Chiếm trung tâm', p: 'Đi nước đầu tiên: đẩy một Tốt vào trung tâm.', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', line: [['e2e4', 'd2d4']], wrong: 'Hãy đẩy Tốt e hoặc Tốt d lên hai ô để chiếm trung tâm.', ok: 'Tốt ở trung tâm mở đường cho Tượng và Hậu, đồng thời giành không gian.' },
          { t: 'move', h: 'Phát triển quân', p: 'Sau 1.e4 e5. Đưa Mã cánh Vua ra ô tốt nhất, vừa phát triển vừa tấn công Tốt e5.', fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', line: ['g1f3'], wrong: 'Tìm nước Mã vừa ra quân vừa tấn công Tốt e5.', ok: 'Mf3 là nước thứ hai phổ biến nhất trong lịch sử cờ vua.' },
          { t: 'choice', h: 'Nước nào đi ngược nguyên tắc?', p: 'Chọn cách khai cuộc kém nhất.', opts: ['Đưa Mã ra f3 và c3', 'Đẩy liền hai Tốt biên a và h', 'Nhập thành trong 10 nước đầu'], a: 1, ok: 'Tốt biên không tranh trung tâm, cũng không giúp quân nào ra trận.' }
        ] },
        { id: 'l16', title: 'Bẫy chiếu hết 4 nước', steps: [
          { t: 'read', h: 'Cái bẫy ai mới chơi cũng gặp', p: 'Hậu và Tượng trắng cùng nhắm vào **f7**, ô yếu nhất của Đen vì chỉ có Vua bảo vệ.', fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3', marks: ['f7', 'h5', 'c4'] },
          { t: 'move', h: 'Đen vừa đi sai', p: 'Đen đưa Mã ra f6 để đuổi Hậu mà quên mất ô f7. Kết thúc ván cờ.', fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', mate: 1, ok: 'Hậu ăn f7 và được Tượng c4 bảo vệ, nên Vua không ăn lại được.' },
          { t: 'move', h: 'Bây giờ bạn cầm Đen', p: 'Hậu trắng đang dọa chiếu hết ở f7. Tìm một nước phòng thủ.', fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3', line: [['g7g6', 'd8e7', 'd8f6']], wrong: 'Sau nước đó Trắng vẫn ăn được f7 và chiếu hết. Hãy chặn Hậu hoặc bảo vệ thêm cho f7.', ok: 'Đã đỡ được. Hậu trắng ra quá sớm và sắp bị đuổi chạy vòng quanh.' }
        ] }
      ]
    },
    {
      id: 'u4', piece: 'r', name: 'Xe', title: 'Chiến thuật cơ bản',
      lessons: [
        { id: 'l17', title: 'Đòn đôi', steps: [
          { t: 'read', h: 'Một quân, hai mục tiêu', p: '**Đòn đôi** là khi một quân tấn công hai quân đối phương cùng lúc. Đối phương chỉ cứu được một. Mã là chuyên gia của đòn này.', fen: 'r3k3/2N5/8/8/8/8/8/4K3 b - - 0 1', marks: ['c7', 'a8', 'e8'] },
          { t: 'move', h: 'Mã chiếu Vua, bắt Xe', p: 'Tìm ô để Mã tấn công cả Vua lẫn Xe.', fen: 'r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1', line: ['b5c7', 'e8d7', 'c7a8'], ok: 'Vua buộc phải chạy khỏi nước chiếu, và Xe rơi.' },
          { t: 'move', h: 'Tốt cũng biết đòn đôi', p: 'Đẩy Tốt để tấn công Xe và Mã cùng lúc.', fen: '4k3/8/8/2r1n3/8/3P4/8/4K3 w - - 0 1', line: ['d3d4'], ok: 'Tốt chỉ đáng 1 điểm nên đối phương không dám đổi. Một trong hai quân sẽ mất.' }
        ] },
        { id: 'l18', title: 'Ghim quân', steps: [
          { t: 'read', h: 'Đứng yên hoặc mất quân lớn', p: '**Ghim** là tấn công một quân đang che cho quân giá trị hơn ở phía sau. Nếu phía sau là Vua, quân bị ghim không được phép rời chỗ.', fen: '4k3/8/2n5/1B6/8/8/8/4K3 b - - 0 1', marks: ['b5', 'c6', 'e8'] },
          { t: 'move', h: 'Ghim Mã vào Vua', p: 'Đưa Tượng tới ô nhìn xuyên qua Mã, thẳng tới Vua đen.', fen: '4k3/8/2n5/8/8/8/8/4KB2 w - - 0 1', line: ['f1b5'], ok: 'Mã c6 giờ bị ghim chặt: nó mà đi thì Vua bị chiếu, nên luật không cho phép.' },
          { t: 'choice', h: 'Tận dụng thế ghim', p: 'Đối phương có một quân bị ghim. Nên làm gì tiếp?', opts: ['Ăn ngay quân bị ghim', 'Đưa thêm quân tới tấn công nó', 'Rút quân ghim về'], a: 1, ok: 'Quân bị ghim không chạy được. Dồn thêm quân tấn công cho tới khi đối phương không bảo vệ nổi.' }
        ] },
        { id: 'l19', title: 'Đòn xiên', steps: [
          { t: 'read', h: 'Ngược với ghim', p: 'Trong **đòn xiên**, quân giá trị hơn đứng phía trước. Nó buộc phải tránh, và quân đứng sau bị ăn.', fen: '8/8/8/1q2k2R/8/8/8/4K3 b - - 0 1', marks: ['h5', 'e5', 'b5'] },
          { t: 'move', h: 'Xiên Vua để bắt Hậu', p: 'Vua và Hậu đen đang đứng trên cùng một hàng. Chiếu sao cho Hậu nằm sau lưng Vua.', fen: '8/8/8/1q2k3/8/8/8/4K2R w - - 0 1', line: ['h1h5', 'e5e6', 'h5b5'], ok: 'Vua phải rời hàng 5, và Xe ăn Hậu.' }
        ] },
        { id: 'l20', title: 'Tấn công mở', steps: [
          { t: 'read', h: 'Quân đi, đường mở', p: 'Tượng e4 đang che đường của Xe e1. Khi Tượng rời đi, Xe lập tức tấn công Hậu đen. Nếu Tượng rời đi **kèm nước chiếu**, Đen không kịp cứu Hậu.', fen: '6k1/4q2p/8/8/4B3/8/8/4R1K1 w - - 0 1', marks: ['e1', 'e4', 'e7'] },
          { t: 'move', h: 'Mở đường cho Xe', p: 'Đi Tượng tới ô vừa chiếu Vua, vừa mở cột e.', fen: '6k1/4q2p/8/8/4B3/8/8/4R1K1 w - - 0 1', line: ['e4h7', 'g8h7', 'e1e7'], wrong: 'Tìm nước Tượng có kèm chiếu, để Đen không kịp rút Hậu.', ok: 'Trắng mất Tượng 3 điểm, được Hậu 9 điểm.' }
        ] }
      ]
    },
    {
      id: 'u5', piece: 'q', name: 'Hậu', title: 'Các thế chiếu hết mẫu',
      lessons: [
        { id: 'l21', title: 'Chiếu hết hàng ngang cuối', steps: [
          { t: 'read', h: 'Vua bị nhốt sau hàng Tốt', p: 'Ba Tốt trước mặt bảo vệ Vua, nhưng cũng chắn luôn đường chạy. Một quân Xe hoặc Hậu xuống được hàng cuối là hết cờ.', fen: '3R2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1', marks: ['d8', 'g8'] },
          { t: 'move', h: 'Chiếu hết trong 1 nước', p: 'Xe đen là quân duy nhất canh hàng 8.', fen: '3r2k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', mate: 1, ok: 'Ăn quân canh gác và chiếu hết cùng lúc.' },
          { t: 'choice', h: 'Phòng từ xa', p: 'Cách đơn giản nhất để tránh bị chiếu hết hàng cuối?', opts: ['Đẩy một Tốt trước Vua lên một ô để mở cửa thoát', 'Không bao giờ nhập thành', 'Luôn giữ Hậu cạnh Vua'], a: 0, ok: 'Một nước như h3 hoặc g3 cho Vua một ô để thở.' }
        ] },
        { id: 'l22', title: 'Chiếu hết ngạt', steps: [
          { t: 'read', h: 'Vua chết ngạt giữa quân mình', p: 'Vua bị chính quân nhà vây kín. Chỉ có Mã, quân nhảy được qua đầu quân khác, mới tung được đòn kết liễu.', fen: '6rk/5Npp/8/8/8/8/8/6K1 b - - 0 1', marks: ['f7', 'h8'] },
          { t: 'move', h: 'Chiếu hết trong 1 nước', p: 'Tìm ô để Mã chiếu Vua.', fen: '6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', mate: 1, ok: 'Xe g8 và hai Tốt chiếm hết mọi ô thoát. Không quân nào ăn được Mã.' }
        ] },
        { id: 'l23', title: 'Hai Xe lùa Vua', steps: [
          { t: 'read', h: 'Kỹ thuật cầu thang', p: 'Một Xe khóa một hàng để Vua không quay lại được. Xe kia chiếu ở hàng kế tiếp. Cứ thế đẩy Vua ra mép bàn.', fen: '7k/R7/8/8/8/8/8/1R4K1 w - - 0 1', marks: ['a7', 'b1'] },
          { t: 'move', h: 'Chiếu hết trong 1 nước', p: 'Xe a7 đã khóa hàng 7. Đưa Xe còn lại lên chiếu.', fen: '7k/R7/8/8/8/8/8/1R4K1 w - - 0 1', mate: 1, ok: 'Hàng 7 và hàng 8 đều bị khóa. Vua hết đường.' },
          { t: 'move', h: 'Chiếu hết trong 2 nước', p: 'Vua đen chưa bị khóa. Đi một Xe khóa hàng trước, rồi mới chiếu.', fen: '7k/8/R7/8/8/8/8/1R4K1 w - - 0 1', mate: 2, wrong: 'Sau nước đó Vua đen thoát khỏi mép bàn. Hãy khóa hàng 7 trước.', ok: 'Khóa trước, chiếu sau. Thuộc kỹ thuật này là thắng mọi ván hơn hai Xe.' }
        ] },
        { id: 'l24', title: 'Hậu và Vua phối hợp', steps: [
          { t: 'read', h: 'Hậu cần Vua giúp', p: 'Một mình Hậu không chiếu hết được. Hậu dồn Vua đối phương ra mép bàn, Vua mình tiến lại gần, rồi Hậu chiếu ở ô được Vua bảo vệ.', fen: '7k/6Q1/5K2/8/8/8/8/8 b - - 0 1', marks: ['g7', 'f6'] },
          { t: 'move', h: 'Chiếu hết trong 1 nước', p: 'Vua trắng đã ở đủ gần. Đưa Hậu vào ô quyết định.', fen: '7k/8/5K2/8/8/8/8/6Q1 w - - 0 1', mate: 1, ok: 'Hậu đứng sát Vua đen mà không bị ăn, vì đã có Vua trắng bảo vệ.' }
        ] }
      ]
    },
    {
      id: 'u6', piece: 'k', name: 'Vua', title: 'Tàn cuộc',
      lessons: [
        { id: 'l25', title: 'Quy tắc ô vuông', steps: [
          { t: 'read', h: 'Vua có đuổi kịp Tốt không?', p: 'Vẽ một hình vuông từ ô Tốt đang đứng tới hàng phong cấp. Nếu Vua đối phương bước được vào hình vuông đó, nó đuổi kịp Tốt. Không cần đếm từng nước.', fen: '8/8/5k2/1P6/8/8/8/7K b - - 0 1', marks: ['b5', 'c5', 'd5', 'e5', 'b6', 'c6', 'd6', 'e6', 'b7', 'c7', 'd7', 'e7', 'b8', 'c8', 'd8', 'e8'] },
          { t: 'choice', h: 'Đen đi trước', p: 'Vua đen đang ở f6, ngay ngoài hình vuông. Nó có bắt kịp Tốt b5 không?', fen: '8/8/5k2/1P6/8/8/8/7K b - - 0 1', marks: ['b5', 'c5', 'd5', 'e5', 'b6', 'c6', 'd6', 'e6', 'b7', 'c7', 'd7', 'e7', 'b8', 'c8', 'd8', 'e8'], opts: ['Có, vì Vua bước vào được hình vuông', 'Không, Tốt chạy nhanh hơn', 'Tùy vào Vua trắng'], a: 0, ok: 'Vua bước sang e7 là đã vào hình vuông, và sẽ tới b8 vừa kịp lúc Tốt phong cấp.' }
        ] },
        { id: 'l26', title: 'Đối Vua', steps: [
          { t: 'read', h: 'Ai phải đi, người đó nhường đường', p: 'Hai Vua đứng đối mặt, cách nhau đúng một ô, gọi là **đối Vua**. Bên phải đi tiếp sẽ buộc phải bước sang ngang hoặc lùi lại. Trong tàn cuộc Tốt, đây thường là ranh giới giữa thắng và hòa.', fen: '8/8/4k3/8/4K3/8/8/8 b - - 0 1', marks: ['e4', 'e6'] },
          { t: 'move', h: 'Giành thế đối Vua', p: 'Đưa Vua trắng tới ô đối mặt với Vua đen, cách một ô.', fen: '8/8/4k3/8/8/4K3/8/8 w - - 0 1', line: ['e3e4'], wrong: 'Hai Vua phải cùng cột và cách nhau đúng một ô.', ok: 'Giờ tới lượt Đen, và Vua đen buộc phải nhường đường.' }
        ] },
        { id: 'l27', title: 'Đưa Tốt về đích', steps: [
          { t: 'read', h: 'Vua dẫn đường cho Tốt', p: 'Trong tàn cuộc, Vua trở thành quân tấn công. Vua đi trước chiếm ô, Tốt theo sau. Đi sai thứ tự một nước là đủ để từ thắng thành hòa.', fen: '1k6/8/1PK5/8/8/8/8/8 w - - 0 1', marks: ['b6', 'c6'] },
          { t: 'move', h: 'Trắng đi và thắng', p: 'Chỉ có một nước thắng. Mọi nước khác đều để Vua đen ăn mất Tốt.', fen: '1k6/8/1PK5/8/8/8/8/8 w - - 0 1', line: ['b6b7', 'b8a7', 'c6c7'], wrong: 'Sau nước đó Vua đen bước lên b7 và ăn Tốt. Thử lại.', ok: 'Vua trắng canh ô b8, Tốt phong Hậu ở nước sau.' }
        ] }
      ]
    }
  ],

  puzzles: [
    { id: 'p01', theme: 'mate', name: 'Hàng ngang cuối', goal: 'Trắng đi, chiếu hết trong 1 nước', lv: 1, fen: '6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1', mate: 1, ok: 'Ba Tốt của Đen chắn hết đường chạy của Vua.' },
    { id: 'p02', theme: 'endgame', name: 'Hậu và Vua', goal: 'Trắng đi, chiếu hết trong 1 nước', lv: 1, fen: '6k1/8/5QK1/8/8/8/8/8 w - - 0 1', mate: 1, ok: 'Vua trắng lấy hết các ô thoát ở hàng 7.' },
    { id: 'p03', theme: 'tactic', name: 'Đòn đôi của Mã', goal: 'Trắng đi, thắng Hậu', lv: 2, fen: '3q3k/8/8/6N1/8/8/8/6K1 w - - 0 1', line: ['g5f7', 'h8g8', 'f7d8'], ok: 'Mã chiếu Vua và bắt Hậu cùng lúc. Vua phải chạy, Hậu rơi.' },
    { id: 'p04', theme: 'tactic', name: 'Quân không ai giữ', goal: 'Trắng đi, ăn quân không được bảo vệ', lv: 1, fen: '4k3/8/6p1/3b3n/8/8/8/3QK3 w - - 0 1', line: ['d1d5'], wrong: 'Mã h5 được Tốt g6 bảo vệ. Ăn nó là mất Hậu.', ok: 'Tượng d5 không có quân nào bảo vệ. Trước khi ăn, luôn kiểm tra xem quân đó có người giữ không.' },
    { id: 'p05', theme: 'mate', name: 'Hai Xe', goal: 'Trắng đi, chiếu hết trong 1 nước', lv: 1, fen: 'k7/7R/8/8/8/8/8/K5R1 w - - 0 1', mate: 1, ok: 'Một Xe khóa hàng 7, Xe kia chiếu ở hàng 8.' },
    { id: 'p06', theme: 'mate', name: 'Ô f7', goal: 'Trắng đi, chiếu hết trong 1 nước', lv: 1, fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', mate: 1, ok: 'Hậu ăn f7 dưới sự bảo vệ của Tượng c4.' },
    { id: 'p07', theme: 'tactic', name: 'Tượng xiên', goal: 'Trắng đi, thắng Xe', lv: 2, fen: 'r7/8/2k5/8/8/8/8/4KB2 w - - 0 1', line: ['f1g2', 'c6c7', 'g2a8'], ok: 'Vua và Xe nằm trên cùng một đường chéo. Vua tránh ra, Xe rơi.' },
    { id: 'p08', theme: 'tactic', name: 'Mã mở đường', goal: 'Trắng đi, thắng Hậu', lv: 3, fen: '4q1k1/5ppp/8/8/4N3/8/8/4R1K1 w - - 0 1', line: ['e4f6', 'g7f6', 'e1e8'], ok: 'Mã chiếu Vua và mở cột e cho Xe. Đen ăn Mã thì mất Hậu.' },
    { id: 'p09', theme: 'endgame', name: 'Phong cấp', goal: 'Trắng đi, chiếu hết trong 1 nước', lv: 2, fen: '7k/4P2p/6pK/8/8/8/8/8 w - - 0 1', mate: 1, ok: 'Tốt phong cấp và chiếu hết ngay trên hàng 8.' },
    { id: 'p10', theme: 'mate', name: 'Cầu thang', goal: 'Trắng đi, chiếu hết trong 2 nước', lv: 2, fen: '7k/8/R7/8/8/8/8/1R4K1 w - - 0 1', mate: 2, wrong: 'Sau nước đó Vua đen thoát khỏi mép bàn. Hãy khóa hàng 7 trước.', ok: 'Khóa hàng 7 trước, chiếu ở hàng 8 sau.' },
    { id: 'p11', theme: 'mate', name: 'Thí Hậu', goal: 'Trắng đi, chiếu hết trong 2 nước', lv: 3, fen: '3r2k1/5ppp/8/8/8/8/4Q1PP/4R1K1 w - - 0 1', mate: 2, wrong: 'Chưa đủ mạnh. Tìm một nước chiếu buộc Xe đen phải rời vị trí canh gác.', ok: 'Hậu thí mình để kéo Xe đen ra, rồi Xe trắng chiếu hết ở hàng cuối.' },
    { id: 'p12', theme: 'tactic', name: 'Hậu chiếu bắt quân', goal: 'Trắng đi, thắng Tượng', lv: 2, fen: '6k1/5p1p/8/8/1b6/8/8/3Q2K1 w - - 0 1', line: ['d1g4', 'g8h8', 'g4b4'], ok: 'Hậu chiếu trên cột g và nhìn ngang sang Tượng b4.' },
    { id: 'p13', theme: 'mate', name: 'Xe và Mã', goal: 'Trắng đi, chiếu hết trong 1 nước', lv: 2, fen: '7k/7p/5N2/8/8/8/8/6RK w - - 0 1', mate: 1, ok: 'Mã bảo vệ Xe ở g8 và lấy luôn các ô thoát.' },
    { id: 'p14', theme: 'endgame', name: 'Tốt về đích', goal: 'Trắng đi và thắng', lv: 3, fen: '1k6/8/1PK5/8/8/8/8/8 w - - 0 1', line: ['b6b7', 'b8a7', 'c6c7'], wrong: 'Sau nước đó Vua đen ăn được Tốt. Thử lại.', ok: 'Đẩy Tốt trước, rồi Vua canh ô phong cấp.' }
  ],

  /* Ván đấu kinh điển. Nước đi theo ký hiệu quốc tế, app tự đổi sang chữ Việt khi hiển thị. */
  classics: [
    {
      id: 'c1', name: 'Ván cờ ở nhà hát', white: 'Paul Morphy', black: 'Công tước Brunswick và Bá tước Isouard', place: 'Paris, 1858',
      blurb: 'Morphy đánh ván này trong lúc xem opera. 17 nước, mẫu mực về phát triển quân nhanh.',
      query: 'Morphy Opera Game 1858',
      moves: 'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#',
      notes: { 7: 'Tượng ra c4, nhắm ngay vào f7.', 13: 'Hậu b3 tấn công cùng lúc b7 và f7: một đòn đôi.', 19: 'Thí Mã để mở đường. Trắng đã ra hết quân, Đen thì chưa.', 23: 'Nhập thành cánh Hậu, Xe vào cột d ngay lập tức.', 31: 'Thí Hậu. Mã đen buộc phải ăn.', 33: 'Chiếu hết. Trắng chỉ còn Xe và Tượng, nhưng quân nào cũng tham chiến.' }
    },
    {
      id: 'c2', name: 'Ván cờ bất tử', white: 'Adolf Anderssen', black: 'Lionel Kieseritzky', place: 'London, 1851',
      blurb: 'Trắng thí cả hai Xe và Hậu, rồi chiếu hết bằng ba quân nhẹ.',
      query: 'Anderssen Kieseritzky Immortal Game 1851',
      moves: 'e4 e5 f4 exf4 Bc4 Qh4+ Kf1 b5 Bxb5 Nf6 Nf3 Qh6 d3 Nh5 Nh4 Qg5 Nf5 c6 g4 Nf6 Rg1 cxb5 h4 Qg6 h5 Qg5 Qf3 Ng8 Bxf4 Qf6 Nc3 Bc5 Nd5 Qxb2 Bd6 Bxg1 e5 Qxa1+ Ke2 Na6 Nxg7+ Kd8 Qf6+ Nxf6 Be7#',
      notes: { 3: 'Gambit Vua: Trắng thí Tốt để mở cột f.', 21: 'Trắng bỏ luôn quân Tượng để giành thời gian tấn công.', 35: 'Tượng d6. Trắng mặc kệ cả hai Xe.', 39: 'Đen đã ăn hai Xe, nhưng Hậu đen đang ở rất xa Vua mình.', 43: 'Thí nốt Hậu để kéo Mã đen ra khỏi ô canh e7.', 45: 'Chiếu hết bằng hai Mã và một Tượng.' }
    },
    {
      id: 'c3', name: 'Ván cờ thế kỷ', white: 'Donald Byrne', black: 'Bobby Fischer', place: 'New York, 1956',
      blurb: 'Fischer khi đó 13 tuổi, thí Hậu ở nước 17 và thắng bằng một cơn mưa chiếu.',
      query: 'Byrne Fischer Game of the Century 1956',
      moves: 'Nf3 Nf6 c4 g6 Nc3 Bg7 d4 O-O Bf4 d5 Qb3 dxc4 Qxc4 c6 e4 Nbd7 Rd1 Nb6 Qc5 Bg4 Bg5 Na4 Qa3 Nxc3 bxc3 Nxe4 Bxe7 Qb6 Bc4 Nxc3 Bc5 Rfe8+ Kf1 Be6 Bxb6 Bxc4+ Kg1 Ne2+ Kf1 Nxd4+ Kg1 Ne2+ Kf1 Nc3+ Kg1 axb6 Qb4 Ra4 Qxb6 Nxd1 h3 Rxa2 Kh2 Nxf2 Re1 Rxe1 Qd8+ Bf8 Nxe1 Bd5 Nf3 Ne4 Qb8 b5 h4 h5 Ne5 Kg7 Kg1 Bc5+ Kf1 Ng3+ Ke1 Bb4+ Kd1 Bb3+ Kc1 Ne2+ Kb1 Nc3+ Kc1 Rc2#',
      notes: { 22: 'Mã ra biên, một nước thí quân rất khó thấy. Ăn Mã thì Trắng mất Tốt e4 và sụp trung tâm.', 34: 'Tượng e6: Fischer để mặc Hậu bị ăn.', 36: 'Tượng ăn c4 kèm chiếu. Từ đây Mã và Tượng đen liên tục chiếu mở.', 46: 'Sau loạt chiếu, Đen có Xe, hai Tượng và một Tốt đổi lấy Hậu.', 82: 'Chiếu hết. Hậu trắng đứng ở b8, không giúp được gì.' }
    }
  ]
};
