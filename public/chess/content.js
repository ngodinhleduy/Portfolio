/* Nội dung học của Tốt: lộ trình, thế cờ, ván đấu kinh điển.
   Mọi thế cờ ở đây được kiểm tra bằng scripts/validate-chess.mjs.
   Thứ tự bài học có thể đổi, nhưng không đổi id: tiến độ của người học được lưu theo id. */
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
          { t: 'move', h: 'Cách 2: chặn đường chiếu', p: 'Xe đen chiếu từ xa theo cột e. Hãy đưa Tượng vào giữa để chặn.', fen: '4k3/8/8/8/4r3/8/8/3BK3 w - - 0 1', line: ['d1e2'], wrong: 'Chạy Vua cũng thoát chiếu, nhưng bài này tập cách chặn. Đưa Tượng vào ô e2.', ok: 'Chỉ chặn được khi quân chiếu là Xe, Tượng hoặc Hậu. Mã và Tốt chiếu thì không chặn được.' }
        ] },
        { id: 'l28', title: 'Thoát chiếu: chọn cách nào?', steps: [
          { t: 'read', h: 'Ba cách, nhưng không ngang nhau', p: 'Thoát được chiếu là chưa đủ, hãy chọn cách có lợi nhất. Ăn được quân đang chiếu mà không mất gì thì thường là tốt nhất. Muốn chặn thì quân chặn phải được bảo vệ. Riêng Mã chiếu thì không chặn được: chỉ có chạy Vua hoặc ăn Mã.', fen: '4k3/8/8/8/8/5n2/8/4K3 w - - 0 1', marks: ['f3', 'e1'] },
          { t: 'targets', h: 'Cách 3: chạy Vua', p: 'Mã đen đang chiếu và không quân nào ăn được nó. Chạm vào mọi ô Vua có thể chạy tới.', fen: '4k3/8/8/8/8/5n2/8/4K3 w - - 0 1', sq: 'e1', ok: 'Ô d2 cũng nằm trong tầm của Mã nên Vua không vào được. Còn lại bốn ô an toàn.' },
          { t: 'move', h: 'Chọn cách có lợi nhất', p: 'Xe đen chiếu theo cột e. Vua chạy được, Mã chặn được, nhưng có một cách tốt hơn hẳn.', fen: '4k3/ppp5/8/8/4r3/2N5/PPP5/4K3 w - - 0 1', line: ['c3e4'], wrong: 'Nước đó thoát chiếu, nhưng bỏ lỡ cả một quân Xe. Quân nào của bạn ăn được Xe e4?', ok: 'Mã ăn Xe: vừa hết chiếu, vừa lời 5 điểm.' },
          { t: 'choice', h: 'Khi Mã chiếu', p: 'Quân chiếu là Mã. Cách thoát nào không bao giờ dùng được?', opts: ['Chạy Vua', 'Chặn đường chiếu', 'Ăn quân Mã'], a: 1, ok: 'Mã nhảy qua đầu mọi quân, nên không có đường nào để chặn.' }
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
        ] },
        { id: 'l29', title: 'Những kiểu hòa khác', steps: [
          { t: 'read', h: 'Không đủ quân để chiếu hết', p: 'Ván cờ hòa ngay khi không bên nào còn đủ quân để chiếu hết: Vua đấu Vua, Vua và một Tượng đấu Vua, Vua và một Mã đấu Vua. Còn một Tốt, một Xe hay một Hậu thì vẫn thắng được.', fen: '8/8/4k3/8/8/3KB3/8/8 w - - 0 1' },
          { t: 'choice', h: 'Còn thắng được không?', p: 'Trắng còn Vua và một Mã, Đen chỉ còn Vua.', fen: '8/8/4k3/8/8/3KN3/8/8 w - - 0 1', opts: ['Trắng thắng vì hơn quân', 'Hòa, vì một Mã không thể chiếu hết', 'Tùy vào bên nào đi trước'], a: 1, ok: 'Một Mã hoặc một Tượng đơn độc không bao giờ tạo được thế chiếu hết. Hơn quân chưa chắc đã thắng.' },
          { t: 'read', h: 'Lặp lại ba lần và luật 50 nước', p: 'Nếu cùng một thế cờ xuất hiện **ba lần**, với cùng bên tới lượt, người chơi được quyền xin hòa. Ván cờ cũng hòa nếu qua **50 nước** liên tiếp của mỗi bên mà không quân nào bị ăn và không Tốt nào tiến.' },
          { t: 'choice', h: 'Kiểm tra nhanh', p: 'Đối phương cứ chiếu qua chiếu lại, và cùng một thế cờ đã xuất hiện ba lần. Kết quả?', opts: ['Bên chiếu thắng', 'Hòa, nếu một bên yêu cầu', 'Bên bị chiếu thắng'], a: 1, ok: 'Đây là cách cứu ván quen thuộc của bên yếu hơn. Bạn sẽ gặp lại nó trong bài chiếu vĩnh viễn.' }
        ] }
      ]
    },
    {
      id: 'u3', piece: 'n', name: 'Mã', title: 'Tấn công và phòng thủ',
      lessons: [
        { id: 'l14', title: 'Giá trị các quân', steps: [
          { t: 'read', h: 'Bảng điểm cần thuộc', p: '**Tốt 1 · Mã 3 · Tượng 3 · Xe 5 · Hậu 9.** Vua không tính điểm vì mất Vua là thua. Dùng bảng này để biết một lần đổi quân là lời hay lỗ.', fen: '6k1/8/8/8/8/8/8/1NBRQK2 w - - 0 1' },
          { t: 'choice', h: 'Đổi quân', p: 'Bạn mất một Xe và ăn lại được một Tượng. Lời hay lỗ?', opts: ['Lời 2 điểm', 'Hòa vốn', 'Lỗ 2 điểm'], a: 2, ok: 'Xe 5 điểm đổi lấy Tượng 3 điểm. Người chơi cờ gọi đây là mất chất.' },
          { t: 'move', h: 'Ăn quân nào?', p: 'Tượng trắng ăn được cả Xe lẫn Mã. Chọn quân đáng giá hơn.', fen: '4k3/8/1r3n2/8/3B4/8/8/4K3 w - - 0 1', line: ['d4b6'], wrong: 'Mã chỉ đáng 3 điểm. Còn quân nào đáng giá hơn?', ok: 'Xe 5 điểm, Mã 3 điểm.' }
        ] },
        { id: 'l30', title: 'Tấn công và ăn quân', steps: [
          { t: 'read', h: 'Quân treo là quân dễ mất', p: 'Một quân **bị tấn công** khi đối phương có thể ăn nó ở nước sau. Quân không được quân nào bảo vệ gọi là **quân treo**. Ở đây Xe trắng tấn công Mã đen, và Mã đang treo.', fen: '4k3/8/8/3n4/8/8/8/3RK3 w - - 0 1', marks: ['d1', 'd5'] },
          { t: 'choice', h: 'Hậu đang tấn công mấy quân?', p: 'Đếm các quân đen nằm trên đường đi của Hậu d4 mà không bị quân nào che.', fen: '3nk3/r5p1/5p2/8/3Q3b/8/8/6K1 w - - 0 1', opts: ['2 quân', '3 quân', '4 quân'], a: 2, ok: 'Xe a7, Mã d8, Tượng h4 và Tốt f6. Tốt g7 núp sau Tốt f6 nên Hậu không với tới.' },
          { t: 'move', h: 'Ăn quân treo', p: 'Xe trắng tấn công cả Mã lẫn Tượng. Một quân được bảo vệ, một quân đang treo.', fen: '3r2k1/3n1ppp/8/8/3R3b/7P/5PP1/2B3K1 w - - 0 1', line: ['d4h4'], wrong: 'Mã d7 được Xe d8 bảo vệ: ăn nó là đổi Xe lấy Mã. Tìm quân không ai giữ.', ok: 'Tượng h4 không có quân nào bảo vệ. Trước khi ăn, luôn hỏi: quân đó có ai giữ không?' }
        ] },
        { id: 'l31', title: 'Phòng thủ: chạy hoặc ăn', steps: [
          { t: 'read', h: 'Bốn cách cứu một quân', p: 'Khi quân của bạn bị tấn công, có bốn cách: **chạy** tới ô an toàn, **ăn** quân đang tấn công, **bảo vệ** nó bằng quân khác, hoặc **chặn** đường tấn công. Bài này tập hai cách đầu.', fen: '4k3/2p5/3p4/1p6/N7/8/8/4K3 w - - 0 1', marks: ['a4', 'b5'] },
          { t: 'move', h: 'Chạy tới ô an toàn', p: 'Tốt b5 đang tấn công Mã. Mã có bốn ô để nhảy, nhưng hai ô trong số đó bị Tốt đen canh.', fen: '4k3/2p5/3p4/1p6/N7/8/8/4K3 w - - 0 1', line: [['a4c3', 'a4b2']], wrong: 'Mã vẫn chưa an toàn. Tìm ô mà không Tốt đen nào ăn tới.', ok: 'Ô c5 bị Tốt d6 canh, ô b6 bị Tốt c7 canh. Đã chạy thì phải chạy tới chỗ an toàn.' },
          { t: 'move', h: 'Ăn quân đang tấn công', p: 'Tượng đen đang nhắm vào Xe a1. Thay vì chạy, hãy xử lý luôn kẻ tấn công.', fen: '4r1k1/ppp2ppp/8/8/3b4/5N2/P1P2PPP/R5K1 w - - 0 1', line: ['f3d4'], wrong: 'Xe thoát được, nhưng có nước tốt hơn: một quân của bạn ăn được Tượng d4.', ok: 'Mã ăn Tượng. Mối đe dọa biến mất, và bạn còn lời một quân.' }
        ] },
        { id: 'l32', title: 'Phòng thủ: bảo vệ hoặc chặn', steps: [
          { t: 'read', h: 'Khi không chạy được', p: 'Tốt không lùi được, và có những quân chẳng còn ô nào để chạy. Khi đó hãy **bảo vệ** quân bị tấn công để đối phương ăn thì bị ăn lại, hoặc **chặn** đường tấn công bằng một quân rẻ hơn.', fen: '2r3k1/p4ppp/8/8/2P5/6B1/1P3PPP/6K1 w - - 0 1', marks: ['c8', 'c4'] },
          { t: 'move', h: 'Bảo vệ', p: 'Xe đen tấn công Tốt c4. Tốt không chạy được, hãy cho nó một người bảo vệ.', fen: '2r3k1/p4ppp/8/8/2P5/6B1/1P3PPP/6K1 w - - 0 1', line: ['b2b3'], wrong: 'Sau nước đó Xe vẫn ăn được Tốt mà không mất gì. Quân nào có thể đứng ra bảo vệ ô c4?', ok: 'Giờ Xe ăn Tốt thì bị Tốt b3 ăn lại: mất 5 điểm để lấy 1 điểm.' },
          { t: 'move', h: 'Chặn', p: 'Tượng đen bắn dọc đường chéo vào Xe a1, và Xe đang kẹt trong góc. Hãy đặt một quân vào giữa.', fen: '6k1/ppp2pbp/6p1/8/8/8/P1PP4/RK6 w - - 0 1', line: ['c2c3'], wrong: 'Chưa ổn. Tìm nước Tốt đứng vào đường chéo mà vẫn được Tốt khác bảo vệ.', ok: 'Tốt c3 chặn đường chéo và được Tốt d2 bảo vệ. Tượng mà ăn thì lỗ.' },
          { t: 'choice', h: 'Chọn cách nào?', p: 'Mã của bạn bị một Tốt tấn công. Cách nào thường hợp lý nhất?', opts: ['Bảo vệ Mã bằng một quân khác', 'Cho Mã chạy tới ô an toàn', 'Mặc kệ, đi nước khác'], a: 1, ok: 'Tốt chỉ 1 điểm, Mã 3 điểm: có bảo vệ thì Tốt vẫn ăn và bạn vẫn lỗ. Bị quân rẻ hơn tấn công thì nên chạy.' }
        ] },
        { id: 'l33', title: 'Đổi quân: lời hay lỗ', steps: [
          { t: 'read', h: 'Tính trước khi ăn', p: 'Ăn một quân được bảo vệ nghĩa là quân của bạn cũng sẽ bị ăn lại: đó là **đổi quân**. Lấy điểm quân ăn được trừ điểm quân mất đi. Dương là lời, bằng không là hòa vốn, âm là lỗ.', fen: '6k1/2q2ppp/4p3/3r4/8/6P1/5PBP/3Q2K1 w - - 0 1', marks: ['d5', 'e6'] },
          { t: 'move', h: 'Ăn bằng quân nào?', p: 'Xe d5 được Tốt e6 bảo vệ. Cả Hậu lẫn Tượng của bạn đều ăn được nó.', fen: '6k1/2q2ppp/4p3/3r4/8/6P1/5PBP/3Q2K1 w - - 0 1', line: ['g2d5', 'e6d5', 'd1d5'], wrong: 'Chưa phải. Nếu ăn bằng Hậu, Tốt e6 ăn lại và bạn lỗ nặng. Hãy dùng quân rẻ hơn.', ok: 'Tượng 3 điểm đổi lấy Xe 5 điểm, rồi Hậu ăn nốt Tốt. Luôn ăn bằng quân rẻ nhất trước.' },
          { t: 'choice', h: 'Đổi ngang', p: 'Mã của bạn ăn một Tượng được bảo vệ, rồi bị ăn lại. Tính ra thì sao?', opts: ['Lời 3 điểm', 'Hòa vốn', 'Lỗ 3 điểm'], a: 1, ok: 'Mã 3 đổi Tượng 3. Đổi ngang thường có lợi cho bên đang hơn quân, vì bàn cờ càng thoáng thì ưu thế càng rõ.' }
        ] },
        { id: 'l34', title: 'Đếm quân công, quân thủ', steps: [
          { t: 'read', h: 'Bên nào đông hơn?', p: 'Khi nhiều quân cùng nhắm vào một ô, hãy đếm: bao nhiêu quân của bạn **tấn công** ô đó, bao nhiêu quân đối phương **bảo vệ** nó. Quân công nhiều hơn quân thủ thì ăn được. Và nhớ ăn bằng quân rẻ nhất trước.', fen: '1q4k1/5ppp/5n2/3p4/8/2N4P/5PP1/3Q2K1 w - - 0 1', marks: ['d5', 'c3', 'd1', 'f6'] },
          { t: 'move', h: 'Hai đánh một', p: 'Tốt d5 bị Mã và Hậu trắng tấn công, chỉ có Mã f6 bảo vệ. Hãy ăn Tốt, đúng thứ tự.', fen: '1q4k1/5ppp/5n2/3p4/8/2N4P/5PP1/3Q2K1 w - - 0 1', line: ['c3d5', 'f6d5', 'd1d5'], wrong: 'Ăn bằng Hậu trước thì Mã đen ăn lại và bạn mất Hậu. Quân rẻ đi trước.', ok: 'Mã đổi Mã, rồi Hậu ăn lại. Kết quả: Trắng lời một Tốt.' },
          { t: 'choice', h: 'Hai đánh hai', p: 'Bây giờ Tốt d5 có thêm Tượng e6 bảo vệ. Trắng có nên ăn không?', fen: '1q4k1/5ppp/4bn2/3p4/8/2N4P/5PP1/3Q2K1 w - - 0 1', opts: ['Có, vẫn lời một Tốt', 'Không, hai quân công không thắng nổi hai quân thủ', 'Có, nhưng phải ăn bằng Hậu trước'], a: 1, ok: 'Mã ăn, Mã ăn lại, Hậu ăn, Tượng ăn lại: Trắng mất Mã và Hậu, chỉ được Tốt và Mã. Muốn ăn, quân công phải nhiều hơn quân thủ.' }
        ] }
      ]
    },
    {
      id: 'u4', piece: 'b', name: 'Tượng', title: 'Chiếu hết trong một nước',
      lessons: [
        { id: 'l35', title: 'Hậu chiếu hết: cần quân đỡ lưng', steps: [
          { t: 'read', h: 'Hậu áp sát, có quân bảo vệ', p: 'Hậu đứng sát Vua đối phương lấy gần hết các ô chạy. Nhưng Vua sẽ ăn Hậu, trừ khi Hậu được một quân khác **bảo vệ**. Ở đây Tượng b2 giữ cho Hậu g7.', fen: '6k1/5pQp/6p1/8/8/8/1B6/6K1 b - - 0 1', marks: ['g7', 'b2'] },
          { t: 'move', h: 'Hậu và Tượng', p: 'Tượng b2 đang nhìn dọc đường chéo dài. Đưa Hậu vào ô được Tượng bảo vệ.', fen: '6k1/5p1p/6pQ/8/8/8/1B6/6K1 w - - 0 1', mate: 1, ok: 'Hậu ở g7 lấy cả f8 và h8, còn Vua không ăn được vì có Tượng giữ.' },
          { t: 'move', h: 'Hậu và Tốt', p: 'Một quân Tốt tiến sâu cũng đủ làm người bảo vệ.', fen: '7k/5p1p/5P2/8/8/8/7K/6Q1 w - - 0 1', mate: 1, ok: 'Tốt f6 giữ ô g7. Tốt càng tiến gần Vua đối phương càng nguy hiểm.' },
          { t: 'move', h: 'Hậu và Mã', p: 'Mã g5 đang canh ô h7.', fen: '5rk1/5pp1/8/6N1/8/3Q4/8/6K1 w - - 0 1', mate: 1, ok: 'Hậu vào h7, có Mã bảo vệ. Xe f8 lại chắn mất ô chạy của chính Vua mình.' }
        ] },
        { id: 'l36', title: 'Xe chiếu hết: hai Vua đối mặt', steps: [
          { t: 'read', h: 'Xe chiếu, Vua canh', p: 'Một Xe chiếu hết được khi Vua đối phương ở mép bàn và Vua mình đứng **đối mặt**, cách đúng một ô. Vua mình canh ba ô phía trước, Xe chiếu dọc mép bàn.', fen: 'R3k3/8/4K3/8/8/8/8/8 b - - 0 1', marks: ['a8', 'e6'] },
          { t: 'move', h: 'Chiếu hết trong 1 nước', p: 'Hai Vua đã đối mặt. Việc còn lại là của Xe.', fen: '4k3/8/4K3/8/8/8/8/R7 w - - 0 1', mate: 1, ok: 'Vua trắng canh d7, e7, f7. Xe lấy cả hàng 8.' },
          { t: 'move', h: 'Vua ở góc', p: 'Ở góc bàn, Vua đen còn ít ô hơn nữa.', fen: '7k/5K2/8/8/8/8/8/6R1 w - - 0 1', mate: 1, ok: 'Vua trắng canh g7 và g8, Xe chiếu dọc cột h.' },
          { t: 'choice', h: 'Vì sao phải ở mép bàn?', p: 'Vua và một Xe có chiếu hết được Vua đối phương đang đứng giữa bàn không?', opts: ['Có', 'Không, phải dồn Vua ra mép bàn trước', 'Chỉ khi có thêm Tốt'], a: 1, ok: 'Ở giữa bàn Vua luôn còn ô để chạy. Cách dồn Vua ra mép sẽ học ở chặng tàn cuộc.' }
        ] },
        { id: 'l21', title: 'Chiếu hết hàng ngang cuối', steps: [
          { t: 'read', h: 'Vua bị nhốt sau hàng Tốt', p: 'Ba Tốt trước mặt bảo vệ Vua, nhưng cũng chắn luôn đường chạy. Một quân Xe hoặc Hậu xuống được hàng cuối là hết cờ.', fen: '3R2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1', marks: ['d8', 'g8'] },
          { t: 'move', h: 'Chiếu hết trong 1 nước', p: 'Xe đen là quân duy nhất canh hàng 8.', fen: '3r2k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', mate: 1, ok: 'Ăn quân canh gác và chiếu hết cùng lúc.' },
          { t: 'choice', h: 'Phòng từ xa', p: 'Cách đơn giản nhất để tránh bị chiếu hết hàng cuối?', opts: ['Đẩy một Tốt trước Vua lên một ô để mở cửa thoát', 'Không bao giờ nhập thành', 'Luôn giữ Hậu cạnh Vua'], a: 0, ok: 'Một nước như h3 hoặc g3 cho Vua một ô để thở.' }
        ] },
        { id: 'l23', title: 'Hai Xe lùa Vua', steps: [
          { t: 'read', h: 'Kỹ thuật cầu thang', p: 'Một Xe khóa một hàng để Vua không quay lại được. Xe kia chiếu ở hàng kế tiếp. Cứ thế đẩy Vua ra mép bàn.', fen: '7k/R7/8/8/8/8/8/1R4K1 w - - 0 1', marks: ['a7', 'b1'] },
          { t: 'move', h: 'Chiếu hết trong 1 nước', p: 'Xe a7 đã khóa hàng 7. Đưa Xe còn lại lên chiếu.', fen: '7k/R7/8/8/8/8/8/1R4K1 w - - 0 1', mate: 1, ok: 'Hàng 7 và hàng 8 đều bị khóa. Vua hết đường.' },
          { t: 'move', h: 'Chiếu hết trong 2 nước', p: 'Vua đen chưa bị khóa. Đi một Xe khóa hàng trước, rồi mới chiếu.', fen: '7k/8/R7/8/8/8/8/1R4K1 w - - 0 1', mate: 2, wrong: 'Sau nước đó Vua đen thoát khỏi mép bàn. Hãy khóa hàng 7 trước.', ok: 'Khóa trước, chiếu sau. Thuộc kỹ thuật này là thắng mọi ván hơn hai Xe.' }
        ] },
        { id: 'l37', title: 'Tượng và Mã góp sức', steps: [
          { t: 'read', h: 'Quân nhẹ canh ô, quân nặng chiếu', p: 'Tượng và Mã hiếm khi tự mình chiếu hết, nhưng rất giỏi **lấy ô chạy** của Vua. Ở đây Tượng h6 canh g7 và f8, nên Xe chỉ cần xuống hàng 8.', fen: '4R1k1/5p1p/7B/8/8/8/8/6K1 b - - 0 1', marks: ['e8', 'h6'] },
          { t: 'move', h: 'Xe và Tượng', p: 'Tượng đã lấy ô g7. Tìm nước chiếu của Xe.', fen: '6k1/5p1p/7B/8/8/8/8/4R1K1 w - - 0 1', mate: 1, ok: 'Vua không lên được g7 vì Tượng, cũng không sang được f8 hay h8 vì Xe.' },
          { t: 'move', h: 'Xe và Mã', p: 'Mã f6 canh hai ô g8 và h7. Đưa Xe vào ô được Mã bảo vệ.', fen: '7k/R7/5N2/8/8/8/8/6K1 w - - 0 1', mate: 1, ok: 'Xe ở h7 có Mã giữ nên Vua không ăn được, còn ô g8 cũng do Mã canh.' },
          { t: 'move', h: 'Hai Tượng', p: 'Tượng c4 canh ô g8. Tượng còn lại cần tìm đường chéo dẫn tới Vua.', fen: '7k/7p/8/8/2B5/8/8/2B3K1 w - - 0 1', mate: 1, ok: 'Tượng b2 chiếu dọc đường chéo dài và lấy luôn ô g7. Hai Tượng phối hợp như hai lưỡi kéo.' }
        ] },
        { id: 'l22', title: 'Chiếu hết ngạt', steps: [
          { t: 'read', h: 'Vua chết ngạt giữa quân mình', p: 'Vua bị chính quân nhà vây kín. Chỉ có Mã, quân nhảy được qua đầu quân khác, mới tung được đòn kết liễu.', fen: '6rk/5Npp/8/8/8/8/8/6K1 b - - 0 1', marks: ['f7', 'h8'] },
          { t: 'move', h: 'Chiếu hết trong 1 nước', p: 'Tìm ô để Mã chiếu Vua.', fen: '6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', mate: 1, ok: 'Xe g8 và hai Tốt chiếm hết mọi ô thoát. Không quân nào ăn được Mã.' }
        ] },
        { id: 'l24', title: 'Hậu và Vua phối hợp', steps: [
          { t: 'read', h: 'Hậu cần Vua giúp', p: 'Một mình Hậu không chiếu hết được. Hậu dồn Vua đối phương ra mép bàn, Vua mình tiến lại gần, rồi Hậu chiếu ở ô được Vua bảo vệ.', fen: '7k/6Q1/5K2/8/8/8/8/8 b - - 0 1', marks: ['g7', 'f6'] },
          { t: 'move', h: 'Chiếu hết trong 1 nước', p: 'Vua trắng đã ở đủ gần. Đưa Hậu vào ô quyết định.', fen: '7k/8/5K2/8/8/8/8/6Q1 w - - 0 1', mate: 1, ok: 'Hậu đứng sát Vua đen mà không bị ăn, vì đã có Vua trắng bảo vệ.' }
        ] }
      ]
    },
    {
      id: 'u5', piece: 'b', name: 'Tượng', title: 'Khai cuộc',
      lessons: [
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
        ] },
        { id: 'l38', title: 'Bẫy Legal', steps: [
          { t: 'read', h: 'Thế ghim không tuyệt đối', p: 'Tượng đen ghim Mã f3 vào Hậu. Nhưng phía sau Mã là Hậu chứ không phải Vua, nên Mã **vẫn được phép đi**. Nếu nước đi của Mã tạo ra đe dọa lớn hơn cả quân Hậu, thế ghim trở thành cái bẫy cho chính bên ghim.', fen: 'rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5', marks: ['g4', 'f3', 'd1'] },
          { t: 'move', h: 'Thí Hậu', p: 'Mã ăn Tốt e5 và bỏ mặc Hậu. Đen tham ăn Hậu, hãy trừng phạt.', fen: 'rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5', line: ['f3e5', 'g4d1', 'c4f7', 'e8e7', 'c3d5'], wrong: 'Bắt đầu bằng Mã ăn e5. Sau đó chỉ đi những nước chiếu.', ok: 'Tượng chiếu, rồi Mã chiếu hết ngay giữa bàn cờ. Đây là **đòn chiếu hết Legal**, đã hơn 250 năm tuổi.' },
          { t: 'choice', h: 'Nếu Đen không tham?', p: 'Sau khi Mã ăn e5, Đen ăn lại Mã bằng Tốt d6 thay vì ăn Hậu. Khi đó thì sao?', opts: ['Trắng mất trắng một Mã', 'Hậu trắng ăn Tượng g4, Trắng lời một Tốt', 'Trắng vẫn chiếu hết'], a: 1, ok: 'Mã rời f3 nên Hậu nhìn thẳng tới g4. Trắng lấy lại quân và hơn một Tốt.' }
        ] },
        { id: 'l39', title: 'Giữ Vua an toàn', steps: [
          { t: 'read', h: 'Ngôi nhà của Vua', p: 'Sau khi nhập thành, Vua nấp sau ba Tốt. Đừng đẩy các Tốt này khi chưa cần: mỗi nước đẩy để lại một lỗ hổng. Còn Vua nằm giữa bàn khi các cột đã mở là mục tiêu số một của đối phương.', fen: 'r1bq1rk1/pppp1ppp/2n2n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 b - - 0 1', marks: ['g1', 'f2', 'g2', 'h2'] },
          { t: 'move', h: 'Đưa Vua về nhà', p: 'Mã và Tượng cánh Vua đã ra hết. Đã tới lúc nhập thành.', fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 5', line: ['e1g1'], wrong: 'Nước đó không sai, nhưng bài này tập thói quen quan trọng nhất: nhập thành. Đưa Vua từ e1 sang g1.', ok: 'Vua vào góc, Xe ra giữa. Thường nên nhập thành trong khoảng 10 nước đầu.' },
          { t: 'choice', h: 'Ô thở', p: 'Đen đi. Xe trắng dọa xuống d8 chiếu hết hàng cuối. Nước nào chữa bệnh tận gốc?', fen: '6k1/5ppp/8/8/8/8/r4PPP/3R2K1 b - - 0 1', opts: ['Đẩy Tốt h7 lên h6', 'Đưa Xe sang b2 để tấn công tiếp', 'Đưa Vua sang h8'], a: 0, ok: 'Vua có ô h7 để thoát, nên nước chiếu ở hàng 8 không còn đáng sợ. Người chơi cờ gọi đây là mở **ô thở** cho Vua.' }
        ] },
        { id: 'l40', title: 'Sau khai cuộc thì làm gì?', steps: [
          { t: 'read', h: 'Hết khai cuộc, vào trung cuộc', p: 'Khi các quân nhẹ đã ra và Vua đã nhập thành, hãy làm ba việc: đưa Hậu rời hàng cuối để **hai Xe nhìn thấy nhau**, đặt Xe vào **cột mở**, và tìm **quân đứng tệ nhất** của mình để đưa nó tới ô tốt hơn.', fen: 'r2q1rk1/ppp2ppp/2npbn2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 0 1' },
          { t: 'choice', h: 'Quân nào chưa ra trận?', p: 'Trắng đã nhập thành. Hai quân nhẹ nào của Trắng vẫn đứng ở ô xuất phát?', fen: 'r2q1rk1/ppp2ppp/2npbn2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 0 1', opts: ['Mã b1 và Tượng c1', 'Mã f3 và Tượng c4', 'Không còn quân nào'], a: 0, ok: 'Chưa ra hết quân thì chưa nên tấn công. Mỗi quân nằm nhà là một quân vắng mặt trong trận đánh.' },
          { t: 'choice', h: 'Kế hoạch đơn giản', p: 'Bạn không thấy đòn chiến thuật nào. Nên làm gì?', opts: ['Đẩy các Tốt trước mặt Vua mình lên tấn công', 'Đưa quân đứng tệ nhất tới ô tốt hơn', 'Đi lại một quân đang đứng tốt'], a: 1, ok: 'Cải thiện quân tệ nhất là kế hoạch không bao giờ sai. Thế cờ tốt dần lên, rồi chiến thuật sẽ tự xuất hiện.' }
        ] }
      ]
    },
    {
      id: 'u6', piece: 'r', name: 'Xe', title: 'Đòn đôi và ghim quân',
      lessons: [
        { id: 'l17', title: 'Đòn đôi', steps: [
          { t: 'read', h: 'Một quân, hai mục tiêu', p: '**Đòn đôi** là khi một quân tấn công hai quân đối phương cùng lúc. Đối phương chỉ cứu được một. Mã là chuyên gia của đòn này.', fen: 'r3k3/2N5/8/8/8/8/8/4K3 b - - 0 1', marks: ['c7', 'a8', 'e8'] },
          { t: 'move', h: 'Mã chiếu Vua, bắt Xe', p: 'Tìm ô để Mã tấn công cả Vua lẫn Xe.', fen: 'r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1', line: ['b5c7', 'e8d7', 'c7a8'], ok: 'Vua buộc phải chạy khỏi nước chiếu, và Xe rơi.' },
          { t: 'move', h: 'Tốt cũng biết đòn đôi', p: 'Đẩy Tốt để tấn công Xe và Mã cùng lúc.', fen: '4k3/8/8/2r1n3/8/3P4/8/4K3 w - - 0 1', line: ['d3d4'], ok: 'Tốt chỉ đáng 1 điểm nên đối phương không dám đổi. Một trong hai quân sẽ mất.' }
        ] },
        { id: 'l41', title: 'Đòn đôi của Hậu', steps: [
          { t: 'read', h: 'Hậu nhìn tám hướng', p: 'Hậu đi được cả đường thẳng lẫn đường chéo nên rất dễ tấn công hai mục tiêu cùng lúc. Mẫu quen nhất: **chiếu Vua** theo một hướng, đồng thời nhắm một **quân treo** theo hướng khác.', fen: '2r3k1/5p1p/8/8/6Q1/8/5P1P/6K1 b - - 0 1', marks: ['g4', 'g8', 'c8'] },
          { t: 'move', h: 'Chiếu Vua, bắt Xe', p: 'Xe c8 đang treo. Tìm ô để Hậu vừa chiếu Vua vừa nhìn tới Xe.', fen: '2r3k1/5p1p/8/8/8/8/4QP1P/6K1 w - - 0 1', line: ['e2g4', 'g8h8', 'g4c8'], wrong: 'Tìm nước chiếu mà từ ô đó Hậu cũng nhìn thấy Xe c8.', ok: 'Từ g4, Hậu chiếu dọc cột g và nhìn chéo tới c8. Vua phải tránh, Xe rơi.' },
          { t: 'choice', h: 'Điều kiện của đòn đôi', p: 'Đòn đôi của Hậu hiệu quả nhất khi nào?', opts: ['Khi hai mục tiêu là Vua và một quân không được bảo vệ', 'Khi cả hai mục tiêu đều được bảo vệ', 'Khi Hậu đứng ở góc bàn'], a: 0, ok: 'Hậu quá quý để đổi lấy một quân được bảo vệ. Vì vậy hãy luôn để ý các quân treo của đối phương, và của chính mình.' }
        ] },
        { id: 'l42', title: 'Đòn đôi của Xe và Tượng', steps: [
          { t: 'read', h: 'Quân nào cũng biết đòn đôi', p: 'Xe tấn công hai quân trên cùng một hàng hoặc cột. Tượng tấn công hai quân trên hai đường chéo. Mục tiêu tốt nhất là những quân **không tự bảo vệ nhau** được.', fen: '8/5ppk/7p/n3R2b/8/8/5PPP/6K1 b - - 0 1', marks: ['e5', 'a5', 'h5'] },
          { t: 'move', h: 'Xe vào giữa', p: 'Mã a5 và Tượng h5 đứng cùng hàng, và cả hai đều đang treo.', fen: '8/5ppk/7p/n6b/8/8/5PPP/4R1K1 w - - 0 1', line: ['e1e5', 'h5g4', 'e5a5'], wrong: 'Tìm ô để Xe nhìn sang trái thấy Mã, nhìn sang phải thấy Tượng.', ok: 'Xe tấn công cả hai phía. Tượng chạy thì Mã rơi.' },
          { t: 'move', h: 'Tượng chiếu và bắt Xe', p: 'Tốt c6 đang che cho Xe a8. Hãy ăn nó kèm một nước chiếu.', fen: 'r3k3/5ppp/2p5/8/8/5B2/5PPP/6K1 w - - 0 1', line: ['f3c6', 'e8e7', 'c6a8'], ok: 'Tượng chiếu Vua trên một đường chéo và nhìn tới Xe trên đường chéo kia.' }
        ] },
        { id: 'l18', title: 'Ghim quân', steps: [
          { t: 'read', h: 'Đứng yên hoặc mất quân lớn', p: '**Ghim** là tấn công một quân đang che cho quân giá trị hơn ở phía sau. Nếu phía sau là Vua, quân bị ghim không được phép rời chỗ.', fen: '4k3/8/2n5/1B6/8/8/8/4K3 b - - 0 1', marks: ['b5', 'c6', 'e8'] },
          { t: 'move', h: 'Ghim Mã vào Vua', p: 'Đưa Tượng tới ô nhìn xuyên qua Mã, thẳng tới Vua đen.', fen: '4k3/8/2n5/8/8/8/8/4KB2 w - - 0 1', line: ['f1b5'], ok: 'Mã c6 giờ bị ghim chặt: nó mà đi thì Vua bị chiếu, nên luật không cho phép.' },
          { t: 'choice', h: 'Tận dụng thế ghim', p: 'Đối phương có một quân bị ghim. Nên làm gì tiếp?', opts: ['Ăn ngay quân bị ghim', 'Đưa thêm quân tới tấn công nó', 'Rút quân ghim về'], a: 1, ok: 'Quân bị ghim không chạy được. Dồn thêm quân tấn công cho tới khi đối phương không bảo vệ nổi.' }
        ] },
        { id: 'l43', title: 'Tấn công quân bị ghim', steps: [
          { t: 'read', h: 'Quân bị ghim không chạy được', p: 'Một quân bị ghim vào Vua phải đứng yên chịu trận. Hãy tấn công nó thêm lần nữa, tốt nhất là bằng **Tốt**: quân rẻ nhất, đổi kiểu gì cũng lời.', fen: '4k3/pp3ppp/3p4/4n3/8/8/PP3PPP/4R1K1 w - - 0 1', marks: ['e1', 'e5', 'e8'] },
          { t: 'move', h: 'Tốt đánh Mã bị ghim', p: 'Xe e1 ghim Mã e5 vào Vua. Dùng một Tốt tấn công Mã.', fen: '4k3/pp3ppp/3p4/4n3/8/8/PP3PPP/4R1K1 w - - 0 1', line: ['f2f4', 'f7f6', 'f4e5'], ok: 'Mã không được phép rời cột e. Đen bảo vệ nó cũng vô ích: Tốt đổi Mã, Trắng lời.' },
          { t: 'move', h: 'Ghim để thắng quân', p: 'Hậu đen đứng cùng cột với Vua. Đưa một Xe vào cột e.', fen: '4k3/ppp2ppp/8/4q3/8/8/PPP2PPP/R4RK1 w - - 0 1', line: [['f1e1', 'a1e1']], ok: 'Hậu bị ghim vào Vua, không rời cột e được. Cùng lắm Đen đổi Hậu lấy Xe, và Xe còn lại của bạn ăn lại.' }
        ] },
        { id: 'l44', title: 'Quân bị ghim là quân bảo vệ tồi', steps: [
          { t: 'read', h: 'Trông thì có, thực ra không', p: 'Một quân bị ghim vào Vua **không ăn lại được**, nên những gì nó bảo vệ thực ra đang treo. Ở đây Tốt g7 bị Xe g1 ghim: nó không bảo vệ nổi Mã f6.', fen: 'r5k1/5ppp/5n2/8/8/2B5/5P1P/6RK w - - 0 1', marks: ['g1', 'g7', 'f6'] },
          { t: 'move', h: 'Người bảo vệ giả', p: 'Mã f6 có vẻ được Tốt g7 giữ. Nhưng Tốt g7 đang bị ghim.', fen: 'r5k1/5ppp/5n2/8/8/2B5/5P1P/6RK w - - 0 1', line: ['c3f6'], wrong: 'Tìm quân đen chỉ được Tốt g7 bảo vệ, rồi ăn nó.', ok: 'Tốt g7 mà ăn lại thì Vua đen bị Xe chiếu, nên luật không cho phép. Trắng lời trắng một Mã.' },
          { t: 'move', h: 'Chiếu hết nhờ thế ghim', p: 'Xe g7 có vẻ đang canh hàng 8. Hãy nhìn Tượng b2.', fen: '7k/6rp/8/8/8/8/1B3R2/7K w - - 0 1', mate: 1, ok: 'Xe g7 bị Tượng ghim vào Vua nên không xuống g8 chặn được. Chiếu hết.' }
        ] },
        { id: 'l19', title: 'Đòn xiên', steps: [
          { t: 'read', h: 'Ngược với ghim', p: 'Trong **đòn xiên**, quân giá trị hơn đứng phía trước. Nó buộc phải tránh, và quân đứng sau bị ăn.', fen: '8/8/8/1q2k2R/8/8/8/4K3 b - - 0 1', marks: ['h5', 'e5', 'b5'] },
          { t: 'move', h: 'Xiên Vua để bắt Hậu', p: 'Vua và Hậu đen đang đứng trên cùng một hàng. Chiếu sao cho Hậu nằm sau lưng Vua.', fen: '8/8/8/1q2k3/8/8/8/4K2R w - - 0 1', line: ['h1h5', 'e5e6', 'h5b5'], ok: 'Vua phải rời hàng 5, và Xe ăn Hậu.' }
        ] }
      ]
    },
    {
      id: 'u7', piece: 'r', name: 'Xe', title: 'Tấn công mở và quân bảo vệ',
      lessons: [
        { id: 'l20', title: 'Tấn công mở', steps: [
          { t: 'read', h: 'Quân đi, đường mở', p: 'Tượng e4 đang che đường của Xe e1. Khi Tượng rời đi, Xe lập tức tấn công Hậu đen. Nếu Tượng rời đi **kèm nước chiếu**, Đen không kịp cứu Hậu.', fen: '6k1/5pp1/8/4q3/4B3/8/8/4R1K1 w - - 0 1', marks: ['e1', 'e4', 'e5'] },
          { t: 'move', h: 'Mở đường cho Xe', p: 'Đi Tượng tới ô vừa chiếu Vua, vừa mở cột e.', fen: '6k1/5pp1/8/4q3/4B3/8/8/4R1K1 w - - 0 1', line: ['e4h7', 'g8h7', 'e1e5'], wrong: 'Tìm nước Tượng có kèm chiếu, để Đen không kịp rút Hậu.', ok: 'Trắng mất Tượng 3 điểm, được Hậu 9 điểm.' }
        ] },
        { id: 'l45', title: 'Chiếu mở', steps: [
          { t: 'read', h: 'Quân sau chiếu, quân trước tự do', p: 'Trong **chiếu mở**, quân rời chỗ không chiếu, mà quân đứng sau nó mới chiếu. Đối phương phải lo cho Vua, nên quân vừa rời chỗ được tự do một nước: nó có thể nhảy tới cả ô đang bị canh.', fen: '3qk3/pp3ppp/8/4N3/8/8/5PPP/4R1K1 w - - 0 1', marks: ['e1', 'e5', 'e8'] },
          { t: 'move', h: 'Mã nhảy, Xe chiếu', p: 'Mã rời cột e là Xe chiếu Vua. Hãy cho Mã nhảy tới ô tấn công Hậu.', fen: '3qk3/pp3ppp/8/4N3/8/8/5PPP/4R1K1 w - - 0 1', line: ['e5c6', 'e8f8', 'c6d8'], wrong: 'Mã cần tới ô tấn công Hậu d8 mà Vua đen không ăn được.', ok: 'Tốt b7 ăn được Mã, nhưng Đen đang bị chiếu nên không có thời gian. Hậu rơi.' },
          { t: 'choice', h: 'Vì sao Đen không ăn Mã?', p: 'Mã vừa nhảy vào c6, ngay trong tầm ăn của Tốt b7. Vì sao Đen không ăn được?', fen: '3qk3/pp3ppp/2N5/8/8/8/5PPP/4R1K1 b - - 0 1', opts: ['Vì Tốt không được ăn Mã', 'Vì Vua đen đang bị Xe chiếu, phải thoát chiếu trước', 'Vì Mã được Xe bảo vệ'], a: 1, ok: 'Ăn Mã không làm hết chiếu. Đó là sức mạnh của chiếu mở: đối phương bị trói tay một nước.' }
        ] },
        { id: 'l46', title: 'Chiếu đôi', steps: [
          { t: 'read', h: 'Hai quân chiếu cùng lúc', p: 'Nếu quân rời chỗ **cũng chiếu**, Vua bị hai quân chiếu một lúc: đó là **chiếu đôi**. Không thể ăn hai quân trong một nước, cũng không thể chặn hai đường. Chỉ còn một cách: **chạy Vua**.', fen: '3qkb2/3p1p2/8/8/4N3/8/8/4R1K1 w - - 0 1', marks: ['e1', 'e4', 'e8'] },
          { t: 'move', h: 'Chiếu đôi và chiếu hết', p: 'Mã rời cột e kèm một nước chiếu. Vua đen bị quân nhà vây kín, không còn ô nào để chạy.', fen: '3qkb2/3p1p2/8/8/4N3/8/8/4R1K1 w - - 0 1', mate: 1, ok: 'Đen ăn được Mã, chặn được Xe, nhưng không làm được cả hai trong một nước.' },
          { t: 'choice', h: 'Thoát chiếu đôi', p: 'Bị chiếu đôi thì có những cách thoát nào?', opts: ['Ăn một trong hai quân chiếu', 'Chặn một trong hai đường chiếu', 'Chỉ có chạy Vua'], a: 2, ok: 'Vì vậy chiếu đôi là nước chiếu mạnh nhất trong cờ vua.' }
        ] },
        { id: 'l47', title: 'Loại quân bảo vệ', steps: [
          { t: 'read', h: 'Hạ người gác trước', p: 'Một quân được bảo vệ thì chưa ăn được. Vậy hãy xử lý **quân bảo vệ** trước: ăn nó, đuổi nó, hoặc dụ nó đi chỗ khác. Cách đơn giản nhất là ăn.', fen: '6k1/5ppp/5n2/3b2B1/8/8/5PPP/3R2K1 w - - 0 1', marks: ['f6', 'd5'] },
          { t: 'move', h: 'Ăn quân bảo vệ', p: 'Tượng d5 chỉ có Mã f6 bảo vệ. Hãy hạ Mã trước.', fen: '6k1/5ppp/5n2/3b2B1/8/8/5PPP/3R2K1 w - - 0 1', line: ['g5f6', 'g7f6', 'd1d5'], wrong: 'Ăn Tượng ngay thì Mã f6 ăn lại Xe. Hãy loại Mã trước.', ok: 'Tượng đổi Mã, và Tượng d5 mất người gác. Trắng lời một quân.' },
          { t: 'move', h: 'Người gác ô h7', p: 'Hậu và Tượng trắng cùng nhắm vào h7, nhưng Mã f6 đang canh ô đó.', fen: '5rk1/5ppp/5n2/8/8/3Q4/2B3PP/5RK1 w - - 0 1', line: ['f1f6', 'g7f6', 'd3h7'], wrong: 'Hậu ăn h7 ngay thì bị Mã f6 ăn. Loại Mã trước đã.', ok: 'Xe đổi mình lấy Mã. Không còn ai canh h7, Hậu chiếu hết. Nếu Đen không ăn lại Xe, Trắng vẫn lời nguyên một Mã.' }
        ] },
        { id: 'l48', title: 'Đuổi quân bảo vệ', steps: [
          { t: 'read', h: 'Tốt là kẻ đuổi giỏi nhất', p: 'Không ăn được quân bảo vệ thì **đuổi** nó đi. Một Tốt tấn công Mã hay Tượng là đủ: quân đó phải chạy, và thứ nó đang bảo vệ bị bỏ lại.', fen: '6k1/5pp1/2n4p/4b3/1P6/8/5PPP/4R1K1 w - - 0 1', marks: ['b4', 'c6', 'e5'] },
          { t: 'move', h: 'Đuổi Mã', p: 'Tượng e5 bị Xe tấn công và chỉ có Mã c6 bảo vệ. Hãy đuổi Mã đi.', fen: '6k1/5pp1/2n4p/4b3/1P6/8/5PPP/4R1K1 w - - 0 1', line: ['b4b5', 'c6a5', 'e1e5'], wrong: 'Ăn Tượng ngay thì Mã ăn lại Xe. Tìm nước Tốt tấn công Mã c6.', ok: 'Mã chạy thì Tượng rơi, Mã ở lại thì chính Mã bị ăn. Đen mất một quân.' },
          { t: 'choice', h: 'Khi nào đuổi không ăn thua?', p: 'Bạn đuổi quân bảo vệ, nhưng đòn không thành. Lý do thường gặp nhất?', opts: ['Quân bị đuổi chạy tới ô khác mà vẫn bảo vệ được', 'Đuổi quân là phạm luật', 'Tốt không được tấn công Mã'], a: 0, ok: 'Trước khi đuổi, hãy xem quân đó chạy được tới đâu. Nếu từ ô mới nó vẫn làm tròn nhiệm vụ, hãy tìm cách khác.' }
        ] },
        { id: 'l49', title: 'Chiếu hết trong 2 nước', steps: [
          { t: 'read', h: 'Xét các nước chiếu trước', p: 'Muốn chiếu hết trong 2 nước, hãy xét **mọi nước chiếu**, kể cả những nước trông như mất quân. Sau một nước chiếu, đối phương có rất ít cách đáp, nên bạn tính được tới cùng.' },
          { t: 'move', h: 'Thí Hậu mở cột h', p: 'Tốt f5 canh ô g6, còn Xe g8 chắn mất ô chạy của chính Vua mình. Vua đen chỉ còn dựa vào Tốt h7.', fen: '6rk/6pp/8/5P2/7Q/8/6K1/R7 w - - 0 1', mate: 2, wrong: 'Chưa đủ mạnh. Hãy tìm nước chiếu phá lớp Tốt che Vua, dù phải thí quân.', ok: 'Hậu thí mình ở h7, Vua buộc phải ăn, rồi Xe chiếu hết dọc cột h.' },
          { t: 'move', h: 'Thí Hậu, Mã kết liễu', p: 'Mã h6 canh ô g8. Hãy ép quân đen tự bịt nốt ô cuối cùng của Vua mình.', fen: '4r2k/6pp/7N/8/2Q5/8/8/6K1 w - - 0 1', mate: 2, wrong: 'Tìm nước chiếu buộc Xe đen phải ăn Hậu ngay cạnh Vua.', ok: 'Xe đen buộc phải ăn Hậu ở g8 và tự tay nhốt Vua mình. Mã chiếu hết ngạt ở f7.' }
        ] }
      ]
    },
    {
      id: 'u8', piece: 'q', name: 'Hậu', title: 'Chiến thuật nâng cao',
      lessons: [
        { id: 'l50', title: 'Đánh lạc hướng', steps: [
          { t: 'read', h: 'Kéo quân bảo vệ rời vị trí', p: 'Một quân đang giữ một nhiệm vụ quan trọng: canh một quân, một ô, hay cả hàng cuối. **Đánh lạc hướng** là ép nó rời vị trí, thường bằng một nước thí quân có kèm chiếu.', fen: '3qk3/ppp1nppp/8/8/2B5/8/PPP2PPP/3QK3 w - - 0 1', marks: ['e8', 'd8', 'f7'] },
          { t: 'move', h: 'Kéo Vua khỏi Hậu', p: 'Hậu d8 chỉ có Vua bảo vệ. Đổi Hậu ngay thì hòa vốn. Hãy kéo Vua ra chỗ khác trước.', fen: '3qk3/ppp1nppp/8/8/2B5/8/PPP2PPP/3QK3 w - - 0 1', line: ['c4f7', 'e8f7', 'd1d8'], wrong: 'Tìm nước thí quân có chiếu, buộc Vua đen rời xa Hậu của mình.', ok: 'Vua ăn Tượng thì bỏ Hậu. Trắng mất 3 điểm, được 9 điểm.' },
          { t: 'move', h: 'Kéo Xe khỏi ô phong cấp', p: 'Xe b8 chặn trước mặt Tốt b7. Hãy ép nó rời đi. Chiếu hết trong 2 nước.', fen: '1r4k1/1P3ppp/8/8/8/8/5PPP/2R3K1 w - - 0 1', mate: 2, wrong: 'Tìm nước chiếu buộc Xe đen phải rời cột b.', ok: 'Xe đen bị kéo sang c8, Tốt ăn nó, phong cấp và chiếu hết.' }
        ] },
        { id: 'l51', title: 'Dụ quân', steps: [
          { t: 'read', h: 'Kéo quân vào ô xấu', p: 'Ngược với đánh lạc hướng: **dụ quân** là ép một quân đối phương, thường là Vua hoặc Hậu, **bước vào** một ô tệ hại, nơi nó dính đòn đôi, đòn ghim hoặc chiếu hết.', fen: '3q2k1/5pp1/8/6N1/8/8/6P1/6KR w - - 0 1', marks: ['h8', 'f7'] },
          { t: 'move', h: 'Dụ Vua vào đòn đôi', p: 'Nếu Vua đen đứng ở h8, Mã ăn f7 sẽ chiếu Vua và bắt Hậu cùng lúc. Hãy mời Vua vào đó.', fen: '3q2k1/5pp1/8/6N1/8/8/6P1/6KR w - - 0 1', line: ['h1h8', 'g8h8', 'g5f7', 'h8g8', 'f7d8'], wrong: 'Tìm nước thí quân có chiếu, buộc Vua đen bước vào h8. Sau đó là đòn đôi của Mã.', ok: 'Xe thí mình, Vua buộc phải ăn và bước vào đúng ô của đòn đôi. Trắng mất Xe, được Hậu và một Tốt.' },
          { t: 'choice', h: 'Phân biệt hai đòn', p: 'Dụ quân khác đánh lạc hướng ở điểm nào?', opts: ['Dụ quân kéo quân TỚI một ô xấu, đánh lạc hướng kéo quân RỜI một ô tốt', 'Dụ quân chỉ dùng cho Tốt', 'Hai đòn là một, chỉ khác tên gọi'], a: 0, ok: 'Cả hai thường mở đầu bằng một nước thí quân. Điều cần nhìn ra là ô nào quan trọng: ô nó đang đứng, hay ô nó sắp bước vào.' }
        ] },
        { id: 'l52', title: 'Quân bị quá tải', steps: [
          { t: 'read', h: 'Một quân, hai việc', p: 'Một quân phải làm hai nhiệm vụ cùng lúc là quân **quá tải**. Ép nó làm việc này, nó sẽ bỏ việc kia. Ở đây Xe d8 vừa giữ Hậu d6, vừa canh hàng cuối.', fen: '3r2k1/5ppp/3q4/8/8/6QP/5PP1/4R1K1 w - - 0 1', marks: ['d8', 'd6', 'e8'] },
          { t: 'move', h: 'Bắt nó chọn', p: 'Xe d8 không thể vừa giữ Hậu vừa canh hàng 8.', fen: '3r2k1/5ppp/3q4/8/8/6QP/5PP1/4R1K1 w - - 0 1', line: ['g3d6', 'd8d6', 'e1e8'], wrong: 'Hãy ăn thứ mà Xe d8 đang bảo vệ, rồi xem nó có dám ăn lại không.', ok: 'Xe ăn lại Hậu thì bỏ hàng cuối, và bị chiếu hết. Không ăn lại thì Đen mất trắng Hậu.' },
          { t: 'move', h: 'Thêm một ví dụ', p: 'Xe a8 vừa giữ Mã a7, vừa là quân duy nhất canh hàng 8.', fen: 'r5k1/nR3ppp/8/7n/8/8/P4PPP/4R1K1 w - - 0 1', line: ['b7a7'], wrong: 'Tìm quân đen mà người bảo vệ nó đang bận một việc khác.', ok: 'Xe a8 mà ăn lại thì Xe e1 xuống e8 chiếu hết. Trắng lời một Mã.' }
        ] },
        { id: 'l53', title: 'Nước trung gian', steps: [
          { t: 'read', h: 'Khoan ăn lại', p: 'Khi đối phương vừa ăn quân của bạn, phản xạ là ăn lại ngay. Nhưng quân đó thường chẳng chạy đi đâu được. Hãy nhìn xem có nước **chiếu** hoặc nước **ăn quân** nào chen vào trước được không. Đó là **nước trung gian**.' },
          { t: 'move', h: 'Chen một nước chiếu', p: 'Đen vừa ăn Hậu của bạn ở d1. Trước khi ăn lại, hãy tìm một nước chiếu có lời.', fen: 'r4rk1/ppp1bppp/8/3N4/8/8/PPP2PPP/R2q1RK1 w - - 0 1', line: ['d5e7', 'g8h8', ['f1d1', 'a1d1']], wrong: 'Nước đúng ở đây là một nước chiếu ăn thêm quân, sau đó mới ăn lại Hậu.', ok: 'Mã ăn Tượng kèm chiếu, rồi mới ăn lại Hậu. Hậu đen vẫn nằm đó, còn bạn lời thêm một Tượng.' },
          { t: 'choice', h: 'Nhận diện', p: 'Nước trung gian thường là loại nước nào?', opts: ['Một nước chiếu hoặc một đe dọa lớn, khiến đối phương phải đáp ngay', 'Một nước lùi quân về thủ', 'Một nước đẩy Tốt biên'], a: 0, ok: 'Vì đối phương buộc phải đáp, bạn được thêm một nước miễn phí trước khi quay lại ăn quân.' }
        ] },
        { id: 'l54', title: 'Đòn X-quang', steps: [
          { t: 'read', h: 'Nhìn xuyên qua quân đối phương', p: 'Xe trắng e1 và Xe đen e7 đứng cùng cột. Xe trắng chưa tới được e8, nhưng nó **nhìn xuyên** qua Xe đen: hễ Xe e7 rời đi để ăn quân ở e8, Xe trắng lập tức theo tới. Vì vậy ô e8 có hai quân trắng tấn công chứ không phải một.', fen: '4r1k1/4rppp/8/8/Q7/7P/5PP1/4R1K1 w - - 0 1', marks: ['e1', 'e7', 'e8', 'a4'] },
          { t: 'move', h: 'Chiếu hết trong 2 nước', p: 'Hậu a4 nhìn thẳng, Xe e1 nhìn xuyên, cả hai cùng nhắm vào e8.', fen: '4r1k1/4rppp/8/8/Q7/7P/5PP1/4R1K1 w - - 0 1', mate: 2, wrong: 'Tìm nước thí Hậu ở hàng 8. Xe e1 sẽ lo phần còn lại.', ok: 'Xe e7 ăn Hậu thì mở luôn cột e. Xe trắng ăn lại và chiếu hết hàng cuối.' },
          { t: 'choice', h: 'Đếm cho đúng', p: 'Khi đếm quân công và quân thủ, một Xe hay Hậu đứng sau quân khác trên cùng đường có được tính không?', opts: ['Không, chỉ tính quân nhìn thẳng tới ô đó', 'Có, vì quân phía trước ăn xong thì tới lượt quân phía sau', 'Chỉ tính nếu đó là Hậu'], a: 1, ok: 'Hai Xe chồng nhau, Hậu sau Tượng, hay một quân nhìn xuyên qua quân đối phương: tất cả đều phải tính.' }
        ] },
        { id: 'l55', title: 'Giải phóng đường', steps: [
          { t: 'read', h: 'Quân nhà chắn đường', p: 'Đôi khi chính quân của bạn đứng chắn một ô hay một đường mà quân khác đang cần. Hãy cho nó rời đi **kèm một đe dọa**, thường là thí luôn, để đối phương không kịp trở tay.', fen: '6k1/5ppp/7B/8/4N3/8/r4PPP/4R1K1 w - - 0 1', marks: ['e1', 'e4', 'e8'] },
          { t: 'move', h: 'Mã nhường đường cho Xe', p: 'Xe e1 muốn xuống e8 chiếu hết, vì Tượng h6 đã lấy hai ô g7 và f8. Nhưng Mã e4 đang chắn đường. Chiếu hết trong 2 nước.', fen: '6k1/5ppp/7B/8/4N3/8/r4PPP/4R1K1 w - - 0 1', mate: 2, wrong: 'Mã phải rời cột e bằng một nước chiếu, để Đen không kịp mở ô thở cho Vua.', ok: 'Mã thí mình kèm chiếu. Dù Đen đáp thế nào, cột e đã thông và Xe xuống e8 chiếu hết.' },
          { t: 'choice', h: 'Hai kiểu giải phóng', p: 'Quân nhà có thể chắn mất thứ gì của quân khác?', opts: ['Chỉ đường đi', 'Chỉ ô đứng', 'Cả đường đi lẫn ô đứng'], a: 2, ok: 'Giải phóng đường cho Xe, Tượng, Hậu. Giải phóng ô cho quân cần đứng đúng chỗ đó, chẳng hạn một Mã cần ô để tung đòn đôi.' }
        ] },
        { id: 'l56', title: 'Bẫy quân', steps: [
          { t: 'read', h: 'Quân hết đường lui', p: 'Một quân không còn ô an toàn nào để chạy là quân **bị bẫy**. Khi đó chỉ cần tấn công nó bằng một quân rẻ hơn. Tượng và Mã đứng sát biên là nạn nhân quen thuộc.', fen: '4k3/p1p2ppp/1b3n2/8/1PP5/5N2/P4PPP/2B1K3 w - - 0 1', marks: ['b6', 'a7', 'c7'] },
          { t: 'move', h: 'Nhốt Tượng', p: 'Tượng b6 bị chính hai Tốt a7 và c7 chắn đường lui. Hãy tấn công nó.', fen: '4k3/p1p2ppp/1b3n2/8/1PP5/5N2/P4PPP/2B1K3 w - - 0 1', line: ['c4c5', 'b6c5', 'b4c5'], wrong: 'Tìm nước Tốt tấn công Tượng b6. Tượng sẽ không còn ô nào để chạy.', ok: 'Ô a5 bị Tốt b4 canh. Tượng chỉ còn cách đổi mình lấy một Tốt.' },
          { t: 'choice', h: 'Phòng bẫy', p: 'Trước khi đưa một quân vào sâu trong đất đối phương, nên tự hỏi điều gì?', opts: ['Quân này có ăn được Tốt không?', 'Quân này còn đường quay về không?', 'Quân này có chiếu được Vua không?'], a: 1, ok: 'Hậu tham ăn Tốt ở xa, Mã nhảy vào góc, Tượng chui sau hàng Tốt: tất cả đều dễ bị nhốt.' }
        ] }
      ]
    },
    {
      id: 'u9', piece: 'q', name: 'Hậu', title: 'Phòng thủ và kế hoạch',
      lessons: [
        { id: 'l57', title: 'Chống chiếu hết', steps: [
          { t: 'read', h: 'Thấy đe dọa trước đã', p: 'Sau mỗi nước của đối phương, hãy hỏi: **họ định làm gì?** Nếu câu trả lời là chiếu hết, bạn có bốn cách: canh ô chiếu hết, mở ô thở cho Vua, đổi hoặc ăn quân tấn công, hoặc chặn đường của nó.', fen: '6k1/p4ppp/8/8/2Q5/5pPq/PP3P1P/6K1 w - - 0 1', marks: ['h3', 'f3', 'g2'] },
          { t: 'move', h: 'Canh ô chiếu hết', p: 'Hậu đen và Tốt f3 dọa chiếu hết ở g2. Chỉ có một nước cứu được Trắng.', fen: '6k1/p4ppp/8/8/2Q5/5pPq/PP3P1P/6K1 w - - 0 1', line: ['c4f1'], wrong: 'Sau nước đó Hậu đen vẫn vào g2 chiếu hết. Tìm nước canh ô g2 và mời đổi Hậu.', ok: 'Hậu về f1 canh ô g2 và đòi đổi Hậu. Đen hết đòn.' },
          { t: 'choice', h: 'Phòng thủ tốt nhất', p: 'Đối phương dồn Hậu và Xe về phía Vua bạn, trong khi bạn đang hơn quân. Cách phòng thủ nào thường hiệu quả nhất?', opts: ['Đổi bớt quân tấn công, nhất là Hậu', 'Đẩy hết Tốt trước mặt Vua lên', 'Đưa Vua ra giữa bàn'], a: 0, ok: 'Không còn quân tấn công thì không còn chiếu hết. Đang hơn quân mà đổi được Hậu là đã đi được nửa đường tới chiến thắng.' }
        ] },
        { id: 'l58', title: 'Chiếu vĩnh viễn', steps: [
          { t: 'read', h: 'Chiếu mãi không thôi', p: 'Đang thua quân hoặc sắp bị chiếu hết, bạn vẫn có thể cứu ván nếu **chiếu liên tục** mà Vua đối phương không trốn được. Thế cờ lặp lại ba lần, và ván cờ hòa.', fen: '5rk1/5p1p/8/8/8/q7/3Q1PPP/6K1 w - - 0 1', marks: ['g8', 'h8', 'd2'] },
          { t: 'move', h: 'Cứu ván cờ', p: 'Đen hơn hẳn một Xe, nhưng Vua đen mất Tốt g che chắn. Hãy chiếu, và đừng ngừng chiếu.', fen: '5rk1/5p1p/8/8/8/q7/3Q1PPP/6K1 w - - 0 1', line: ['d2g5', 'g8h8', 'g5f6', 'h8g8', 'f6g5'], wrong: 'Kém hẳn một Xe, Trắng sẽ thua nếu chơi bình thường. Hãy chiếu Vua, và chọn nước chiếu mà Đen không chặn được.', ok: 'Vua đen chỉ đi qua đi lại giữa g8 và h8. Cứ chiếu mãi như vậy, ván cờ hòa.' },
          { t: 'choice', h: 'Khi nào nên chiếu vĩnh viễn?', p: 'Chiếu vĩnh viễn đem lại một ván hòa. Khi nào nên dùng?', opts: ['Khi mình đang thắng', 'Khi mình đang thua và không còn cách nào tốt hơn', 'Bất cứ lúc nào có thể'], a: 1, ok: 'Hòa là kết quả tốt khi bạn đang thua. Còn nếu đang thắng, đừng để đối phương có cơ hội chiếu mãi.' }
        ] },
        { id: 'l59', title: 'Bẫy hòa pat', steps: [
          { t: 'read', h: 'Thua tới nơi vẫn còn một cửa', p: 'Nếu Vua của bạn **không còn nước đi** nào, hãy tìm cách thí nốt những quân còn lại. Khi đối phương buộc phải ăn, bạn hết nước đi mà không bị chiếu: hòa pat.', fen: '6R1/q7/8/8/7p/7k/8/7K w - - 0 1', marks: ['h1', 'g8'] },
          { t: 'move', h: 'Thí Xe để hòa', p: 'Trắng kém một Hậu, và Vua trắng không còn ô nào để đi. Hãy thí nốt quân Xe bằng một nước chiếu.', fen: '6R1/q7/8/8/7p/7k/8/7K w - - 0 1', line: ['g8g3'], wrong: 'Xe còn sống thì Trắng còn nước đi, và sẽ thua dần. Tìm nước chiếu buộc Đen phải ăn Xe.', ok: 'Vua hay Tốt ăn Xe thì Trắng cũng hết nước đi mà không bị chiếu. Hòa.' },
          { t: 'choice', h: 'Bài học cho bên thắng', p: 'Bạn hơn một Hậu, đối phương chỉ còn Vua và một quân Xe cứ lao vào xin chết. Cần kiểm tra điều gì trước khi ăn?', opts: ['Ăn xong, đối phương còn nước đi không', 'Quân Xe đó đáng mấy điểm', 'Vua mình đã nhập thành chưa'], a: 0, ok: 'Nếu ăn xong mà đối phương hết nước đi, hãy từ chối món quà và tránh Vua đi chỗ khác.' }
        ] },
        { id: 'l60', title: 'Cột mở và hàng 7', steps: [
          { t: 'read', h: 'Xe cần đường thoáng', p: 'Xe mạnh nhất trên **cột mở**, tức cột không còn Tốt nào. Từ đó Xe tiến sâu vào đất đối phương. Đích đến đẹp nhất là **hàng 7**, nơi các Tốt đối phương còn đứng xếp hàng và Vua bị nhốt ở hàng cuối.', fen: 'r5k1/ppp1pppp/8/8/8/8/PPP1PPPP/R5K1 w - - 0 1', marks: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8'] },
          { t: 'move', h: 'Chiếm cột mở', p: 'Cột d là cột duy nhất không có Tốt. Ai chiếm trước, người đó chủ động.', fen: 'r5k1/ppp1pppp/8/8/8/8/PPP1PPPP/R5K1 w - - 0 1', line: ['a1d1'], wrong: 'Tìm cột không có Tốt nào, rồi đưa Xe vào đó.', ok: 'Từ d1, Xe khống chế cả cột và sẵn sàng tiến lên d7 ở nước sau.' },
          { t: 'move', h: 'Xe lên hàng 7', p: 'Xe đã có cột mở. Bước tiếp theo?', fen: 'r6k/ppp2ppp/8/8/8/7P/PPP2PP1/3R2K1 w - - 0 1', line: ['d1d7'], wrong: 'Đưa Xe tiến dọc cột d, tới hàng có các Tốt đen.', ok: 'Xe tấn công cùng lúc hai Tốt c7 và f7. Đen chỉ giữ được một.' },
          { t: 'choice', h: 'Hai Xe', p: 'Bạn có hai Xe và một cột mở. Sắp xếp nào mạnh nhất?', opts: ['Mỗi Xe một góc bàn', 'Cả hai Xe chồng nhau trên cột mở', 'Mỗi Xe đứng sau một Tốt biên'], a: 1, ok: 'Hai Xe chồng nhau bảo vệ lẫn nhau và cùng ép xuống. Đối phương rất khó tranh lại cột đó.' }
        ] },
        { id: 'l61', title: 'Tiền đồn và Tượng xấu', steps: [
          { t: 'read', h: 'Ô mà Tốt đối phương không đuổi được', p: '**Tiền đồn** là một ô trong đất đối phương mà không Tốt nào của họ còn tấn công được. Một quân Mã đứng ở đó, lại được Tốt nhà bảo vệ, là cái gai không nhổ nổi. Ở đây ô d5 là tiền đồn của Trắng.', fen: '6k1/pp2bppp/3p4/2p1p3/2P1P3/2N5/PP3PPP/6K1 w - - 0 1', marks: ['d5'] },
          { t: 'move', h: 'Đưa Mã vào tiền đồn', p: 'Hai Tốt c4 và e4 cùng bảo vệ ô d5. Hai Tốt đen c5 và e5 đã tiến quá, không quay lại đuổi được.', fen: '6k1/pp2bppp/3p4/2p1p3/2P1P3/2N5/PP3PPP/6K1 w - - 0 1', line: ['c3d5'], wrong: 'Tìm ô mà không Tốt đen nào tấn công được, rồi đưa Mã vào đó.', ok: 'Mã ở d5 nhìn sang cả hai cánh và tấn công luôn Tượng e7.' },
          { t: 'read', h: 'Tượng tốt, Tượng xấu', p: 'Tượng bị chính Tốt nhà chắn đường gọi là **Tượng xấu**. Tượng đen e7 đi ô tối, mà ba Tốt d6, c5, e5 của Đen cũng đứng ô tối: nó gần như không có đường ra. Mã d5 của Trắng mạnh hơn hẳn.', fen: '6k1/pp2bppp/3p4/2pNp3/2P1P3/8/PP3PPP/6K1 b - - 0 1', marks: ['e7', 'd6', 'c5', 'e5'] },
          { t: 'choice', h: 'Đặt Tốt ở đâu?', p: 'Bạn còn một Tượng đi ô sáng. Nên đặt các Tốt của mình ở ô màu nào?', opts: ['Ô sáng, cùng màu với Tượng', 'Ô tối, khác màu với Tượng', 'Màu nào cũng như nhau'], a: 1, ok: 'Tốt đứng ô tối thì không chắn Tượng, và hai bên bổ sung cho nhau: Tốt canh ô tối, Tượng canh ô sáng.' }
        ] }
      ]
    },
    {
      id: 'u10', piece: 'k', name: 'Vua', title: 'Tàn cuộc',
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
        ] },
        { id: 'l62', title: 'Ô then chốt', steps: [
          { t: 'read', h: 'Vua đi trước, Tốt theo sau', p: 'Mỗi Tốt có ba **ô then chốt** nằm phía trước nó. Vua bên mạnh chiếm được một trong ba ô đó thì Tốt chắc chắn phong cấp. Với Tốt e4, đó là d6, e6 và f6.', fen: '4k3/8/8/8/4P3/4K3/8/8 w - - 0 1', marks: ['d6', 'e6', 'f6'] },
          { t: 'move', h: 'Đừng vội đẩy Tốt', p: 'Tốt e2 có ba ô then chốt là d4, e4 và f4. Hãy đưa Vua lên trước.', fen: '8/3k4/8/8/8/8/3KP3/8 w - - 0 1', line: [['d2e3', 'd2d3', 'd2c3']], wrong: 'Sau nước đó Vua đen kịp ra chặn, và ván cờ hòa. Vua trắng phải tiến lên trước Tốt.', ok: 'Vua tiến lên chiếm ô then chốt, Tốt để dành. Mỗi nước Tốt chưa đi là một nước chờ quý giá.' },
          { t: 'choice', h: 'Vua ở hàng 6', p: 'Vua trắng đứng ngay trước Tốt của mình, ở hàng 6. Kết quả là gì?', fen: '4k3/8/4K3/4P3/8/8/8/8 b - - 0 1', opts: ['Hòa nếu Đen đi trước', 'Trắng thắng, dù bên nào đi trước', 'Hòa, dù bên nào đi trước'], a: 1, ok: 'Vua ở hàng 6 ngay trước Tốt của mình là thắng chắc, trừ Tốt cột a và cột h.' }
        ] },
        { id: 'l63', title: 'Tốt biên', steps: [
          { t: 'read', h: 'Ngoại lệ ở cột a và cột h', p: 'Tốt ở cột biên khó phong cấp hơn hẳn. Chỉ cần Vua bên thủ vào được **góc phong cấp**, ván cờ hòa: bên mạnh không thể đuổi Vua ra mà không làm nó hết nước đi.', fen: '7k/8/6K1/7P/8/8/8/8 w - - 0 1', marks: ['h8'] },
          { t: 'choice', h: 'Trắng đi. Kết quả?', p: 'Vua đen đã ngồi trong góc h8. Trắng có Vua ở g6 và Tốt h5.', fen: '7k/8/6K1/7P/8/8/8/8 w - - 0 1', opts: ['Trắng thắng', 'Hòa', 'Tùy bên nào đi trước'], a: 1, ok: 'Tốt lên h6 rồi h7 thì Vua đen hết nước đi: hòa pat. Còn nếu Vua trắng lùi ra, Vua đen cứ đi qua đi lại giữa g8 và h8.' },
          { t: 'choice', h: 'Chọn Tốt để giữ', p: 'Sắp vào tàn cuộc chỉ còn Vua và một Tốt. Giữ Tốt nào thì nhiều cơ hội thắng hơn?', opts: ['Tốt cột h', 'Tốt cột e', 'Như nhau'], a: 1, ok: 'Khi đổi quân về tàn cuộc, hãy cố giữ Tốt ở các cột giữa và tránh chỉ còn lại Tốt biên.' }
        ] },
        { id: 'l64', title: 'Vua và Xe: cái hộp', steps: [
          { t: 'read', h: 'Nhốt Vua vào hộp', p: 'Xe vạch ra một **cái hộp** mà Vua đối phương không ra được. Mỗi khi có thể, hãy thu nhỏ hộp lại. Khi Xe cần giúp, đưa Vua mình lại gần. Cuối cùng Vua đối phương bị ép ra mép bàn.', fen: '8/8/6k1/8/4R3/4K3/8/8 w - - 0 1', marks: ['f5', 'g5', 'h5', 'f6', 'g6', 'h6', 'f7', 'g7', 'h7', 'f8', 'g8', 'h8'] },
          { t: 'move', h: 'Nước chờ', p: 'Vua đen đã ở mép bàn nhưng hai Vua chưa đối mặt. Chiếu hết trong 2 nước: hãy lấy trước cột h của nó.', fen: '6k1/8/5K2/8/8/8/8/R7 w - - 0 1', mate: 2, wrong: 'Chiếu ngay thì Vua đen chạy thoát. Tìm một nước Xe không chiếu, nhưng không cho Vua sang cột h.', ok: 'Vua đen buộc phải sang f8, đối mặt với Vua trắng. Xe chiếu hết ở hàng 8.' },
          { t: 'choice', h: 'Khi Xe bị tấn công', p: 'Vua đối phương tiến lại tấn công Xe của bạn, mà Vua bạn chưa kịp tới bảo vệ. Làm gì?', opts: ['Đưa Xe ra xa trên cùng hàng hoặc cột, vẫn giữ cái hộp', 'Bỏ luôn quân Xe', 'Chiếu liên tục'], a: 0, ok: 'Xe mạnh ở tầm xa. Giữ nguyên bức tường, chỉ đổi chỗ đứng.' }
        ] },
        { id: 'l65', title: 'Tàn cuộc Xe: hai thế kinh điển', steps: [
          { t: 'read', h: 'Thế Philidor: bên thủ giữ hòa', p: 'Xe và Tốt đấu Xe là tàn cuộc gặp nhiều nhất. Bên thủ hòa được nếu Vua đứng ở ô phong cấp và Xe **canh hàng 6**, không cho Vua đối phương tiến lên. Khi Tốt tiến tới hàng 6, Xe lùi về hàng 1 để chiếu từ phía sau.', fen: '4k3/7R/r7/3KP3/8/8/8/8 w - - 0 1', marks: ['a6', 'e8'] },
          { t: 'read', h: 'Thế Lucena: bên mạnh thắng', p: 'Nếu Tốt đã tới hàng 7 và Vua bên mạnh đứng ngay trước nó, bên mạnh thắng bằng kỹ thuật **bắc cầu**: Xe lên hàng 4 để sau đó che cho Vua khỏi các nước chiếu. Bạn chưa cần thuộc từng nước, chỉ cần nhớ hình dạng hai thế này.', fen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1', marks: ['b7', 'b8'] },
          { t: 'choice', h: 'Ghi nhớ', p: 'Bạn là bên thủ trong tàn cuộc Xe và Tốt đấu Xe. Vua bạn đã đứng ở ô phong cấp. Xe nên làm gì?', opts: ['Canh hàng 6, chặn Vua đối phương', 'Đứng ngay trước mặt Tốt', 'Đi ăn các Tốt khác ở xa'], a: 0, ok: 'Đó là cách thủ Philidor. Rất nhiều ván tàn cuộc Xe kém một Tốt vẫn hòa được nhờ cách thủ này.' }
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
    { id: 'p14', theme: 'endgame', name: 'Tốt về đích', goal: 'Trắng đi và thắng', lv: 3, fen: '1k6/8/1PK5/8/8/8/8/8 w - - 0 1', line: ['b6b7', 'b8a7', 'c6c7'], wrong: 'Sau nước đó Vua đen ăn được Tốt. Thử lại.', ok: 'Đẩy Tốt trước, rồi Vua canh ô phong cấp.' },
    { id: 'p15', theme: 'mate', name: 'Hậu và Tượng', goal: 'Trắng đi, chiếu hết trong 1 nước', lv: 1, fen: '5rk1/5p1p/6pQ/8/8/2B5/8/6K1 w - - 0 1', mate: 1, ok: 'Hậu vào g7 dưới sự bảo vệ của Tượng c3.' },
    { id: 'p16', theme: 'mate', name: 'Chiếu đôi', goal: 'Trắng đi, chiếu hết trong 1 nước', lv: 2, fen: '2bkr3/2p5/8/8/3B4/8/8/3R2K1 w - - 0 1', mate: 1, ok: 'Tượng và Xe cùng chiếu. Đen không thể ăn hay chặn cả hai, và Vua cũng không còn ô nào để chạy.' },
    { id: 'p17', theme: 'tactic', name: 'Hậu chiếu, bắt Mã', goal: 'Trắng đi, thắng Mã', lv: 2, fen: '6k1/5pp1/6rp/n7/8/7P/5PP1/3Q2K1 w - - 0 1', line: ['d1d8', 'g8h7', 'd8a5'], wrong: 'Tìm nước chiếu mà từ ô đó Hậu cũng nhìn thấy Mã a5.', ok: 'Từ d8, Hậu chiếu dọc hàng 8 và nhìn chéo xuống Mã a5. Mã ở biên, không ai bảo vệ, là mục tiêu dễ nhất.' },
    { id: 'p18', theme: 'tactic', name: 'Chiếu mở', goal: 'Trắng đi, thắng Xe', lv: 2, fen: '4k3/ppp2p1p/6r1/8/4B3/8/PP6/4R2K w - - 0 1', line: ['e4g6'], wrong: 'Tượng rời cột e là Xe chiếu Vua. Vậy Tượng nên đi đâu cho có lời nhất?', ok: 'Tượng ăn Xe, còn Xe e1 chiếu Vua. Đen phải lo thoát chiếu nên không kịp ăn lại Tượng.' },
    { id: 'p19', theme: 'tactic', name: 'Kéo Vua khỏi Hậu', goal: 'Trắng đi, thắng Hậu', lv: 3, fen: 'r5k1/1p3qp1/8/8/8/5Q2/6P1/6KR w - - 0 1', line: ['h1h8', 'g8h8', 'f3f7'], wrong: 'Hậu f7 chỉ có Vua bảo vệ. Tìm nước thí quân kéo Vua đi chỗ khác.', ok: 'Vua buộc phải ăn Xe ở h8 và bỏ lại Hậu. Trắng mất Xe, được Hậu.' },
    { id: 'p20', theme: 'tactic', name: 'Mã ở biên', goal: 'Trắng đi, bắt quân Mã', lv: 2, fen: '6k1/5ppp/5p2/7n/8/2N1P3/5PPP/6K1 w - - 0 1', line: ['g2g4'], wrong: 'Mã h5 không còn ô nào để chạy. Chỉ cần một quân rẻ tới tấn công nó.', ok: 'Ô f4 và g3 bị Tốt trắng canh, ô f6 và g7 có Tốt đen đứng. Mã hết đường chạy.' },
    { id: 'p21', theme: 'mate', name: 'Thí Hậu mở cột', goal: 'Trắng đi, chiếu hết trong 2 nước', lv: 3, fen: '4kb1r/p2n1ppp/4p3/6B1/8/1Q6/8/3R2K1 w - - 0 1', mate: 2, wrong: 'Mã d7 đang chắn cột d. Tìm nước chiếu buộc nó phải rời đi.', ok: 'Mã buộc phải ăn Hậu ở b8 và mở cột d. Xe xuống d8 chiếu hết, có Tượng g5 bảo vệ.' },
    { id: 'p22', theme: 'endgame', name: 'Nước chờ của Xe', goal: 'Trắng đi, chiếu hết trong 2 nước', lv: 2, fen: '1k6/8/2K5/8/8/8/8/7R w - - 0 1', mate: 2, wrong: 'Chiếu ngay thì Vua đen chạy thoát. Hãy lấy trước cột a của nó.', ok: 'Xe lấy cột a, Vua đen buộc phải sang c8 đối mặt với Vua trắng, rồi Xe chiếu hết ở hàng 8.' },
    { id: 'p23', theme: 'endgame', name: 'Phong Mã', goal: 'Trắng đi và thắng', lv: 3, fen: '8/4P1k1/5q2/8/8/8/PP6/K7 w - - 0 1', line: ['e7e8n', 'g7f7', 'e8f6'], wrong: 'Phong Hậu thì Hậu đen xuống hàng 1 và chiếu hết sau hai nước. Có quân nào phong lên là chiếu ngay không?', ok: 'Phong Mã kèm chiếu, đồng thời bắt luôn Hậu. Không phải lúc nào Hậu cũng là lựa chọn tốt nhất.' },
    { id: 'p24', theme: 'tactic', name: 'Tốt đánh quân bị ghim', goal: 'Trắng đi, thắng Mã', lv: 2, fen: '4k3/1p3ppp/2n5/1B6/3P4/8/5PPP/6K1 w - - 0 1', line: ['d4d5', 'e8f8', 'd5c6'], wrong: 'Đổi Tượng lấy Mã thì hòa vốn. Mã c6 đang bị ghim, hãy tấn công nó bằng quân rẻ nhất.', ok: 'Mã bị ghim vào Vua nên không chạy được, và Tốt ăn nó.' }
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
  ],

  /* Nguồn tham khảo cho cấu trúc lộ trình. Mọi thế cờ và lời giảng trong app là tự biên soạn. */
  sources: [
    { name: 'Phương pháp Các bước (Stappenmethode), Bước 1 đến Bước 3', by: 'Rob Brunia và Cor van Wijgerden', note: 'Thứ tự các chủ đề trong lộ trình, từ luật chơi tới chiến thuật và tàn cuộc, phỏng theo trình tự của giáo trình cờ vua Hà Lan này.', url: 'https://www.stappenmethode.nl' },
    { name: 'Lichess Learn', by: 'lichess.org', note: 'Danh mục chủ đề cho người mới bắt đầu, dùng để đối chiếu phần luật và kỹ năng cơ bản.', url: 'https://lichess.org/learn' },
    { name: 'Lichess Practice', by: 'lichess.org', note: 'Danh mục chủ đề chiến thuật, chiếu hết mẫu và tàn cuộc, dùng để đối chiếu cho các chặng nâng cao.', url: 'https://lichess.org/practice' },
    { name: 'Thế cờ và lời giảng', by: 'Tốt', note: 'Thế cờ và phần giải thích là tự biên soạn, không sao chép từ các nguồn trên, và đều được kiểm tra bằng engine. Riêng hai thế Lucena và Philidor là thế kinh điển trong sách tàn cuộc.' }
  ]
};
