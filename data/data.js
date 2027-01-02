const SITE = {
  ten: "GU CÀ PHÊ",
  tagline: "Chúng tôi mua, nếm mù, chấm điểm — để bạn không phải đoán.",
  capNhat: "06/12/2026",
  domain: "gucaphe.vn",
  // Dán GA4 Measurement ID (dạng G-XXXXXXX) vào đây để tự bật đo lường funnel.
  // Để trống "" thì không có analytics nào chạy — trang vẫn hoạt động bình thường.
  ga4: "G-4RR9SDJ34E"
};

const QUY_TRINH = [
  "Mua <b>ẩn danh</b> trên Shopee bằng tiền của chúng tôi — không nhận hàng tài trợ, không nhận mẫu thử từ nhà bán.",
  "Mọi mẫu đều được pha trong <b>cùng điều kiện</b>: cỡ xay <code>medium</code>, tỷ lệ <code>1:15</code>, nước <code>92°C</code>.",
  "Nếm <b>mù</b> — che nhãn, che giá; chấm điểm xong mới bóc ra xem là loại nào.",
  "Ghi nhận <b>ba tiêu chí cảm quan</b>: độ chua, độ đậm, hậu vị. Đồng thời hiển thị giá quy đổi <code>/100g</code> để dễ so sánh — giá không phải tiêu chí cảm quan.",
  "Gói đã uống nhưng <b>chưa nếm mù</b> được gắn nhãn <b>“Đã uống”</b> — không công bố điểm số, không chấm theo cảm nhận nhớ lại."
];

/* ============================================================
   SCHEMA CHUẨN CHO MỖI SẢN PHẨM (SP) — thêm nhà mới thì theo đúng bộ này.
   Định danh:   id · brand(nhà rang) · ten · gia · gram · slug · nhom · pha[]
   Vùng nguyên liệu: vungSlug ("nam-ban"|"cau-dat"|"lac-duong"|"da-lat"|null) · xaHuyen
   Nguồn/kỹ thuật:   giong · doCao (vd "1550 MASL") · process · roast · ngayRang
   Đánh giá (điền khi đã nếm mù, còn lại null): tested · diem · chua · dam · hau · notes[]
   Mô tả:            flavor · nen[] · khong[]
   Thương mại:       link (Shopee/CTV/web nhà) · lazada · tiki (tuỳ chọn) · anh
   → Chỉ cần đổi tested:false→true + điền diem/chua/dam/hau là bảng xếp hạng,
     schema Review và trang /review TỰ cập nhật. Trường chưa biết để null/"" — KHÔNG bịa.
   → MẪU ĐĂNG SẢN PHẨM copy-paste: docs/product-template.js
     ĐẶC TẢ đầy đủ (thứ tự section, quy tắc ẩn/hiện): docs/product-review-spec.md
   ============================================================ */
const SP = [
  { id:"lb1", guPick:"editor", confidence:"blind_tested", selectionCriteria:{signature:true,community:true,khacBiet:true,hocThuat:true,benVung:true}, brand:"Sơn Pacamara", ten:"Lang Biang Specialty 250g", nhom:"hat", gia:300000, gram:250,
    slug:"son-pacamara-lang-biang", pha:["v60"],
    vungSlug:"lac-duong", xaHuyen:"Lạc Dương, Lâm Đồng",
    giong:"Catimor, Caturra", doCao:"~1.400–1.500m (vùng Lạc Dương)", process:"Natural", roast:"Light", ngayRang:"",
    tested:true, daUong:true, chungNhan:"Farm minh bạch · Lạc Dương", diem:9.3, chua:4, dam:3, hau:5, ngot:4, sach:5,
    chot:"Một trong những Arabica cân bằng, sạch nhất Gu từng thử.",
    nhanXet:"Gói Arabica cân bằng và sạch, rất hợp người bắt đầu với V60. Chua sáng vừa phải kiểu cam chanh, hương hoa rõ, hậu vị ngọt kéo dài — không quá ‘đấu giải’, rất dễ thích. Giá 108k/100g là hợp lý cho chất lượng này.",
    flavor:"Hoa, đào, cam vàng, mật ong. Hậu vị sạch và kéo dài.", notes:["Hoa","Đào","Cam vàng","Mật ong"],
    tags:["Chua sáng","Hương hoa quả","Pha V60"],
    viSaoDiem:["Hậu vị rất sạch, kéo dài","Hương hoa rõ, chua sáng cân bằng","Không có lỗi vị (defect)","Giá/100g hợp lý cho chất lượng"],
    nen:["Pha V60 hoặc pour over","Thích vị trái cây, chua sáng","Chấp nhận 108.000₫/100g cho hạt tốt"],
    khong:["Chỉ có phin — rang sáng pha phin dễ chua gắt","Quen gu đậm đắng","Muốn cà phê uống hằng ngày giá mềm"],
    faq:[
      {q:"Gói này có hợp pha V60 không?",a:"Rất hợp. Rang sáng, chua sáng và hương hoa của gói này được V60 / pour over tôn lên rõ nhất. Pha phin dễ bị chua gắt."},
      {q:"Người mới nên bắt đầu với gói này?",a:"Hợp nếu bạn muốn làm quen vị Arabica chua sáng, sạch. Nếu quen gu phin đậm đắng thì nên chuyển dần."},
      {q:"Giá 270.000₫ có đáng không?",a:"Quy ra 108.000₫/100g — thuộc nhóm cao, nhưng đây là gói Gu chấm mù cao nhất tới nay (9.3/10). Với người thật sự để ý vị, đáng."}
    ],
    link:"https://s.shopee.vn/8pkbckR0IT", anh:"assets/img/products/son-lang-biang.webp" },

  /* ===== Sơn Pacamara — 2 gói micro-lot khác (xác minh từ store chính thức). ===== */
  { id:"sp-pacamara", guPick:"signature", confidence:"editor_tasted", verificationDate:"2026-07-31",
    selectionCriteria:{signature:true,community:true,khacBiet:true,hocThuat:true,benVung:true},
    brand:"Sơn Pacamara", ten:"Pacamara Sơn Farm — Micro-lot 100g", nhom:"hat", gia:220000, gram:100,
    slug:"son-pacamara-pacamara", pha:["v60"],
    vungSlug:"lac-duong", xaHuyen:"Sơn Farm, Đà Lạt",
    giong:"Pacamara", doCao:"~1.400–1.600m (vùng Đà Lạt)", process:"Double anaerobic washed", roast:"Light", ngayRang:"",
    tested:false, daUong:true, chungNhan:"Nhà rang công bố 81–83 SCA", diem:null, chua:null, dam:null, hau:null,
    chot:"Giống Pacamara hiếm, lên men anaerobic — chính là nguồn cảm hứng đặt tên Sơn Pacamara.",
    flavor:"Đã mua và uống thật — cân bằng giữa độ chua sáng, thể chất (body) vừa và dư vị ngọt ngào. Micro-lot Pacamara lên men anaerobic từ Sơn Farm (bản New Crop 2026); nhà rang công bố 81–83 điểm SCA. Điểm chấm mù (blind) của Gu sẽ cập nhật sau — chúng tôi không gắn số khi chưa nếm mù.",
    notes:[], tags:["Chua sáng","Body vừa","Dư vị ngọt"],
    nen:["Muốn thử giống hiếm Pacamara","Pha V60 / pour over để tôn hương","Thích khám phá lô lên men"],
    khong:["Chủ yếu pha phin đậm sữa","Thích vị quen, an toàn"],
    faq:[
      {q:"Pacamara là giống gì?",a:"Là giống lai hạt to hiếm (Pacas × Maragogipe), cho tách cà phê phức hợp, thường thấy ở các cuộc thi đặc sản. Cũng là giống đặt tên cho thương hiệu Sơn Pacamara."},
      {q:"Gói này bao nhiêu điểm?",a:"Gu đã mua và uống thật — thấy cân bằng, dễ chịu — nhưng chưa nếm mù nên chưa gắn điểm của Gu. Nhà rang công bố 81–83 điểm SCA. Nếm mù xong Gu sẽ cập nhật điểm."},
      {q:"Hợp pha gì?",a:"Rang sáng, lên men anaerobic nên hợp pour over (V60, Chemex) để tôn hương trái cây và hoa; không hợp pha phin đậm."}
    ],
    link:"https://s.shopee.vn/60QQdAGwIl", anh:"assets/img/products/son-pacamara-bag.webp" },

  { id:"sp-heirloom", guPick:"collector", confidence:"editor_tasted", verificationDate:"2026-07-31",
    selectionCriteria:{signature:false,community:true,khacBiet:true,hocThuat:true,benVung:false},
    brand:"Sơn Pacamara", ten:"Heirloom Sơn Farm — 100% Arabica 250g", nhom:"hat", gia:265000, gram:250,
    slug:"son-pacamara-heirloom", pha:["v60"],
    vungSlug:"lac-duong", xaHuyen:"Sơn Farm, Đà Lạt",
    giong:"Heirloom (Arabica lâu năm)", doCao:"~1.400–1.600m (vùng Đà Lạt)", process:"Double washed", roast:"Light", ngayRang:"",
    tested:false, daUong:true, chungNhan:"", diem:null, chua:null, dam:null, hau:null,
    chot:"Heirloom Sơn Farm — Arabica lâu năm, double washed rang sáng; chua sáng, cam chanh.",
    flavor:"Đã mua và uống thật — chua sáng kiểu cam chanh, ngọt nhẹ như đường nâu, hậu sạch; hợp pour over (V60, Chemex). Lô Heirloom (Arabica lâu năm, Sơn Farm, Đà Lạt), double washed, rang sáng. Điểm chấm mù (blind) sẽ cập nhật sau — chúng tôi không gắn số khi chưa nếm mù.",
    notes:[], tags:["Heirloom","Chua sáng","Pour over"],
    nen:["Thích Arabica giống lâu năm","Pha V60 / pour over để tôn hương","Thích vị chua sáng, cam chanh"],
    khong:["Thích vị đậm kiểu Robusta","Chủ yếu pha phin (rang sáng dễ chua gắt)"],
    faq:[
      {q:"Heirloom là giống gì?",a:"Ở đây “Heirloom” chỉ các cây Arabica lâu năm trồng tại Sơn Farm (không xác định rõ giống). Nhà rang lên men double washed để giữ vị sạch và sáng."},
      {q:"Gói này bao nhiêu điểm?",a:"Gu chưa nếm mù gói này nên chưa gắn điểm. Mô tả vị (cam chanh, đường nâu, chua sáng) là do nhà rang công bố; khi nào nếm mù xong Gu sẽ cập nhật."},
      {q:"Có gói lớn hơn không?",a:"Có. Ngoài gói 250g (265.000₫) còn gói 500g (500.000₫) — quy ra 100g, gói 500g rẻ hơn khoảng 6.000₫; mua nguyên gói 500g tiết kiệm khoảng 30.000₫."}
    ],
    link:"https://s.shopee.vn/19DTxusCw", anh:"assets/img/products/son-heirloom-2026.webp" },

  { id:"sp-fruitmood", guPick:"signature", confidence:"editor_tasted", verificationDate:"2026-07-31", selectionCriteria:{signature:true,community:true,khacBiet:true,hocThuat:true,benVung:true}, brand:"Sơn Pacamara", ten:"Fruit Mood — Special Blend 250g", nhom:"hat", gia:255000, gram:250,
    slug:"son-pacamara-fruit-mood", pha:["v60","coldbrew","phin","espresso"],
    vungSlug:"da-lat", xaHuyen:"Đà Lạt + Lang Biang, Lâm Đồng",
    giong:"Blend Arabica (Typica, Heirloom)", doCao:"~1.400–1.600m (Đà Lạt, Lang Biang)", process:"Washed", roast:"Medium-light", ngayRang:"",
    tested:false, daUong:true, chungNhan:"Sơn Pacamara · Special Blend", diem:null, chua:null, dam:null, hau:null,
    chot:"Fruit Mood — blend Đà Lạt + Lang Biang, ngọt dày, đậm vị, trái cây nhiệt đới.",
    flavor:"Đã mua và uống thật — ngọt dày, đậm vị nhưng vẫn tươi tắn trái cây nhiệt đới (xoài, caramel). Blend Special của Sơn Pacamara: hạt Đà Lạt (rang vừa) trộn Lang Biang (rang sáng), 100% Arabica specialty — hợp mọi cách pha, từ pour over, phin, espresso đến cold brew. Điểm chấm mù (blind) sẽ cập nhật sau — chúng tôi không gắn số khi chưa nếm mù.",
    notes:[], tags:["Ngọt dày · trái cây","Đậm vị","Mọi cách pha"],
    nen:["Thích ngọt dày, trái cây nhiệt đới","Muốn một gói pha kiểu gì cũng hợp","Mê cold brew ngọt mát"],
    khong:["Thích chua sáng gắt thuần rang nhạt","Tìm single-origin lô rõ vùng"],
    faq:[
      {q:"Fruit Mood pha kiểu gì cũng được?",a:"Đúng vậy — blend rang vừa-sáng, hợp pour over, phin, espresso và cold brew. Cold brew cho ra vị ngọt trái cây rất dễ uống."},
      {q:"Fruit Mood blend từ gì?",a:"Hạt Đà Lạt rang vừa trộn Lang Biang rang sáng (100% Arabica specialty), cho vị ngọt dày, đậm mà vẫn tươi trái cây. Tên cũ là Breezy Blend."},
      {q:"Gói này bao nhiêu điểm?",a:"Gu đã mua và uống thật, thấy ngọt dày dễ chịu, nhưng chưa nếm mù nên chưa gắn điểm."}
    ],
    link:"https://s.shopee.vn/40fMFepaQu", anh:"assets/img/products/son-fruit-mood.webp" },

  /* ===== 3 nhà Nam Ban — so sánh trung lập. Chưa nếm mù → tested:false. ===== */
  { id:"nb-bui", guPick:"editor", confidence:"editor_tasted", selectionCriteria:{signature:true,community:true,khacBiet:true,hocThuat:true,benVung:true}, brand:"Bui Coffee Supply", ten:"Fine Robusta Nam Ban (lên men muối) 250g", nhom:"hat", gia:179000, gram:250,
    slug:"bui-fine-robusta-nam-ban", pha:["phin","espresso"],
    vungSlug:"nam-ban", xaHuyen:"Nam Ban, Lâm Hà",
    giong:"Fine Robusta", doCao:"~800–1.000m (vùng Nam Ban)", process:"Lên men muối (Natri Clorua)", roast:"Medium", ngayRang:"",
    tested:false, daUong:true, chungNhan:"Top 14 Thế giới · CQI 2024", diem:null, chua:null, dam:null, hau:null,
    flavor:"Đã mua và uống thật — đậm, cảm giác đầy miệng, hậu ngọt, đúng chất Fine Robusta đấu giải. Đây là gói để lại ấn tượng mạnh nhất với chúng tôi. Điểm chấm mù (blind) sẽ cập nhật sau — chúng tôi không gắn số khi chưa chấm mù.", notes:[],
    tags:["Đậm đầy miệng","Hậu ngọt","Pha phin/máy"],
    nen:["Muốn thử đặc sản đạt giải quốc tế","Gu đậm đà","Pha phin hoặc espresso"],
    khong:["Ngân sách rất eo hẹp","Thích chua sáng nhẹ kiểu Arabica"],
    link:"https://buicoffeesupply.com/san-pham/fine-robusta-nam-ban-len-men-muoi/", anh:"assets/img/products/bui-fine-robusta.jpg" },
  { id:"tt-sanhdieu", guPick:"editor", confidence:"editor_tasted", verificationDate:"2026-07-31", selectionCriteria:{signature:true,community:false,khacBiet:true,hocThuat:true,benVung:true}, brand:"Tám Trình Coffee", ten:"Golden Birds Sành Điệu — 70% Robusta / 30% Arabica 250g", nhom:"hat", gia:135000, gram:250,
    slug:"tam-trinh-golden-birds-sanh-dieu", pha:["phin"],
    vungSlug:"nam-ban", xaHuyen:"Lâm Hà (Robusta) + Lạc Dương (Arabica)",
    giong:"Blend 70% Robusta + 30% Arabica", doCao:"Robusta ~800–1.000m (Lâm Hà) + Arabica ~1.400–1.500m (Lạc Dương)", process:"", roast:"Medium", ngayRang:"",
    tested:false, daUong:true, chungNhan:"Tám Trình · từ 1995 · tem truy xuất nguồn gốc", diem:null, chua:null, dam:null, hau:null,
    chot:"Golden Birds Sành Điệu — blend Robusta-Arabica rang mộc, dễ uống, hợp phin.",
    flavor:"Đã mua và uống thật — dễ uống, cân bằng, không kén gu; đắng dịu, hậu ngọt, hợp pha phin hằng ngày. Dòng Golden Birds ‘Sành Điệu’ của Tám Trình: 70% Robusta (Lâm Hà) trộn 30% Arabica (Lạc Dương), rang mộc không tẩm ướp. Nhà rang mô tả: đắng dịu hơn dòng truyền thống, thơm tự nhiên, thanh ngọt hậu. Điểm chấm mù (blind) sẽ cập nhật sau — chúng tôi không gắn số khi chưa chấm mù.", notes:[],
    tags:["Dễ uống","Đắng dịu, hậu ngọt","Pha phin"],
    nen:["Gu phin Việt truyền thống, dễ uống","Muốn blend Robusta-Arabica cân bằng","Uống phin hằng ngày, giá mềm"],
    khong:["Thích chua sáng, trái cây kiểu Arabica rang sáng","Tìm single-origin rõ lô, rõ vùng","Chủ yếu pha pour over / V60"],
    faq:[
      {q:"Gói này hợp pha gì?",a:"Blend 70% Robusta rang mộc, làm riêng cho pha phin truyền thống — đậm, đắng dịu, hậu ngọt. Không phải gói pour over rang sáng."},
      {q:"Có mấy cỡ gói?",a:"Có 250g và 500g, kèm combo 2 gói 500g; giá dao động 135.000₫–490.000₫ theo trọng lượng. Chọn Nguyên hạt hoặc Bột pha phin."},
      {q:"Gói này bao nhiêu điểm?",a:"Gu đã mua và uống thật, thấy dễ uống và cân bằng, nhưng chưa nếm mù nên chưa gắn điểm. Mô tả vị theo cảm nhận thật cộng công bố của nhà rang."}
    ],
    link:"https://s.shopee.vn/9ANS2eMm0w", anh:"assets/img/products/golden-birds-sanh-dieu.webp" },
  { id:"nb-dehavi", guPick:"editor", confidence:"editor_tasted", selectionCriteria:{signature:true,community:true,khacBiet:true,hocThuat:true,benVung:true}, brand:"Dehavi (Hân Vinh)", ten:"Yellow Bourbon Cầu Đất 250g", nhom:"hat", gia:175000, gram:250,
    slug:"dehavi-yellow-bourbon-cau-dat", pha:["phin","espresso"],
    vungSlug:"cau-dat", xaHuyen:"Cầu Đất, Đà Lạt, Lâm Đồng",
    giong:"Yellow Bourbon (Arabica)", doCao:"1.550–1.700m", process:"Full washed", roast:"Medium", ngayRang:"",
    tested:false, daUong:true, chungNhan:"OCOP 4 sao · ISO 22000", diem:null, chua:null, dam:null, hau:null,
    chot:"Yellow Bourbon Cầu Đất — ngọt trái cây, chocolate sữa, hậu vị sạch.",
    nhanXet:"Gói 100% Yellow Bourbon rang mộc từ Cầu Đất (1.550–1.700m), sơ chế full washed. Vị ngọt trái cây, chocolate sữa, thoáng hương nhài, hậu vị sạch — dễ uống, hợp cả pha phin lẫn pha máy. Là dòng chủ lực dễ tiếp cận của Dehavi cho người mới bước vào specialty.",
    flavor:"Đã mua và uống thật — ngọt trái cây, chocolate sữa, thoáng hương nhài, hậu vị sạch. 100% Yellow Bourbon rang mộc. Điểm chấm mù (blind) sẽ cập nhật sau — chúng tôi không gắn số khi chưa chấm mù.", notes:[],
    tags:["Yellow Bourbon","Ngọt · chocolate","Cầu Đất 1.550m"],
    nen:["Mới uống đặc sản","Thích ngọt trái cây, chocolate sữa","Pha phin hoặc pha máy"],
    khong:["Muốn dòng đạt giải quốc tế","Thích rang nhạt, chua sáng gắt"],
    faq:[
      {q:"Yellow Bourbon là gì?",a:"Là biến chủng Arabica cho quả chín màu vàng, nổi tiếng vị ngọt và cân bằng. Gói này 100% Yellow Bourbon trồng ở Cầu Đất 1.550–1.700m, sơ chế full washed."},
      {q:"Gói này hợp pha gì?",a:"Rang medium, sơ chế washed nên linh hoạt — hợp pha phin và pha máy, vẫn ổn với pour over."},
      {q:"Có hợp người mới không?",a:"Rất hợp. Vị ngọt, sạch, dễ uống, giá dễ tiếp cận — là điểm vào specialty dễ chịu."}
    ],
    link:"https://s.shopee.vn/9V0IonuyQr", anh:"assets/img/products/dehavi-yellow-bourbon-bag.webp" },
  { id:"dh-arabica", guPick:"signature", confidence:"editor_tasted", verificationDate:"2026-07-31", selectionCriteria:{signature:true,community:true,khacBiet:false,hocThuat:true,benVung:true}, brand:"Dehavi (Hân Vinh)", ten:"100% Arabica Cầu Đất Pha Máy 250g", nhom:"hat", gia:105000, gram:250,
    slug:"dehavi-arabica-pha-may", pha:["espresso","phin"],
    vungSlug:"cau-dat", xaHuyen:"Cầu Đất, Đà Lạt",
    giong:"Arabica Catimor", doCao:"1.650–1.700m", process:"Washed / Honey", roast:"Medium", ngayRang:"",
    tested:false, daUong:true, chungNhan:"Dehavi · Cầu Đất 1.650m", diem:null, chua:null, dam:null, hau:null,
    chot:"100% Arabica Cầu Đất pha máy — chua thanh, thảo mộc, hậu ngọt.",
    flavor:"Đã mua và uống thật — chua thanh, hương thảo mộc, hậu ngọt; bản Honey cân bằng hơn. 100% Arabica Cầu Đất (Catimor, 1.650–1.700m), rang mộc, chế biến Washed/Honey; làm cho pha máy nhưng pha phin cũng tốt. Điểm chấm mù (blind) sẽ cập nhật sau — chúng tôi không gắn số khi chưa nếm mù.",
    notes:[], tags:["Chua thanh","Pha máy/phin","Arabica Cầu Đất"],
    nen:["Pha máy espresso, moka pot","Thích Arabica chua thanh, hậu ngọt","Muốn single-origin Cầu Đất giá mềm"],
    khong:["Gu đậm đắng kiểu Robusta","Chủ yếu uống phin đậm sữa"],
    faq:[
      {q:"Washed và Honey khác gì?",a:"Washed cho vị sạch, chua thanh, hương thảo mộc; Honey ngọt và cân bằng hơn. Chọn theo gu."},
      {q:"Gói này hợp pha gì?",a:"Làm cho pha máy (espresso, moka pot), pha phin / pour over vẫn tốt. Rang medium."},
      {q:"Gói này bao nhiêu điểm?",a:"Gu chưa nếm mù nên chưa gắn điểm. Mô tả vị theo nhà rang công bố; nếm mù xong Gu sẽ cập nhật."}
    ],
    link:"https://s.shopee.vn/2qTOqpC9bY", anh:"assets/img/products/dehavi-arabica-pha-may.webp" },
  { id:"dh-blend", guPick:"collector", confidence:"editor_tasted", verificationDate:"2026-07-31", selectionCriteria:{signature:true,community:true,khacBiet:false,hocThuat:true,benVung:true}, brand:"Dehavi (Hân Vinh)", ten:"Blend Robusta–Arabica Pha Máy 250g", nhom:"hat", gia:80000, gram:250,
    slug:"dehavi-blend-pha-may", pha:["espresso","phin"],
    vungSlug:"nam-ban", xaHuyen:"Robusta Nam Ban + Arabica Cầu Đất",
    giong:"Blend Robusta (Nam Ban) + Arabica (Cầu Đất)", doCao:"Robusta ~800–1.000m (Nam Ban) + Arabica ~1.400–1.650m (Cầu Đất)", process:"Natural / Honey", roast:"Medium", ngayRang:"",
    tested:false, daUong:true, chungNhan:"Dehavi · rang mộc", diem:null, chua:null, dam:null, hau:null,
    chot:"Blend pha máy Robusta Nam Ban + Arabica Cầu Đất — đậm đà vừa, ít gắt.",
    flavor:"Đã mua và uống thật — đậm đà vừa phải, ít gắt, dậy hương Robusta hoà quyện chua thanh và hậu ngọt của Arabica. Blend pha máy của Dehavi: Robusta Nam Ban + Arabica Cầu Đất, rang mộc, Natural/Honey, tỉ lệ tuỳ chọn (5-5, 7-3, 9-1 — càng nhiều Robusta càng đậm và nhiều caffeine). Điểm chấm mù (blind) sẽ cập nhật sau — chúng tôi không gắn số khi chưa nếm mù.",
    notes:[], tags:["Đậm đà vừa","Pha máy/phin","Robusta–Arabica"],
    nen:["Pha máy espresso, moka pot tại nhà","Gu đậm vừa, ít gắt","Muốn chọn tỉ lệ Robusta/Arabica"],
    khong:["Thích chua sáng thuần Arabica rang nhạt","Tìm single-origin lô rõ vùng"],
    faq:[
      {q:"Tỉ lệ 5-5, 7-3, 9-1 khác gì nhau?",a:"Số đầu là % Robusta. 9-1 nhiều Robusta nhất → đậm và nhiều caffeine nhất; 5-5 cân bằng, dịu hơn. Giá dao động 80.000₫–195.000₫ theo cỡ gói (250g/500g)."},
      {q:"Gói này hợp pha gì?",a:"Làm riêng cho pha máy (espresso, moka pot), pha phin vẫn tốt. Rang mộc, đậm đà vừa."},
      {q:"Gói này bao nhiêu điểm?",a:"Gu chưa nếm mù nên chưa gắn điểm. Mô tả vị theo nhà rang công bố."}
    ],
    link:"https://s.shopee.vn/1BLArefshh", anh:"assets/img/products/dehavi-blend-pha-may.webp" },
  /* ===== 2 nhà mới (Thay đổi ③) — số liệu tra web thật 07/2026, giá THAM KHẢO, tested:false. ===== */
  { id:"mb-redbourbon", guPick:"collector", confidence:"editor_tasted", verificationDate:"2026-07-31", selectionCriteria:{signature:true,community:true,khacBiet:true,hocThuat:true,benVung:false}, brand:"The Married Beans", ten:"Red Bourbon rang sáng Cầu Đất 250g", nhom:"hat", gia:275000, gram:250,
    slug:"married-beans-red-bourbon-cau-dat", pha:["v60","coldbrew"],
    vungSlug:"cau-dat", xaHuyen:"Cầu Đất, Lâm Đồng",
    giong:"Red Bourbon (Arabica)", doCao:"~1.400–1.650m (vùng Cầu Đất)", process:"Washed", roast:"Light", ngayRang:"",
    tested:false, daUong:true, chungNhan:"Specialty · Lâm Đồng", diem:null, chua:null, dam:null, hau:null,
    chot:"Red Bourbon washed rang sáng — chua sáng, cam chanh, caramel.",
    flavor:"Đã mua và uống thật — chua tươi sáng kiểu cam chanh (citrus), ngọt caramel/đường cháy, vị sạch cân bằng, hương dịu nhẹ; hợp pour over (V60, Kalita, Chemex) và cold brew. Lô Red Bourbon 100% Arabica, washed, rang sáng từ The Married Beans (Lâm Đồng). Điểm chấm mù (blind) sẽ cập nhật sau — chúng tôi không gắn số khi chưa nếm mù.",
    notes:[],
    tags:["Chua sáng","Cam chanh · caramel","Pour over/cold brew"],
    nen:["Thích chua sáng, trái cây, caramel","Pha V60 / pour over hoặc cold brew","Muốn gói rang sẵn, pha ngay"],
    khong:["Thích vị đậm, chocolate","Chủ yếu pha phin (rang sáng dễ chua gắt)"],
    faq:[
      {q:"Red Bourbon là gì?",a:"Là biến chủng Arabica cho quả chín màu đỏ, nổi tiếng vị ngọt cân bằng và chua trái cây thanh. Gói này 100% Red Bourbon, sơ chế washed, rang sáng."},
      {q:"Gói này hợp pha gì?",a:"Rang sáng, sơ chế washed nên hợp pour over (V60, Kalita, Chemex) và cold brew để tôn hương cam chanh, caramel. Pha phin dễ bị chua gắt."},
      {q:"Gói này bao nhiêu điểm?",a:"Gu chưa nếm mù nên chưa gắn điểm. Mô tả vị (cam chanh, caramel, chua sáng) là do nhà rang công bố; khi nào nếm mù xong Gu sẽ cập nhật."}
    ],
    link:"https://s.shopee.vn/6pzXG4v0W8", anh:"assets/img/products/married-beans-red-bourbon.webp" },
  { id:"lv-rich", guPick:"editor", confidence:"editor_tasted", verificationDate:"2026-07-31", selectionCriteria:{signature:true,community:true,khacBiet:false,hocThuat:false,benVung:true}, brand:"Là Việt Coffee", ten:"RICH — 100% Arabica 250g", nhom:"hat", gia:125000, gram:250,
    slug:"la-viet-rich-arabica-da-lat", pha:["espresso","phin"],
    vungSlug:"da-lat", xaHuyen:"Đà Lạt, Lâm Đồng",
    giong:"Arabica Catimor", doCao:"~1.400–1.600m (vùng Đà Lạt)", process:"Wet process (washed)", roast:"Medium", ngayRang:"",
    tested:false, daUong:true, chungNhan:"Asia Top 80 · Đà Lạt", diem:null, chua:null, dam:null, hau:null,
    chot:"RICH — Arabica đậm vị, chocolate đen, mạnh; giá mềm.",
    flavor:"Đã mua và uống thật — đậm, mạnh, chocolate đắng rõ; ngon với người thích gu đậm. Nhà rang mô tả: vị chocolate đen, đậm, mạnh — 100% Arabica Catimor sơ chế ướt, rang medium. Điểm chấm mù (blind) sẽ cập nhật sau — chúng tôi không gắn số khi chưa chấm mù.",
    notes:[],
    tags:["Đậm mạnh","Chocolate đắng","Pha phin/máy"],
    nen:["Gu đậm, mạnh, chocolate đắng","Pha phin, moka pot, espresso, French press","Muốn gói ngon giá mềm (50k/100g)"],
    khong:["Thích chua sáng, trái cây","Muốn gói rang sáng pha pour over"],
    faq:[
      {q:"Gói này hợp pha gì?",a:"Rang medium, vị đậm mạnh nên hợp phin, moka pot, máy espresso và French press. Không phải gói pour over rang sáng."},
      {q:"Gói này bao nhiêu điểm?",a:"Gu đã mua và uống thật, thấy ngon với gu đậm, nhưng chưa nếm mù nên chưa gắn điểm. Mô tả vị (chocolate đắng, đậm) theo nhà rang công bố."},
      {q:"Giá 125.000₫ có đáng không?",a:"Quy ra 50.000₫/100g — thuộc nhóm mềm nhất ở đây mà vẫn 100% Arabica specialty. Đáng cho gu đậm uống hằng ngày."}
    ],
    link:"https://s.shopee.vn/6VMgqhk3FM", anh:"assets/img/products/la-viet-rich.webp" }
];

const CAP_SS = [];

/* ---- Từ điển nhanh — định nghĩa ngắn, đúng, không màu mè ---- */
const TU_DIEN = [
  { t:"Specialty", d:"Cà phê đạt từ 80/100 điểm theo thang SCA, truy xuất được nguồn gốc, sơ chế và rang có kiểm soát." },
  { t:"Natural (sơ chế khô)", d:"Phơi nguyên quả rồi mới tách vỏ — vị ngọt đậm, thiên trái cây chín." },
  { t:"Washed (sơ chế ướt)", d:"Tách vỏ, rửa sạch nhớt trước khi phơi — vị sạch, sáng, dễ cảm nhận hương gốc." },
  { t:"Rang sáng (Light)", d:"Giữ độ chua và hương hoa quả của hạt — hợp V60/pour over, pha phin dễ chua gắt." },
  { t:"Rang đậm (Dark)", d:"Body dày, vị chocolate, đắng rõ — hợp phin, espresso, ít chua." },
  { t:"V60 / Pour over", d:"Pha giấy lọc rót tay — tôn hương thơm và vị chua sáng, cần cỡ xay đều." },
  { t:"Cold brew", d:"Ủ cà phê với nước lạnh 12–18 giờ — ít chua, ngọt dịu, uống mát." },
  { t:"Giá /100g", d:"Quy đổi giá về mỗi 100g để so công bằng giữa các gói 250g, 500g khác nhau." },
  { t: "Arabica", d: "Loài Coffea arabica: thơm, chua thanh, ít caffeine hơn Robusta; hợp vùng cao mát như Cầu Đất, Đà Lạt, Lạc Dương." },
  { t: "Robusta", d: "Loài Coffea canephora: đậm, đắng rõ, nhiều caffeine, chịu nóng tốt — nền của ly phin đen đá, sữa đá Việt Nam." },
  { t: "Fine Robusta", d: "Robusta làm theo hướng chất lượng cao: hái chín, sơ chế kỹ, chấm điểm như hàng đặc sản. Là phân khúc chất lượng, không phải tên giống." },
  { t: "SCA", d: "Specialty Coffee Association — hiệp hội đặt ra thang chấm 100 điểm và các chuẩn chung của cà phê đặc sản." },
  { t: "Cupping (thử nếm)", d: "Cách thử chuẩn: ngâm bột cà phê trong nước nóng, húp và chấm theo bảng — Gu dùng cách này khi nếm mù." },
  { t: "Nếm mù", d: "Thử mà che nhãn, che giá, đánh số 1-2-3 rồi mới chấm — để cảm tình với thương hiệu không làm lệch điểm." },
  { t: "Honey (sơ chế mật)", d: "Tách vỏ nhưng giữ một phần lớp nhớt ngọt khi phơi — ngọt hơn washed, sạch hơn natural." },
  { t: "Anaerobic (lên men yếm khí)", d: "Ủ quả hoặc hạt trong bồn kín, không oxy, trước khi phơi — vị lên men rõ, hương lạ; người mới dễ thấy khó uống." },
  { t: "Lên men muối", d: "Ngâm quả trong dung dịch muối trước khi phơi — cách Bùi dùng cho Fine Robusta Nam Ban." },
  { t: "Degas (nhả khí)", d: "Hạt sau rang nhả CO₂ nhiều ngày; pha ngay thì nước khó thấm đều, vị chưa ổn định. Nên chờ vài ngày sau ngày rang." },
  { t: "Ngày rang", d: "Mốc để tính độ tươi: ngon nhất khoảng 7–45 ngày sau rang. Quan trọng hơn hạn dùng." },
  { t: "Body (độ dày)", d: "Cảm giác dày hay nhẹ của nước cà phê trong miệng — như sữa nguyên kem so với sữa tách béo." },
  { t: "Acidity (độ chua)", d: "Vị chua sáng, tươi như cam, táo — dấu hiệu hạt vùng cao tốt; khác hẳn chua gắt do hỏng hoặc pha sai." },
  { t: "Hậu vị", d: "Vị còn đọng lại sau khi nuốt; hậu ngọt và sạch là điểm cộng lớn khi chấm." },
  { t: "Rang vừa (Medium)", d: "Cân bằng giữa chua và đắng, linh hoạt cho cả phin lẫn pour over — gói đầu tiên nên chọn mức này." },
  { t: "Phin", d: "Dụng cụ pha nhỏ giọt của Việt Nam; ngâm lâu nên hợp rang vừa–đậm, xay mịn vừa, tỉ lệ khoảng 1:4." },
  { t: "Espresso", d: "Pha máy áp suất cao trong vài chục giây; cần xay mịn, hợp rang vừa–đậm." },
  { t: "Tỉ lệ pha (1:15)", d: "1g cà phê cho 15ml nước. Số càng nhỏ càng đậm: phin khoảng 1:4, pour over 1:15–1:17." },
  { t: "Cỡ xay", d: "Độ mịn của bột: pha càng nhanh xay càng mịn (espresso), pha càng lâu xay càng thô (cold brew)." },
  { t: "Blend (phối trộn)", d: "Trộn nhiều loại hạt để cân vị hoặc hạ giá — ngược với single origin." },
  { t: "Single origin", d: "Cà phê từ một vùng, một nông trại hoặc một lô — truy xuất rõ, vị đặc trưng theo nơi trồng." },
  { t: "Micro-lot", d: "Lô nhỏ tách riêng vì chất lượng nổi bật; số lượng ít, giá cao hơn." },
  { t: "Terroir", d: "Tổ hợp đất, khí hậu, độ cao và cách canh tác tạo nên vị riêng của một vùng — lý do Cầu Đất khác Nam Ban." },
  { t: "Giống (variety)", d: "Dòng cây trong cùng một loài — Typica, Bourbon, Catimor, Gesha… — khác nhau về cây, năng suất, bệnh và tiềm năng vị." },
  { t: "Catimor", d: "Nhóm giống Arabica lai từ Caturra và Timor Hybrid, chống gỉ sắt tốt — rất phổ biến trong Arabica Lâm Đồng." },
  { t: "Typica / Bourbon", d: "Hai nhánh Arabica nền tảng; nhiều giống hiện đại đi ra từ đây. Có trong lịch sử Arabica Cầu Đất." },
  { t: "Gesha", d: "Giống Arabica gốc Ethiopia, nổi tiếng nhờ Panama; hương hoa, giá đấu giá rất cao. Tên giống không bảo đảm mọi lô đều ngon." },
  { t: "Gỉ sắt (bệnh)", d: "Bệnh nấm trên lá cà phê, nặng với Arabica — lý do nhiều giống kháng bệnh như Catimor ra đời." },
  { t: "Chỉ dẫn địa lý", d: "Bảo hộ tên vùng cho sản phẩm có chất lượng gắn với vùng đó; cà phê “Lâm Đồng” được cấp chỉ dẫn địa lý tháng 10/2025." },
  { t: "EUDR", d: "Luật chống phá rừng của EU: cà phê vào châu Âu phải truy xuất được tới vườn; áp dụng từ 30/12/2026 với doanh nghiệp lớn và vừa." }
];

/* ---- FAQ — hiện trên trang, đồng bộ với schema SEO trong index.html ---- */
const FAQ = [
  { q:"Cà phê specialty là gì?",
    a:"Là cà phê đạt từ 80/100 điểm theo thang SCA — truy xuất được vùng trồng, giống, cách sơ chế. Trên trang này, mỗi sản phẩm đều ghi rõ ba thông tin đó. Lưu ý: specialty không đồng nghĩa với hợp khẩu vị mọi người — nó nói về chất lượng và tính minh bạch, không phải bạn có thích hay không." },
  { q:"Mua qua link trên trang có đắt hơn không?",
    a:"Không. Bạn mua đúng giá niêm yết tại nơi bán (Shopee hoặc trang chính hãng của nhà rang); chúng tôi nhận hoa hồng tiếp thị — bạn không trả thêm đồng nào." },
  { q:"Vì sao có sản phẩm không có điểm số?",
    a:"Chúng tôi chỉ công bố điểm sau khi hoàn thành bài nếm mù. Một số gói đã uống nhưng chưa qua quy trình này được gắn nhãn “Đã uống” thay vì điểm số. Chúng tôi không chấm điểm dựa trên cảm nhận nhớ lại." },
  { q:"Vì sao so giá theo 100g thay vì theo gói?",
    a:"Các gói có khối lượng khác nhau (250g, 500g…). Quy về giá/100g mới thấy gói 160.000₫/500g thực ra rẻ hơn nhiều gói 270.000₫/250g." },
  { q: "Gu có bán cà phê không?",
    a: "Không. Gu không bán cà phê của mình và không nhận ký gửi. Trang chỉ review; muốn mua, bạn bấm link sang gian hàng của chính nhà rang." },
  { q: "Gu có nhận bài tài trợ hay mẫu thử miễn phí không?",
    a: "Không. Gu tự bỏ tiền mua như một khách hàng bình thường. Nhận đồ miễn phí thì khó chấm thẳng tay." },
  { q: "Điểm số chấm theo tiêu chí nào?",
    a: "Ba tiêu chí cảm quan: độ chua, độ đậm và hậu vị — chấm sau khi nếm mù, trong cùng một điều kiện pha cho mọi gói. Hồ sơ hương vị chi tiết ghi thêm trên trang từng gói." },
  { q: "Vì sao mới có ít gói được chấm mù?",
    a: "Nếm mù làm theo đợt: mỗi đợt vài gói pha cùng lúc, cùng điều kiện. Gói đã uống nhưng chưa vào đợt nếm mù thì ghi “Đã uống”, chưa gắn số. Số gói có điểm tăng dần theo từng đợt; Gu không chấm bù bằng trí nhớ." },
  { q: "Giá trên trang cập nhật thế nào?",
    a: "Giá lấy từ gian hàng chính thức của nhà rang và được rà lại định kỳ; lần nào không lấy được thì giữ giá cũ chứ không ước lượng. Giá lúc bạn mua có thể khác — hãy xem giá cuối cùng tại nơi bán." },
  { q: "Tin cập nhật lấy từ đâu?",
    a: "Mỗi tuần Gu chọn vài tin cà phê đặc sản Việt Nam và thế giới, mở nguồn gốc kiểm ngày và số liệu rồi viết lại ngắn gọn; mỗi tin đều có link nguồn. Tuần nào không có tin đạt chuẩn thì không đăng." },
  { q: "Nếu một gói dở thì Gu làm gì?",
    a: "Nói thẳng điểm yếu trên trang gói đó, hoặc loại khỏi web. Hoa hồng không ảnh hưởng điểm — điểm được chấm mù trước khi có bất kỳ thỏa thuận nào." }
];

/* ---- Kiến thức — bài viết ngắn, hiểu trước khi mua ---- */
const BAIVIET = [
  {
    id: "ca-phe-tu-goc-den-ly",
    anh: "assets/img/coffee-cherry-sorting.jpg",
    tag: "Kiến thức",
    docPhut: 9, mucDo: "Toàn cảnh",
    tieuDe: "Cà phê thực sự là gì? Từ cái cây ngoài vườn đến hạt cà phê Việt đi khắp thế giới",
    dek: "Vì sao cùng gọi là cà phê mà giá chênh nhau 5–10 lần? Chất lượng một hạt cà phê được tạo ra từ đâu, và vì sao Việt Nam xuất khẩu thứ 2 thế giới? Một bài đủ để hiểu tường tận.",
    than:
      "<p>Mỗi sáng hàng triệu người Việt uống cà phê. Việt Nam cũng là một trong những nước sản xuất và xuất khẩu cà phê lớn nhất thế giới. Nhưng nếu đưa một người đang uống cà phê một quả cà phê vừa hái và hỏi “từ quả này làm sao thành ly anh đang uống?” — không phải ai cũng trả lời được.</p>" +
      "<p>Càng ít người biết vì sao có ly cà phê vài chục nghìn, có loại vài trăm nghìn; vì sao cùng một giống trồng hai nơi lại khác vị; hay vì sao người ta ghi trên gói cà phê những thứ như độ cao, giống, vùng trồng, cách sơ chế. Muốn hiểu, nên quay về nơi đơn giản nhất: cái cây.</p>" +

      "<h3>Vì sao gọi là “cà phê”? Có phải vì có caffeine?</h3>" +
      "<p>Không — logic gần như ngược lại. Tên “coffee” có trước thuật ngữ hóa học “caffeine”. Từ này có lịch sử ngôn ngữ đi qua nhiều chặng, thường được truy về tiếng Ả Rập <i>qahwa</i>, qua tiếng Thổ <i>kahve</i>, tiếng Hà Lan <i>koffie</i>; tiếng Việt “cà phê” vay qua tiếng Pháp <i>café</i> thời người Pháp mang cây vào. Còn caffeine là tên một hợp chất tự nhiên trong hạt — tên caffeine bắt nguồn từ cách gọi cà phê trong các ngôn ngữ châu Âu, xuất hiện sau khi hợp chất này được phân lập và nghiên cứu từ cà phê.</p>" +
      "<div class='callout'><b>⚠️ Hiểu lầm phổ biến:</b> Không phải cây được gọi là cà phê vì nó chứa caffeine. Caffeine cũng không riêng gì cà phê — trà, cacao, guarana đều có. Và hạt cà phê không chỉ có caffeine: nó chứa cả carbohydrate, lipid, protein, acid hữu cơ và hàng trăm hợp chất khác tạo nên mùi vị.</div>" +

      "<h3>Hạt cà phê thực chất là gì?</h3>" +
      "<p>Cà phê là cây thuộc chi <i>Coffea</i>. Cây ra hoa, hoa thành quả — quả chín đỏ hoặc vàng, trông như quả anh đào nhỏ. Bên trong mỗi quả thường có hai hạt nằm úp vào nhau. Thứ ta gọi là “hạt cà phê” chính là hạt bên trong quả đó. Nói gọn cả hành trình: <b>Đất → cây → hoa → quả → thu hoạch → sơ chế → nhân xanh → rang → xay → pha → ly cà phê.</b></p>" +
      "<p>Ly cà phê chỉ là đoạn cuối. Muốn hiểu chất lượng, phải đi ngược chuỗi này về mảnh đất.</p>" +

      "<h3>Arabica và Robusta — và một hiểu lầm cần bỏ</h3>" +
      "<p>Arabica gốc Ethiopia, nhiều giống, tiềm năng hương thơm và độ phức tạp cao, nhưng đòi hỏi điều kiện khắt khe. Robusta thích nghi rộng hơn, năng suất cao, nhiều caffeine — Việt Nam đặc biệt mạnh loại này.</p>" +
      "<div class='callout'><b>⚠️ Hiểu lầm phổ biến:</b> Arabica không mặc định là ngon, Robusta không mặc định là hàng thấp cấp. Giống chỉ là một biến số. Một cây tiềm năng tốt nhưng trồng sai chỗ, hái quả xanh, sơ chế lỗi, rang cháy vẫn cho ly dở. Ngược lại, Robusta được chọn giống và làm kỹ có thể cho chất lượng rất cao — đó chính là Fine Robusta.</div>" +

      "<h3>Vì sao vùng trồng quyết định vị?</h3>" +
      "<p>Cùng một giống, trồng hai nơi cho kết quả khác nhau — vì cây không sống trong phòng thí nghiệm, mà trong cả một hệ sinh thái: độ cao + nhiệt độ + mưa + ánh sáng + đất + nước + giống + cách người trồng chăm sóc. Rượu vang gọi đó là <i>terroir</i>; cà phê có logic tương tự.</p>" +
      "<p>Độ cao đáng chú ý: nơi phù hợp, quả chín chậm hơn giúp hạt tích lũy hương và vị chua thanh khác đi. Nhưng không thể nói đơn giản “càng cao càng ngon” — mỗi giống có vùng thích nghi riêng. Đó là lý do cà phê Cầu Đất khác cà phê Nam Ban dù cách nhau không xa.</p>" +

      "<h3>Đất ảnh hưởng thế nào? (không như bạn nghĩ)</h3>" +
      "<p>Đất tác động qua nhiều yếu tố: khả năng giữ và thoát nước, độ sâu tầng đất, cấu trúc, độ pH, chất hữu cơ, dinh dưỡng, hệ vi sinh, khả năng bén rễ. Tây Nguyên nổi tiếng đất đỏ bazan, rất thuận cho cây lâu năm.</p>" +
      "<div class='callout'><b>⚠️ Hiểu lầm phổ biến:</b> “Đất đỏ bazan nên cà phê ngon” là nói quá đơn giản. Đất không bơm thẳng “vị chocolate” hay “vị trái cây” vào hạt. Đất tạo môi trường cho rễ hoạt động; cây dùng nước, khoáng, ánh sáng để tạo quả. Phải hỏi đủ: đất gì + độ cao nào + khí hậu ra sao + giống gì + trồng thế nào.</div>" +

      "<h3>Người trồng quyết định chất lượng đến đâu?</h3>" +
      "<p>Rất nhiều. Hai vườn cạnh nhau — cùng đất, cùng độ cao, cùng giống — nhưng một bên quản lý dinh dưỡng tốt, tỉa cành, kiểm soát sâu bệnh, hái đúng quả chín; bên kia hái lẫn quả xanh, quả khô. Hai lô cà phê sẽ không giống nhau. Quả cà phê như trái cây: độ chín quyết định thành phần bên trong. Và hái xong vẫn chưa xong — sơ chế sai thì lô rất tốt ngoài vườn vẫn hỏng.</p>" +
      "<p>Thiên nhiên tạo tiềm năng. Người trồng và người làm cà phê quyết định giữ lại được bao nhiêu.</p>" +

      "<h3>Sơ chế: nơi quả biến thành nguyên liệu cho nhà rang</h3>" +
      "<p>Sau khi hái, phải tách hạt và làm khô. Ba cách chính: <b>Natural</b> (phơi cả quả còn thịt — thường có xu hướng vị trái cây đậm hơn), <b>Washed</b> (rửa sạch thịt trước khi phơi — thường cho vị trong trẻo hơn), <b>Honey</b> (giữ lại một phần lớp nhầy). Xu hướng chứ không phải quy luật — sơ chế không đảm bảo một profile cố định, còn tùy giống, vùng và tay nghề. Đây là lý do cùng nông trại, cùng giống, cùng vụ mà hai lô sơ chế khác nhau cho hai trải nghiệm hoàn toàn khác.</p>" +

      "<h3>Đo chất lượng cà phê bằng cách nào?</h3>" +
      "<p>Không có máy bỏ hạt vào rồi hiện “ngon”. Đo hai tầng. <b>Tầng vật lý:</b> độ ẩm, kích thước, khối lượng riêng, độ đồng đều, tỷ lệ hạt lỗi/đen/vỡ, tạp chất. Nhưng hạt đẹp chưa chắc uống ngon — nên còn <b>tầng hai: nếm.</b> Người ta rang mẫu rồi thử nếm trong điều kiện chuẩn (gọi là <i>cupping</i>), đánh giá hương, vị, độ chua, độ ngọt, cảm giác trong miệng, hậu vị.</p>" +

      "<h3>Ai đặt ra chữ “Specialty Coffee” — và con số 80 từ đâu ra?</h3>" +
      "<p>Muốn hiểu đúng Specialty Coffee, phải tách hai chuyện thường bị nhập làm một: người đặt ra thuật ngữ không phải người đặt ra mốc 80 điểm.</p>" +
      "<p>Năm 1974 tại Mỹ, <b>Erna Knutsen</b> — một người kinh doanh cà phê nhân xanh ở San Francisco — dùng thuật ngữ “Specialty Coffee” để nói về những loại cà phê có hương vị đặc biệt, được tạo ra trong những điều kiện phù hợp, đặc biệt là vi khí hậu. Điều bà nhìn thấy đơn giản mà quan trọng: không phải mọi hạt cà phê đều giống nhau, và không nên bán tất cả như một loại hàng hóa vô danh. Bà không phải cơ quan quản lý, cũng không đặt ra mốc 80/100 — ảnh hưởng của bà là ở chỗ nhận ra, gọi tên và góp phần hình thành một phân khúc mới.</p>" +
      "<p>Sau đó ngành lớn dần. Năm 1982, Hiệp hội Cà phê Đặc sản Hoa Kỳ (SCAA) ra đời để có diễn đàn chung và xây tiêu chuẩn chất lượng. Các phương pháp đánh giá ngày càng được chuẩn hóa; trong hệ thống chấm điểm dùng rộng rãi, cà phê được đánh giá trên thang 100, và 80/100 trở thành ngưỡng phân loại quen thuộc của specialty grade.</p>" +
      "<div class='callout'><b>⚠️ Hiểu cho đúng con số 80:</b> Đó là 80 điểm trên thang 100, không phải “80 tiêu chí”. Nó không phải con số Erna Knutsen nghĩ ra, và cũng không phải một “định luật tự nhiên” khiến hạt 79,9 là cà phê thường còn hạt 80,0 bỗng thành đặc sản. Nó là một ngưỡng phân loại do ngành xây dựng để có ngôn ngữ chung khi đánh giá và giao dịch.</div>" +
      "<p>Ngày nay Hiệp hội Cà phê Đặc sản (SCA) — hình thành năm 2017 từ việc hợp nhất SCAA của Mỹ và SCAE của châu Âu — tiếp tục phát triển cách đánh giá này, và không còn xem một điểm tổng duy nhất là toàn bộ câu chuyện. Có thể hiểu lịch sử chữ Specialty bằng ba bước: <b>1974</b> — nhận ra sự khác biệt (Erna Knutsen); <b>sau đó</b> — tìm cách đo và chuẩn hóa sự khác biệt (ngành specialty); <b>ngày nay</b> — hiểu giá trị của sự khác biệt rộng hơn một con số (SCA hiện đại). Không phải một con số làm hạt cà phê trở nên đặc biệt — con số chỉ là một trong những cách con người cố đo và nói về sự khác biệt của nó.</p>" +

      "<h3>Specialty Coffee thực sự là gì?</h3>" +
      "<p>Đây là một chữ rất hay bị hiểu sai. Specialty Coffee không đơn giản nghĩa là “cà phê ngon”, “cà phê đắt”, “Arabica”, hay “cứ đạt 80 điểm là xong”.</p>" +
      "<p>Trong cách phân loại truyền thống, cà phê đạt từ 80/100 trở lên khi được chấm theo hệ thống chuyên môn thì được xem là specialty grade. Nhưng nếu chỉ nói “Specialty là cà phê trên 80 điểm” thì ngày nay chưa đủ. SCA hiện định nghĩa: Specialty Coffee là cà phê hoặc trải nghiệm cà phê được công nhận bởi những thuộc tính khác biệt, và chính những thuộc tính đó tạo ra giá trị gia tăng đáng kể trên thị trường.</p>" +
      "<p>“Thuộc tính khác biệt” có thể nằm ngay trong hạt và trong ly — hương, vị, cảm giác trong miệng, đặc điểm vật lý của hạt. Nhưng cũng có thể gắn với thông tin phía sau nó — nguồn gốc, giống, người sản xuất, cách canh tác, cách sơ chế. Đây là điểm quan trọng nhất: nó không chỉ hỏi “cà phê này ngon không?”, mà hỏi “cà phê này có gì khác biệt, và điều khác biệt ấy có tạo ra giá trị không?”</p>" +
      "<p>Một lô có hương vị đặc biệt, một giống hiếm, một vùng trồng thể hiện đặc tính riêng, một cách sơ chế tạo profile khác, một nông trại truy xuất rõ ràng — đều có thể là thuộc tính tạo nên giá trị. Vì vậy cũng cần phân biệt: có nguồn gốc rõ chưa chắc đã là specialty; Arabica chưa chắc là specialty; đắt tiền chưa chắc là specialty; một người thấy ngon cũng chưa đủ gọi là specialty. Và mốc 80/100, dù quan trọng trong lịch sử và vẫn dùng rộng rãi trong thương mại, không còn diễn tả toàn bộ cách ngành nhìn giá trị một hạt cà phê. Nói đơn giản nhất: cà phê hàng hóa được giao dịch vì nó là cà phê; Specialty Coffee được trả thêm giá trị vì người ta nhận ra điều đặc biệt của chính nó. Đó là lúc một hạt cà phê không còn vô danh — nó bắt đầu có một hộ chiếu.</p>" +

      "<h3>Vì sao Việt Nam xuất khẩu cà phê hàng đầu thế giới?</h3>" +
      "<p>Việt Nam xuất khẩu cà phê lớn thứ hai thế giới, chỉ sau Brazil, chiếm khoảng 17% sản lượng toàn cầu; riêng Robusta thì đứng số 1 thế giới. Năm 2024 xuất khẩu đạt kỷ lục khoảng 5,48 tỷ USD. Trung tâm là Tây Nguyên (Đắk Lắk, Lâm Đồng, Đắk Nông, Gia Lai, Kon Tum) — chiếm khoảng 90% sản lượng cả nước.</p>" +
      "<p>Nhưng lợi thế không chỉ ở thiên nhiên. Nó nằm ở cả một hệ thống: vùng trồng quy mô lớn + kinh nghiệm nông dân hàng chục năm + năng suất cao + thu mua + chế biến + logistics + ngành xuất khẩu. Một nước không thể xuất hàng triệu tấn chỉ nhờ trồng được cây — phải có cả cỗ máy chuỗi cung ứng phía sau.</p>" +

      "<h3>Nước ngoài nhập cà phê Việt về làm gì? Có phải chỉ để uống?</h3>" +
      "<p>Nhiều người hình dung: Việt Nam trồng → đóng bao → nước ngoài mua → pha uống. Thực tế chuỗi dài hơn nhiều. Phần lớn xuất đi dưới dạng nhân xanh (hạt sống chưa rang), rồi mới vào chuỗi công nghiệp toàn cầu:</p>" +
      "<ul>" +
      "<li><b>Rang &amp; bán dưới thương hiệu của họ:</b> một gói cà phê mang nhãn châu Âu, Mỹ, Nhật có thể chứa hạt Việt mà người uống cuối không hề biết.</li>" +
      "<li><b>Phối trộn (blend):</b> Robusta Việt được trộn vào để tăng body, caffeine, tạo lớp crema dày cho espresso.</li>" +
      "<li><b>Cà phê hòa tan:</b> Robusta rang, xay, chiết xuất rồi sấy thành cà phê hòa tan — một mảng cực lớn.</li>" +
      "<li><b>Chiết xuất &amp; hợp chất:</b> trong sản xuất cà phê decaf, caffeine được tách khỏi hạt rồi tinh sạch, có thể thành nguyên liệu cho ngành khác. Hạt xanh cũng chứa chlorogenic acid đang được nghiên cứu.</li>" +
      "<li><b>Đồ uống &amp; thực phẩm:</b> cà phê hoặc chiết xuất đi vào nước đóng chai, kem, bánh, kẹo, chocolate.</li>" +
      "</ul>" +
      "<div class='callout'><b>⚠️ Nói cho đúng:</b> Không phải cứ rời cảng Việt Nam là hạt được đem rang pha ngay. Một hạt Robusta Tây Nguyên có thể qua vài quốc gia, một nhà rang, một nhà máy thực phẩm trước khi tới người dùng. Các ứng dụng như chiết caffeine là điều CÓ THỂ của cà phê nói chung — không có nghĩa nước ngoài nhập lượng lớn cà phê Việt để chiết caffeine; đầu ra chính vẫn là rang, blend và cà phê hòa tan. Cũng cần phân biệt: caffeine có mặt trong vài loại thuốc giảm đau phối hợp không có nghĩa thuốc đó “làm từ cà phê” — đó là hai chất khác nhau.</div>" +

      "<h3>Nghịch lý — và chỗ đứng của cà phê đặc sản Việt</h3>" +
      "<p>Việt Nam rất mạnh ở sản xuất nguyên liệu, nhưng phần giá trị cao thường nằm ở khâu sau: rang → thương hiệu → phân phối → trải nghiệm. Một container cà phê nhân và hàng triệu ly làm ra từ nó là hai thế giới giá trị khác hẳn. Đó là lý do cà phê đặc sản quan trọng: thay vì chỉ bán thật nhiều, nó giúp thế giới biết từng hạt đến từ đâu — nâng cà phê Việt từ “nhiều” lên “tinh”.</p>" +
      "<p>Rượu vang không chỉ nói “rượu Pháp” mà nói Bordeaux, Burgundy. Cà phê cũng đang đi theo: quốc gia → vùng → nông trại → giống → lô → cách sơ chế. Càng truy về gần mảnh đất, hạt cà phê càng có danh tính rõ.</p>" +

      "<h3>Muốn hiểu cà phê, hãy đi ngược từ chiếc ly về mảnh đất</h3>" +
      "<p>Một ly cà phê mất vài phút để pha, nhưng phía sau là vài năm cây trưởng thành, nhiều tháng quả phát triển, hàng chục quyết định của người trồng, người sơ chế, người rang. Lần tới cầm một gói cà phê, thay vì chỉ hỏi “ngon không?”, thử hỏi thêm: Nó từ đâu? Giống gì? Ai trồng? Hái thế nào? Sơ chế ra sao? Đo chất lượng bằng cách nào? Khi bắt đầu hỏi những câu đó, ta không còn chỉ uống cà phê — ta bắt đầu hiểu một hạt cà phê.</p>" +
      "<p><b>Gu khuyên:</b> Đây là lý do trong mỗi bài đánh giá, Gu luôn ghi rõ giống, vùng, độ cao, cách sơ chế — để mỗi gói có “hộ chiếu” của nó. <a href='/ca-phe'>Xem những gói Gu đã uống và đánh giá</a>, hoặc nếu mới bắt đầu, đọc <a href='/bat-dau/ca-phe-chua'>vì sao cà phê ngon lại chua</a>.</p>",
    faq: [
      { q: "Vì sao gọi là “cà phê”? Có phải vì có caffeine?", a: "Không. Từ “coffee” có lịch sử ngôn ngữ đi qua nhiều chặng, thường truy về tiếng Ả Rập qahwa, qua tiếng Thổ kahve, tiếng Hà Lan koffie; tiếng Việt vay qua tiếng Pháp café. Tên caffeine bắt nguồn từ cách gọi cà phê trong các ngôn ngữ châu Âu và xuất hiện sau khi hợp chất này được phân lập, nghiên cứu từ cà phê. Nhiều cây khác như trà, cacao cũng có caffeine." },
      { q: "Specialty coffee nghĩa là cà phê đắt tiền?", a: "Không. Giá cao không tự biến cà phê thành specialty. Cốt lõi là những thuộc tính khác biệt tạo ra giá trị, và khả năng nhận biết, truy xuất chúng xuyên suốt chuỗi sản xuất. Mốc 80/100 điểm là cách hiểu phổ biến trong lịch sử, nhưng định nghĩa nay rộng hơn một con số." },
      { q: "Việt Nam chủ yếu trồng Arabica hay Robusta?", a: "Robusta, chiếm phần áp đảo. Việt Nam vẫn trồng Arabica ở vùng phù hợp như Lâm Đồng, Sơn La, Điện Biên, Quảng Trị." },
      { q: "Đất đỏ bazan có phải cứ trồng là ngon?", a: "Không. Đất bazan thuận lợi cho cây, nhưng chất lượng là kết quả của cả hệ thống: đất + độ cao + khí hậu + giống + cách trồng + độ chín khi hái + sơ chế. Vườn đất tốt mà làm ẩu vẫn cho hạt kém." },
      { q: "Hai vườn cạnh nhau có thể cho chất lượng khác nhau không?", a: "Có. Cách quản lý cây, nước, dinh dưỡng, sâu bệnh, độ chín khi hái có thể khiến hai lô khác hẳn dù điều kiện tự nhiên gần giống nhau." },
      { q: "Cà phê càng trồng cao càng ngon?", a: "Không phải lúc nào cũng vậy. Độ cao ảnh hưởng môi trường sinh trưởng, nhưng mỗi giống có vùng thích nghi riêng. Phải xét cùng nhiệt độ, đất, mưa, giống, cách canh tác." },
      { q: "Làm sao biết cà phê tốt hay xấu?", a: "Kết hợp kiểm tra vật lý (độ ẩm, kích thước, hạt lỗi…) với thử nếm cảm quan. Không thể chỉ nhìn hạt hay chỉ nhìn giá." },
      { q: "Vì sao Việt Nam xuất khẩu cà phê nhiều như vậy?", a: "Vì có vùng Robusta quy mô rất lớn ở Tây Nguyên, khí hậu phù hợp, năng suất cao, nông dân kinh nghiệm lâu năm, và cả hệ thống thu mua–chế biến–xuất khẩu quy mô công nghiệp. Riêng Robusta, Việt Nam đứng số 1 thế giới." },
      { q: "Nước ngoài nhập cà phê Việt về chỉ để uống?", a: "Không hẳn. Phần lớn là nhân xanh, đi vào chuỗi công nghiệp: rang bán dưới thương hiệu khác, trộn blend, làm cà phê hòa tan, chế biến thành đồ uống và thực phẩm. Nhưng đầu ra cốt lõi vẫn là thực phẩm và đồ uống." },
      { q: "Một hạt cà phê ngon được tạo ra ở nhà rang hay ngoài vườn?", a: "Cả chuỗi đều quan trọng, nhưng tiềm năng của hạt được tạo ra ngoài vườn — từ giống, vùng trồng, quá trình phát triển quả. Rang giỏi không cứu được hạt nguyên liệu tệ; pha giỏi không lấy lại được thứ đã mất ngoài vườn." }
    ],
    links: [
      { label: "Xem các gói Gu đã đánh giá", href: "/ca-phe" },
      { label: "Vì sao cà phê ngon lại chua", href: "/bat-dau/ca-phe-chua" }
    ]
  },
  {
    id: "do-cao-khong-con-la-tat-ca",
    anh: "assets/img/p1-farm.jpg",
    tag: "Kiến thức",
    docPhut: 13, mucDo: "Chuyên sâu",
    tieuDe: "Khi “độ cao lý tưởng” không còn là câu trả lời duy nhất cho tương lai cây cà phê",
    dek: "Trong nhiều thập kỷ, “cà phê ngon = trồng đủ cao” gần như là một chân lý. Nhưng biến đổi khí hậu đang làm lung lay chính công thức đó. Bài này đi qua bằng chứng khoa học mới nhất — từ nghiên cứu tái phân loại Liberica trên Nature Plants (2025) đến một vùng Arabica đặc sản ở độ cao thấp tại Vân Nam — để trả lời: nếu không phải độ cao, thì điều gì quyết định tương lai của hạt cà phê?",
    than:
      "<p>Nếu bạn từng nghe dân cà phê nói chuyện, gần như chắc chắn bạn đã nghe câu này: <b>“cà phê ngon phải trồng ở độ cao.”</b> Nó gần như là một luật bất thành văn — Arabica đặc sản thường gắn với những con số 1.500m, 1.800m, thậm chí 2.000m so với mực nước biển.</p>" +
      "<p>Câu đó không sai. Nhưng nó cũng không phải toàn bộ sự thật. Và trong một thế giới đang nóng lên, bám vào <b>một</b> câu trả lời duy nhất có thể trở thành rủi ro. Bài này Gu muốn nói thẳng: <b>độ cao vẫn quan trọng, nhưng nó đang mất dần vị trí “tấm vé duy nhất” để tạo ra một hạt cà phê tốt và bền vững trước khí hậu.</b></p>" +

      "<h3>Vì sao “trồng đủ cao” từng là một chân lý</h3>" +
      "<p>Logic phía sau rất hợp lý. Càng lên cao, <b>nhiệt độ càng thấp</b>. Trời mát khiến quả cà phê <b>chín chậm hơn</b>. Chín chậm cho cây nhiều thời gian tích lũy đường và các tiền chất hương — kết quả thường là ly cà phê có <b>độ chua sáng, hương phức tạp, thân cân bằng và hậu vị sạch</b>. Đó là lý do các vùng Arabica danh tiếng thế giới phần lớn nằm ở cao nguyên.</p>" +
      "<p>Ở Việt Nam, câu chuyện tương tự: <a href='/vung-trong/cau-dat'>Cầu Đất</a> (1.400–1.650m) được xem là cái nôi Arabica đặc sản, trong khi những vùng thấp và ấm hơn thường nghiêng về Robusta đậm, ít chua. Độ cao, nói ngắn gọn, là một cách <b>“mượn khí hậu mát” mà không cần đổi vĩ độ</b>.</p>" +

      "<h3>Điều đang làm lung lay chân lý đó: khí hậu</h3>" +
      "<p>Vấn đề là “độ cao lý tưởng” được định nghĩa dựa trên khí hậu của quá khứ. Khi khí hậu thay đổi, chính định nghĩa đó cũng trôi theo. Nhiệt độ tăng, mưa thất thường, hạn hán và sâu bệnh nhiều hơn đang <b>đẩy “vành đai độ cao phù hợp” lên cao dần</b> — nhưng núi thì có giới hạn, và không phải nơi nào cũng còn đất để leo lên.</p>" +
      "<p>Hai loài thương mại chính chịu áp lực theo hai kiểu khác nhau:</p>" +
      "<ul>" +
      "<li><b>Arabica</b> nhạy với nhiệt. Vùng khí hậu đủ mát cho nó có xu hướng thu hẹp và dịch lên cao.</li>" +
      "<li><b>Robusta</b> chịu nóng tốt hơn, nhưng vẫn chịu áp lực từ <b>hạn và thiếu nước</b> — chịu nóng không đồng nghĩa với chịu khô.</li>" +
      "</ul>" +

      "<h3>Đến năm 2050, bản đồ trồng cà phê có thể đổi thế nào?</h3>" +
      "<p>Đây là phần Gu muốn nói thật cẩn thận, vì trên mạng có rất nhiều con số bị chép sai. Gu chỉ dùng những nghiên cứu gốc kiểm chứng được:</p>" +
      "<ul>" +
      "<li>Nghiên cứu kinh điển <b>Bunn và cộng sự (2015), “A bitter cup”, đăng trên <i>Climatic Change</i></b>, ước tính đến năm 2050, <b>khoảng một nửa</b> diện tích hiện phù hợp với Arabica có thể mất tính thích hợp; với Robusta, mức giảm dao động rất rộng — từ khoảng <b>36%</b> ở kịch bản nhẹ đến <b>~83%</b> ở kịch bản phát thải cao.</li>" +
      "<li>Nghiên cứu <b>Grüter và cộng sự (2022) trên <i>PLOS ONE</i></b> so sánh cà phê, điều và bơ, và kết luận <b>cà phê là cây nhạy cảm với khí hậu nhất</b> trong ba loài; những vùng phù hợp nhất có thể giảm <b>hơn 50%</b> vào 2050, và mức suy giảm xuất hiện ở <b>tất cả</b> các nước sản xuất lớn — trong đó có Việt Nam.</li>" +
      "</ul>" +
      "<div class='callout'><b>Một lưu ý trung thực:</b> bạn có thể đã thấy con số kiểu “75% diện tích Arabica và 63% Robusta sẽ mất thích hợp”. Gu <b>không</b> tìm được nghiên cứu gốc cho đúng cặp số đó, nên không dùng. Con số đáng tin và trích dẫn được là “khoảng một nửa diện tích phù hợp có thể mất đi vào 2050, và lên tới ~80% ở những vùng nóng–khô nhất”.</div>" +
      "<p>Dù dùng con số nào, hướng đi vẫn giống nhau: <b>không thể chỉ trông chờ vào việc leo lên cao hơn.</b> Đất cao có hạn, và “cao hơn” cũng đồng nghĩa với rừng, dốc, chi phí và ranh giới sinh thái. Vậy nếu độ cao không còn là câu trả lời duy nhất, chúng ta nhìn vào đâu?</p>" +

      "<h3>Vân Nam: bằng chứng Arabica đặc sản có thể ra đời ở độ cao thấp</h3>" +
      "<p>Một ví dụ đáng suy nghĩ đến từ <b>Lujiangba</b> (thung lũng Lộ Giang, thuộc Bảo Sơn, Vân Nam, Trung Quốc) — một <b>thung lũng khô–nóng</b> nổi tiếng là “nghịch cảnh” với Arabica: thấp, nóng và ít mưa hơn nhiều vùng cao truyền thống. Cà phê được đưa vào đây từ năm 1952 bởi Viện Khoa học Nông nghiệp Vân Nam.</p>" +
      "<p>Điều đáng chú ý: qua chọn giống và kỹ thuật canh tác, vùng này vẫn tạo ra Arabica chất lượng. Một giống địa phương — <b>Yunka số 2 (云咖2号, Yunnan Coffee No. 2)</b>, do Viện Cây trồng Kinh tế Nhiệt đới &amp; Á nhiệt đới thuộc Viện KHNN Vân Nam lai tạo — được nhắc tới trong các báo cáo với điểm cupping ở mức <b>đặc sản (mid-80)</b>. Song song, nhiều <b>nghiên cứu bình duyệt thực hiện ngay tại Lujiangba</b> cho thấy <b>che bóng hợp lý kết hợp tưới đúng lúc</b> giúp cải thiện quang hợp, năng suất, hiệu quả dùng nước và một số chỉ tiêu chất lượng.</p>" +
      "<div class='callout'><b>Ranh giới của ví dụ này:</b> các con số cụ thể hay được nhắc (độ cao ~750–800m, mưa ~755mm/năm, điểm cup 86,75) lan truyền trên truyền thông nhưng Gu <b>chưa truy được về một nguồn gốc duy nhất</b> — tài liệu chung về Arabica Bảo Sơn thường ghi 800–1.200m. Điều <b>chắc chắn</b> và quan trọng hơn là: Lujiangba là một vùng thấp, khô–nóng, và ở đó <b>giống phù hợp + che bóng + quản lý nước</b> đã cho ra Arabica tốt. Bài học không nằm ở một con số, mà ở nguyên lý.</div>" +
      "<p>Nói cách khác: <b>độ cao không phải “vé” duy nhất để có cà phê chất lượng cao.</b> Khi thiếu cái mát của độ cao, người ta có thể bù bằng những đòn bẩy khác. Đó chính là ba hướng dưới đây.</p>" +

      "<h3>Nếu không phải độ cao — thì là gì?</h3>" +
      "<p>Câu trả lời của khoa học và thực hành hiện nay xoay quanh <b>ba đòn bẩy</b>, và chúng bổ sung cho nhau chứ không thay thế nhau: <b>(1) giống</b>, <b>(2) dữ liệu khí hậu</b>, và <b>(3) kỹ thuật canh tác</b>. Tương lai của một vùng cà phê không nằm ở một con số độ cao, mà ở việc phối hợp cả ba.</p>" +

      "<h3>(1) Giống: đọc lại “kho gene” của họ Coffea</h3>" +
      "<p>Nếu Arabica quá nhạy nhiệt và Robusta vẫn ngại khô hạn, thì đâu là nguồn gene để thích ứng? Một phần câu trả lời đến từ những họ hàng ít được chú ý của cây cà phê — và năm 2025–2026, khoa học vừa <b>vẽ lại bản đồ</b> nhóm này.</p>" +
      "<figure class='kt-diag kt-libe' aria-label='Phức hợp Liberica được tách thành ba loài và một dòng lai'>" +
        "<div class='kt-libe-old'>Phức hợp <b>Liberica</b> <span>(tên gọi cũ, gộp chung)</span></div>" +
        "<div class='kt-libe-split'>Tách thành 3 loài riêng biệt — Nature Plants, 2025</div>" +
        "<div class='kt-libe-row'>" +
          "<div class='kt-libe-sp'><b>Coffea liberica</b><span class='kt-libe-common'>Liberica</span><em>Sinh trưởng tốt ở vùng trũng, độ cao thấp</em></div>" +
          "<div class='kt-libe-sp'><b>Coffea dewevrei</b><span class='kt-libe-common'>Excelsa</span><em>Chịu nóng và khô hạn tốt; độ cao thấp</em></div>" +
          "<div class='kt-libe-sp'><b>Coffea klainei</b><span class='kt-libe-common'>Loài hoang dã</span><em>Nguồn gene cho bảo tồn &amp; chọn giống</em></div>" +
        "</div>" +
        "<div class='kt-libe-hy'><b>Coffea × libex</b> — dòng lai Liberica × Excelsa, được đặt tên năm 2026 (Scientific Reports)</div>" +
        "<figcaption>Dựa trên Davis và cộng sự, Nature Plants (2025) và Scientific Reports (2026). Đồ hoạ: Gu Cà Phê.</figcaption>" +
      "</figure>" +
      "<p>Tháng 8/2025, một nghiên cứu của nhóm <b>Aaron P. Davis và cộng sự (Royal Botanic Gardens, Kew)</b> đăng trên <b><i>Nature Plants</i></b> đã dùng dữ liệu bộ gene để <b>tách “phức hợp Liberica” thành ba loài riêng biệt</b>: <i>Coffea liberica</i>, <i>Coffea dewevrei</i> (chính là <b>Excelsa</b>) và <i>Coffea klainei</i>. Nhờ vậy, số loài cà phê được công nhận tăng từ 131 lên <b>133</b>.</p>" +
      "<p>Đây không phải chuyện “đặt tên cho vui”. Khi Excelsa được xác định rõ là một loài (<i>C. dewevrei</i>) thay vì một biến thể mờ nhạt của Liberica, nó có thể được <b>nghiên cứu, chọn giống và phát triển đúng với đặc tính riêng</b>. Và <i>Coffea klainei</i> — một loài hoang dã ít người biết ở Trung–Tây Phi — có giá trị như một <b>nguồn gene cho bảo tồn và lai tạo</b>, chứ không phải một loại cà phê để trồng đại trà. Gu nói rõ điều này vì nhiều bài trên mạng dễ khiến người đọc tưởng klainei là “giống cà phê mới để canh tác”.</p>" +

      "<h3>Coffea × libex: dòng lai được đặt tên năm 2026</h3>" +
      "<p>Một điểm rất dễ bị nhầm: <b>dòng lai “Coffea × libex” KHÔNG thuộc bài báo Nature Plants 2025.</b> Nó đến từ một <b>nghiên cứu khác, trên <i>Scientific Reports</i> (2026)</b>, cũng do nhóm Aaron Davis (Kew) chủ trì. Nhóm này phân tích dữ liệu gene của hàng trăm mẫu và <b>chính thức đề xuất tên <i>Coffea × libex</i></b> cho các dòng lai giữa Liberica và Excelsa.</p>" +
      "<p>Chi tiết thú vị: dòng lai này đã được nông dân ở Sarawak (Malaysia), một số nơi ở Đông Nam Á, Ấn Độ và Trung Mỹ trồng <b>từ lâu mà chưa có tên khoa học</b>. Nó mang các tính trạng trung gian: kích thước hạt gần Arabica hơn, lớp thịt/vỏ trấu mỏng hơn nên <b>dễ sơ chế hơn</b>, và cho <b>năng suất cao hơn Liberica</b>. Quan trọng với chủ đề bài này: các dòng như thế được kỳ vọng <b>mở rộng “vùng khí hậu có thể trồng”</b> và có thể mang thêm khả năng kháng bệnh.</p>" +

      "<h3>Excelsa có phải “người thay thế Robusta”?</h3>" +
      "<p>Excelsa (<i>C. dewevrei</i>) đúng là ứng viên hấp dẫn: rễ ăn sâu, lá dày như da, chịu nóng và khô hạn tốt, trồng được ở độ cao thấp, kháng nhiều sâu bệnh. Nhưng Gu sẽ không dùng chữ “thay thế Robusta”, vì như vậy là nói quá.</p>" +
      "<p>Thực tế: Excelsa hiện chỉ chiếm <b>dưới 1%</b> sản lượng cà phê thế giới; chuỗi cung ứng còn manh mún, chất lượng ly chưa ổn định giữa các lô, và nghiên cứu nông học còn ít. Muốn trở thành lựa chọn thương mại thật sự, sản lượng phải tăng nhiều lần. Vì vậy cách nói đúng là: Excelsa là một hướng <b>tiềm năng và đang được quan tâm trở lại</b>, chứ chưa phải “người thay thế” đã được chứng minh. Một điểm gần gũi với Việt Nam: <b>Excelsa vốn đã được trồng ở Việt Nam</b> (ta quen gọi là cà phê mít), nên đây không phải thứ xa lạ cần nhập về từ đầu.</p>" +

      "<h3>(2) Dữ liệu khí hậu: chọn giống, chọn vùng bằng số liệu</h3>" +
      "<p>Đòn bẩy thứ hai ít “lãng mạn” hơn nhưng rất mạnh: <b>dùng dữ liệu khí hậu tương lai để ra quyết định</b>, thay vì dựa vào kinh nghiệm của khí hậu cũ. Hai công cụ đáng biết:</p>" +
      "<ul>" +
      "<li><b>ACLIMATAR</b> — công cụ lập kế hoạch thích ứng khí hậu cho ca cao, cà phê và chè, phát triển bởi <b>Alliance of Bioversity International &amp; CIAT</b>. Bạn chọn một địa điểm trên bản đồ, công cụ cho biết nhiệt độ và lượng mưa quá khứ–hiện tại–tương lai, các rủi ro theo cây trồng, bản đồ thay đổi mức độ phù hợp và một “không gian giải pháp” các biện pháp thích ứng được ưu tiên.</li>" +
      "<li><b>CafeClima</b> — công cụ của <b>World Coffee Research</b> (phối hợp Alliance Bioversity &amp; CIAT), giúp <b>ghép giống với khí hậu tương lai</b>: nó kết hợp dữ liệu khảo nghiệm giống đa địa điểm (IMLVT) của WCR với các dự báo khí hậu của ACLIMATAR. Nói cách khác, CafeClima ngồi “bên trên” dữ liệu của ACLIMATAR.</li>" +
      "</ul>" +
      "<p>Gu nói rõ chỗ này vì hai công cụ hay bị gán nhầm chủ sở hữu: <b>ACLIMATAR chủ yếu là sản phẩm của Alliance Bioversity &amp; CIAT; còn CafeClima là công cụ của World Coffee Research dùng dữ liệu từ ACLIMATAR.</b> Ý nghĩa lớn hơn tên gọi: người trồng ngày nay có thể hỏi “vùng của tôi 20–30 năm nữa sẽ ra sao, và nên chọn giống gì?” — và nhận được câu trả lời dựa trên <b>dữ liệu</b>, không phải cảm tính.</p>" +

      "<h3>(3) Kỹ thuật canh tác: che bóng và quản lý đất–nước</h3>" +
      "<p>Đòn bẩy thứ ba nằm ngay trong tầm tay người trồng. Khi không thể đổi độ cao, ta có thể đổi <b>vi khí hậu</b> của chính khu vườn.</p>" +
      "<ul>" +
      "<li><b>Nông lâm kết hợp / che bóng:</b> cây che bóng có thể <b>giảm nhiệt độ tán lá khoảng 2–4°C</b>, tăng chất hữu cơ và khả năng giữ ẩm của đất, đệm lại các cực đoan thời tiết và tăng đa dạng sinh học. Chính Vân Nam là ví dụ: che bóng kết hợp tưới hợp lý cải thiện năng suất và chất lượng.</li>" +
      "<li><b>Quản lý đất &amp; nước:</b> tưới bổ sung/tưới tiết kiệm đúng thời điểm nhạy cảm của cây, trữ nước mưa, phủ gốc (mulching) để giữ ẩm và giảm rủi ro hạn.</li>" +
      "</ul>" +
      "<p>Nhưng che bóng không phải “càng nhiều càng tốt”. Che quá dày làm <b>giảm năng suất</b> và tăng độ ẩm dẫn tới <b>rủi ro nấm bệnh</b>. Vì vậy điều quan trọng là <b>che bóng có quản lý</b> — đúng loại cây, đúng mật độ, đúng giai đoạn — chứ không phải trồng thật nhiều cây rồi để mặc.</p>" +

      "<h3>Vậy điều này có ý nghĩa gì với cà phê Việt Nam?</h3>" +
      "<p>Việt Nam là nước sản xuất <b>Robusta số 1 thế giới</b>, và chính vì vậy chúng ta nằm ngay tuyến đầu của áp lực khí hậu — nghiên cứu Grüter 2022 xếp Việt Nam vào nhóm các nước sản xuất lớn sẽ chịu suy giảm mức độ phù hợp. Áp lực là kép: <b>thiếu nước, nhiệt cực đoan và sức chống chịu suy giảm</b>. Giải pháp vì thế không thể chỉ là “tưới nhiều hơn”.</p>" +
      "<p>Hướng đi hợp lý là <b>thiết kế lại</b> thay vì chỉ chống đỡ:</p>" +
      "<ul>" +
      "<li><b>Nông lâm kết hợp</b> để giảm stress nhiệt, giữ ẩm đất và tăng đa dạng sinh học — có quản lý, không che bừa.</li>" +
      "<li><b>Đa dạng nguồn gene:</b> đánh giá lại Liberica/Excelsa (cà phê mít vốn đã có ở Việt Nam) và các giống có tiềm năng chịu nóng, khô.</li>" +
      "<li><b>Quản lý đất &amp; nước</b> để tiết kiệm nước và giảm rủi ro hạn.</li>" +
      "<li><b>Dùng dữ liệu khí hậu</b> (ACLIMATAR/CafeClima) để chọn giống và vùng phù hợp với khí hậu tương lai, thay vì khí hậu của 20 năm trước.</li>" +
      "</ul>" +

      "<h3>Ranh giới trung thực của bài này</h3>" +
      "<p>Vì đây là chủ đề dễ bị “tam sao thất bản”, Gu tách rõ phần chắc chắn và phần cần dè dặt:</p>" +
      "<ul>" +
      "<li><b>Chắc chắn:</b> Nature Plants (2025) tách phức hợp Liberica thành 3 loài; Excelsa = <i>C. dewevrei</i>; số loài cà phê lên 133. Dòng lai <i>Coffea × libex</i> là một bài báo <b>khác</b> (Scientific Reports, 2026). ACLIMATAR và CafeClima đều có thật.</li>" +
      "<li><b>Cần dè dặt:</b> cặp số “75%/63% đến 2050” — Gu không tìm được nguồn gốc, nên không dùng; các con số chi tiết của Lujiangba (750–800m, 755mm, 86,75 điểm) là số lan truyền, chưa truy được về nguồn gốc duy nhất; <i>C. klainei</i> là loài hoang dã/bảo tồn, không phải giống để canh tác; và Excelsa là hướng <b>tiềm năng</b>, chưa phải “người thay thế Robusta” đã được chứng minh.</li>" +
      "</ul>" +
      "<p>Gu ưu tiên nói đúng hơn nói nhiều. Một con số hấp dẫn nhưng sai, khi được chép lại hàng trăm lần, sẽ trở thành “sự thật trên Internet” — và điều đó không giúp ích gì cho người trồng thật.</p>" +

      "<div class='callout'><b>Tóm lại:</b> độ cao vẫn là một lợi thế quý, nhưng nó không còn là câu trả lời duy nhất. Tương lai của cà phê — và của cà phê Việt Nam — không chỉ là <b>trồng cao hơn</b>, mà là <b>chọn giống thông minh hơn, đọc dữ liệu khí hậu kỹ hơn, và thiết kế lại hệ thống canh tác</b>. Không phải một tấm vé, mà là cả một bộ công cụ.</div>",
    faq: [
      { q: "“Độ cao lý tưởng” cho cà phê là bao nhiêu?", a: "Với Arabica đặc sản, người ta thường nhắc tới khoảng 1.200–2.000m tùy vĩ độ, vì càng cao càng mát và quả chín chậm hơn. Nhưng đây là ngưỡng dựa trên khí hậu quá khứ; khi khí hậu ấm lên, ngưỡng “phù hợp” cũng dịch chuyển. Độ cao là một lợi thế, không phải điều kiện duy nhất." },
      { q: "Vì sao độ cao lại ảnh hưởng đến chất lượng cà phê?", a: "Càng lên cao càng mát, quả chín chậm hơn nên cây có thêm thời gian tích lũy đường và tiền chất hương — thường cho độ chua sáng, hương phức tạp và hậu vị sạch hơn. Đó là cơ chế, không phải phép màu của con số độ cao." },
      { q: "Có thật là cà phê ngon chỉ trồng được ở vùng cao không?", a: "Không tuyệt đối. Độ cao giúp ích, nhưng ví dụ Lujiangba (Vân Nam) cho thấy vùng thấp, khô–nóng vẫn có thể tạo Arabica chất lượng khi kết hợp giống phù hợp, che bóng và quản lý nước. Độ cao là một lợi thế mạnh, không phải điều kiện bắt buộc duy nhất." },
      { q: "Đến 2050 cà phê sẽ mất bao nhiêu diện tích phù hợp?", a: "Các nghiên cứu gốc (Bunn 2015; Grüter 2022) cho thấy khoảng một nửa diện tích hiện phù hợp có thể mất tính thích hợp vào 2050, và lên tới ~80% ở những vùng nóng–khô nhất; riêng Robusta mức giảm dao động từ ~36% đến ~83% tùy kịch bản phát thải." },
      { q: "Con số “75% Arabica, 63% Robusta” có đúng không?", a: "Gu không tìm được nghiên cứu gốc cho đúng cặp số này, nên không dùng nó. Con số đáng tin và trích dẫn được là “khoảng một nửa diện tích phù hợp mất đi vào 2050, tới ~80% ở vùng nóng–khô nhất” (Bunn 2015; Grüter 2022)." },
      { q: "Nghiên cứu tách Liberica thành 3 loài là của ai?", a: "Của nhóm Aaron P. Davis và cộng sự (Royal Botanic Gardens, Kew), đăng trên Nature Plants tháng 8/2025. Nghiên cứu tách phức hợp Liberica thành Coffea liberica, Coffea dewevrei (Excelsa) và Coffea klainei, nâng số loài cà phê được công nhận lên 133." },
      { q: "Excelsa và Coffea dewevrei có phải một?", a: "Đúng. Nghiên cứu 2025 xác định Excelsa chính là loài Coffea dewevrei. Trước đó nó thường bị gọi là một biến thể của Liberica (Coffea liberica var. dewevrei)." },
      { q: "Coffea × libex là gì, có phải trong bài Nature Plants 2025 không?", a: "Không. Coffea × libex là dòng lai giữa Liberica và Excelsa, được đặt tên trong một bài báo khác trên Scientific Reports (2026), cũng do nhóm Kew chủ trì. Nó mang tính trạng trung gian, dễ sơ chế hơn và năng suất cao hơn Liberica." },
      { q: "Coffea klainei có phải giống cà phê mới để trồng không?", a: "Không. Klainei là một loài hoang dã ít người biết ở Trung–Tây Phi, có giá trị như nguồn gene cho bảo tồn và chọn giống, chứ không phải loại cà phê để canh tác hay uống đại trà." },
      { q: "Excelsa có thay thế được Robusta không?", a: "Chưa nên nói như vậy. Excelsa chịu nóng và khô tốt, trồng ở độ cao thấp, nhưng hiện chỉ chiếm dưới 1% sản lượng thế giới, chuỗi cung ứng còn manh mún và nghiên cứu còn ít. Đây là hướng tiềm năng đang được quan tâm trở lại, không phải giải pháp đã được chứng minh." },
      { q: "Việt Nam đã có Excelsa chưa?", a: "Có. Excelsa vốn đã được trồng ở Việt Nam — ta quen gọi là cà phê mít. Vì vậy đây không phải loài xa lạ cần nhập từ đầu, mà là nguồn gene có sẵn cần được đánh giá lại một cách nghiêm túc." },
      { q: "ACLIMATAR và CafeClima là gì, do ai làm?", a: "ACLIMATAR là công cụ lập kế hoạch thích ứng khí hậu cho ca cao/cà phê/chè của Alliance of Bioversity International & CIAT. CafeClima là công cụ của World Coffee Research giúp ghép giống với khí hậu tương lai, sử dụng dữ liệu dự báo từ ACLIMATAR. Nói ngắn gọn: CafeClima dùng dữ liệu của ACLIMATAR." },
      { q: "Che bóng giúp giảm nhiệt bao nhiêu?", a: "Cây che bóng có thể giảm nhiệt độ tán lá khoảng 2–4°C, đồng thời giữ ẩm đất và tăng đa dạng sinh học. Nhưng che quá dày sẽ giảm năng suất và tăng rủi ro nấm bệnh, nên cần che bóng có quản lý — đúng loại cây, mật độ và giai đoạn." },
      { q: "Vậy người trồng nên làm gì trước tiên?", a: "Không có một hành động duy nhất. Hướng bền vững là phối hợp: chọn giống phù hợp (kể cả đánh giá lại Excelsa/Liberica), dùng dữ liệu khí hậu để chọn vùng và giống, quản lý đất–nước, và che bóng có kiểm soát. Độ cao chỉ là một biến trong hệ thống, không phải toàn bộ đáp án." }
    ],
    links: [
      { label: "Arabica và Robusta khác nhau thế nào?", href: "/bat-dau/arabica-robusta" },
      { label: "Robusta có 103 cách để nói về hương vị (Canephora 2025)", href: "/kien-thuc/vong-tron-huong-vi-robusta-2025" }
    ]
  },
  {
    id: "vong-tron-huong-vi-robusta-2025",
    anh: "assets/img/robusta-wheel-en.webp",
    tag: "Kiến thức",
    docPhut: 14, mucDo: "Chuyên sâu",
    tieuDe: "Robusta có 103 cách để nói về hương vị: Vòng tròn hương vị Canephora 2025 và câu chuyện của Lâm Đồng",
    dek: "Robusta lâu nay thường được nhớ bằng vài chữ: đắng, mạnh, nhiều caffeine. Nhưng năm 2025, một nghiên cứu khoa học đã xây dựng vòng tròn hương vị đầu tiên dành riêng cho Coffea canephora từ 67 mẫu ở 13 quốc gia, 49 chuyên gia thử nếm và 103 mô tả cảm quan. Đáng chú ý: Việt Nam có mặt trong nghiên cứu, với mẫu từ Gia Lai, Đắk Lắk và Lâm Đồng.",
    than:
      "<p>Nếu hỏi một người bình thường <b>“Robusta có vị gì?”</b>, câu trả lời thường rất ngắn: đắng, đậm, mạnh, nhiều caffeine. Còn nếu hỏi về cà phê có hương hoa, trái cây, caramel hay những tầng hương phức tạp, người ta thường nghĩ ngay đến Arabica.</p>" +
      "<p>Cách nghĩ đó có nguyên nhân lịch sử. Một phần rất lớn Coffea canephora — loài cà phê thường được gọi là Robusta — từ lâu được sản xuất và giao dịch trong phân khúc commodity. Trong khi đó, thế giới specialty coffee phát triển mạnh quanh Arabica, từ cách chấm điểm đến bộ từ vựng cảm quan.</p>" +
      "<p>Nhưng có một câu hỏi đáng đặt ra: <b>nếu chúng ta chưa có đủ từ để mô tả một loại cà phê, liệu có phải loại cà phê đó đơn giản — hay chỉ là ngôn ngữ của chúng ta chưa đủ?</b></p>" +
      "<p>Năm 2025, một nhóm nhà khoa học đã đi khá sâu vào câu hỏi này. Kết quả là một <b>vòng tròn hương vị dành riêng cho Coffea canephora</b>, gồm 103 descriptor. Và với Việt Nam, câu chuyện đặc biệt thú vị: trong những hạt cà phê được dùng để xây dựng chính công cụ đó, <b>có cà phê từ Lâm Đồng</b>.</p>" +
      "<figure><img src='/assets/img/robusta-wheel-en.webp' alt='Vòng tròn hương vị Coffea canephora — 103 descriptor, ba tầng' loading='lazy'><figcaption>Vòng tròn hương vị Coffea canephora — 103 mô tả, ba tầng. Dựa trên Carvalho và cộng sự (2025); đồ hoạ: Gu Cà Phê.</figcaption></figure>" +

      "<h3>Trước hết: Robusta và Coffea canephora có phải một?</h3>" +
      "<p>Tên khoa học của loài là <b>Coffea canephora</b>. Trong đời sống và thương mại, chúng ta quen gọi nó là <b>Robusta</b>. Tuy nhiên nếu nói thật chính xác về thực vật học, “Canephora” và “Robusta” không hoàn toàn là hai từ đồng nghĩa.</p>" +
      "<p>Nghiên cứu năm 2025 cũng lưu ý rằng Coffea canephora có các nhóm/kiểu trồng thương mại khác nhau, nổi bật là <b>Robusta và Conilon</b>, với những khác biệt nhất định về chất lượng ly. Vì vậy tên chính xác nhất của công cụ khoa học mới là <b>Coffea canephora flavour wheel</b>. Trong bài này Gu vẫn dùng “Vòng tròn hương vị Robusta” ở những chỗ cần dễ hiểu, vì đó là cách người Việt quen gọi.</p>" +

      "<h3>Vòng tròn hương vị cà phê là gì?</h3>" +
      "<p>Hãy tưởng tượng bạn uống một ly cà phê và cảm thấy “có mùi gì đó quen lắm...” nhưng không biết gọi tên. Vòng tròn hương vị — <i>flavor wheel</i> — giống như một <b>tấm bản đồ từ vựng cho mũi và miệng</b>.</p>" +
      "<p>Người thử thường bắt đầu từ một nhóm rộng: <b>Fruity</b> — trái cây. Sau đó đi sâu hơn: <b>Citrus fruit</b> — trái cây họ cam chanh. Rồi cụ thể hơn nữa: <b>Lemon</b> — chanh.</p>" +
      "<p>Nó không làm cho cà phê ngon hơn. Nó giúp con người <b>gọi tên thứ đang có trong ly một cách có hệ thống hơn</b>. Và khi người trồng, người sơ chế, trader, nhà rang, cupper và người mua cùng có một bộ từ tương đối thống nhất, họ có thể nói chuyện với nhau chính xác hơn về chất lượng.</p>" +

      "<h3>Vấn đề: bộ từ vựng cũ chưa đại diện tốt cho Canephora chất lượng cao</h3>" +
      "<p>Đây là phần cần hiểu thật chính xác. Không nên nói đơn giản “trước đây người ta lấy vòng Arabica để chấm Robusta nên Robusta bị chấm oan” — paper không chứng minh điều đó. Câu chuyện tinh tế hơn.</p>" +
      "<p>Bộ <b>World Coffee Research Sensory Lexicon</b> đứng sau Coffee Taster’s Flavor Wheel hiện đại được phát triển từ nhiều loại mẫu cà phê. Trong đó có cả Robusta, nhưng những mẫu Robusta được sử dụng là <b>commercial Robusta</b>; còn những mẫu specialty trong bộ dữ liệu đó là Arabica.</p>" +
      "<p>Các tác giả nghiên cứu 2025 chỉ ra một hệ quả quan trọng: <b>những thuộc tính aroma, taste và mouthfeel tích cực của Robusta chất lượng cao chưa được đại diện đầy đủ trong coffee lexicon và flavor wheel hiện hành</b>.</p>" +
      "<p>Đây là khác biệt rất lớn. Không phải công cụ cũ “sai”. Không phải Arabica “áp bức” Robusta. Mà là: <b>dữ liệu dùng để xây công cụ cũ chưa bao phủ đủ thế giới cảm quan của Canephora chất lượng cao</b>. Vì vậy Canephora cần được nghiên cứu bằng chính Canephora.</p>" +

      "<h3>Năm 2025: lần đầu có nghiên cứu xây flavor wheel riêng cho Coffea canephora</h3>" +
      "<p>Ngày <b>13 tháng 5 năm 2025</b>, nghiên cứu <b>“Development of a flavour wheel for Coffea canephora using rate-all-that-apply”</b> được công bố trên <b>Scientific Reports</b>, thuộc Nature Portfolio.</p>" +
      "<p>Nhóm tác giả gồm: <b>Fabiana M. Carvalho</b> (UNICAMP, Brazil); <b>Enrique A. Alves</b> (EMBRAPA); <b>Mateus M. Artêncio</b> (University of São Paulo); <b>Alvaro L. L. Cassago</b> (University of São Paulo); <b>Lucas L. Pereira</b> (Federal Institute of Espírito Santo). Fabiana M. Carvalho là corresponding author.</p>" +
      "<p>Đây là chi tiết đáng nhấn mạnh vì trên mạng hiện có một số bài viết ghi sai tác giả hoặc gắn nghiên cứu với những tổ chức không phải nhóm tác giả của paper. Bản thân các tác giả cho biết đây là một <b>non-funded project</b> và cảm ơn nhiều cá nhân, doanh nghiệp, tổ chức trong cộng đồng specialty đã hỗ trợ mẫu và địa điểm cupping.</p>" +
      "<p>Nói ngắn gọn: <b>đây là một nghiên cứu khoa học peer-reviewed, không phải flavor wheel do một thương hiệu cà phê tự nghĩ ra</b>.</p>" +

      "<h3>Họ đã làm nghiên cứu như thế nào?</h3>" +
      "<p>Đây là lý do Gu thấy nghiên cứu này đáng đọc hơn một tấm poster đẹp. Nhóm nghiên cứu sử dụng tổng cộng <b>67 mẫu Coffea canephora</b> từ <b>13 quốc gia</b>, với nhiều nguồn gốc, mức chất lượng và phương pháp sau thu hoạch khác nhau — có cả specialty coffee và low-grade/commercial coffee, có cả các phương pháp như natural, honey và washed.</p>" +
      "<p>Tổng cộng <b>49 professional coffee graders</b> tham gia nghiên cứu, trong đó 40 người có chứng nhận <b>Q Grader và/hoặc R Grader</b>. Các chuyên gia thuộc cả phía nước xuất khẩu (Brazil) và nước nhập khẩu (cupping tại Switzerland).</p>" +
      "<p>Đây là một điểm hay của thiết kế nghiên cứu: nó không chỉ hỏi Canephora có những descriptor nào, mà còn xem <b>những người ở hai phía khác nhau của chuỗi cà phê có mô tả và đánh giá chúng giống nhau hay không</b>.</p>" +

      "<h3>RATA là gì?</h3>" +
      "<p>Tên paper có cụm <b>Rate-All-That-Apply — RATA</b>. Hiểu đơn giản, người thử được cung cấp một danh sách các thuật ngữ cảm quan; khi nếm một mẫu, họ chọn những từ thực sự phù hợp với thứ mình cảm nhận và đánh giá cường độ bằng thang điểm.</p>" +
      "<p>Nhưng danh sách đó không phải tự nhiên xuất hiện. Một nguồn dữ liệu rất lớn đứng phía sau nó đến từ <b>2.300 mẫu Coffea canephora Brazil được cupping từ năm 2019 đến 2023</b>. Từ dữ liệu có sẵn, tài liệu khoa học trước đó và những thuật ngữ phát sinh trong quá trình đánh giá, nhóm nghiên cứu xây dựng rồi tiếp tục làm sạch bộ từ vựng.</p>" +
      "<p>Ban đầu các graders tạo/chọn tổng cộng <b>202 thuật ngữ</b>. Sau khi gộp những từ gần nghĩa, còn <b>170 descriptor</b>. Sau đó, các descriptor có average mean score dưới 0,5 không được đưa vào hình flavor wheel cuối cùng để bảo đảm khả năng đọc. Kết quả: <b>103 descriptor</b>. Đó là nguồn gốc của con số 103.</p>" +

      "<h3>103 không có nghĩa một ly Robusta có 103 vị</h3>" +
      "<p>Đây là hiểu lầm rất dễ xảy ra. <b>103 descriptor là bộ từ xuất hiện trên toàn bộ vòng tròn cuối cùng</b> — không phải một hạt có 103 hương vị, không phải mỗi Robusta đều phải có 103 vị, và càng không phải checklist để người uống cố tìm đủ.</p>" +
      "<p>Hãy tưởng tượng flavor wheel giống bản đồ Việt Nam: bản đồ có Hà Nội, Huế, Đà Lạt, Cần Thơ... nhưng bạn đang đứng ở một nơi cụ thể. Một ly Robusta cũng vậy. Wheel cho bạn biết <b>những vùng ngôn ngữ có thể đi tới</b>; còn ly trước mặt thể hiện descriptor nào là chuyện của chính ly đó.</p>" +

      "<h3>Cấu trúc của Vòng tròn Canephora</h3>" +
      "<p>103 descriptor được tổ chức thành <b>ba tầng</b>. <b>Tier 1 — nhóm lớn</b> (vòng trong cùng), ví dụ: Roasted, Sweet, Fruity, Cocoa. <b>Tier 2 — nhóm nhỏ hơn</b>, ví dụ từ Fruity có thể đi vào một nhóm trái cây cụ thể hơn. <b>Tier 3 — descriptor cụ thể</b> (vòng ngoài cùng), ví dụ: lemon.</p>" +
      "<p>Cách đọc vì vậy rất tự nhiên: <b>chung → hẹp hơn → cụ thể</b>. Người mới không cần nhìn vào 103 từ rồi hoảng; hãy bắt đầu từ câu đơn giản “nó làm mình liên tưởng đến nhóm gì?”.</p>" +

      "<h3>Phát hiện đáng chú ý: Roasted → Sweet → Fruity → Cocoa</h3>" +
      "<p>Khi tính average mean score cho các nhóm Tier 1, thứ tự đứng đầu là: <b>1. Roasted (Rang) · 2. Sweet (Ngọt) · 3. Fruity (Trái cây) · 4. Cocoa (Cacao)</b>. Ở đầu kia, <b>Salty (Mặn)</b> có average mean score thấp nhất.</p>" +
      "<p>Đây là một kết quả rất đáng suy nghĩ. Bởi hình ảnh phổ biến của Robusta thường xoay quanh đắng — mạnh — gắt. Nhưng khi 67 mẫu Canephora đa dạng được đưa cho các professional graders và mô tả bằng một vocabulary rộng hơn, những nhóm nổi bật ngay sau Roasted lại là Sweet, Fruity, Cocoa.</p>" +
      "<p>Điều này không có nghĩa mọi Robusta đều ngọt và trái cây, cũng không có nghĩa bitterness biến mất. Nhưng nó cho thấy một điều chắc chắn hơn: <b>thế giới cảm quan của Coffea canephora rộng hơn rất nhiều so với chữ “đắng”</b>.</p>" +

      "<h3>Caramel là descriptor cụ thể nổi bật nhất</h3>" +
      "<p>Trong các descriptor riêng lẻ được phân tích, <b>Caramel</b> đạt average mean score cao nhất: <b>21,4</b>. Điều này khá thú vị. Khi nói Robusta, chúng ta thường nói body, đắng, caffeine; nhưng dữ liệu cảm quan của nghiên cứu lại cho thấy caramel có vai trò rất nổi bật trong tập mẫu.</p>" +
      "<p>Một lần nữa: đây là kết quả của <b>tập 67 mẫu nghiên cứu</b>, không phải tuyên bố rằng mọi Robusta trên thế giới đều có caramel. Flavor science luôn cần giữ ranh giới đó.</p>" +

      "<h3>Canephora thực sự có những descriptor rất khác</h3>" +
      "<p>Paper cho thấy có sự chồng lấn đáng kể giữa Canephora wheel và Arabica wheel — điều này hợp lý, vì cả hai đều là cà phê. Nhưng các tác giả cũng tìm thấy những khác biệt đáng chú ý, với đóng góp đáng kể từ những nhóm như <b>positive woody</b> (ví dụ oak barrel, cedar), <b>aromatic spices</b> (ví dụ cardamom, rosemary) và <b>fermented alcoholic</b> (ví dụ rum, liqueur). Những descriptor này không hiện diện theo cùng cách trong Arabica flavor wheel. Và đặc biệt có một nhóm rất thú vị: <b>Umami</b>.</p>" +

      "<h3>Umami trong cà phê Robusta là gì?</h3>" +
      "<p>Trong Canephora wheel, các tác giả xếp những descriptor như <b>tomato</b> (cà chua), <b>fermented soy sauce / shoyu</b> (nước tương lên men), <b>coconut water</b> (nước dừa) và <b>mushroom</b> (nấm) vào nhóm <b>Umami</b>. Paper cho rằng các descriptor này <b>dường như là những đặc tính riêng đáng chú ý của C. canephora so với Arabica wheel</b>, đồng thời nhấn mạnh rằng cần nghiên cứu thêm để hiểu nền tảng hóa học của sự khác biệt.</p>" +
      "<p>Hai chữ cuối rất quan trọng: <b>cần nghiên cứu thêm</b>. Chúng ta không nên nhảy từ “người thử cảm nhận umami” sang “Robusta có nhiều glutamate nên tạo umami” nếu nghiên cứu này chưa chứng minh cơ chế đó. Flavor wheel mô tả <b>cái con người cảm nhận</b>; nó chưa tự động giải thích toàn bộ <b>tại sao về mặt hóa học</b>.</p>" +

      "<h3>“Nước dừa” trong cà phê có nghĩa người ta cho nước dừa vào?</h3>" +
      "<p>Không. Đây là nguyên tắc cơ bản của sensory. Khi một cupper nói “tôi cảm nhận coconut water”, họ đang mô tả một <b>liên tưởng cảm quan</b>. Tương tự khi một cà phê được mô tả lemon, chocolate, caramel, jasmine, cedar... không có nghĩa những thứ đó được bỏ vào cà phê.</p>" +
      "<p>Hàng trăm hợp chất dễ bay hơi, các chất tạo vị và sự tương tác của chúng tạo ra tín hiệu cảm giác. Bộ não so sánh tín hiệu đó với “thư viện mùi vị” mà chúng ta đã tích lũy từ trước. Descriptor đơn giản là cách nói: <b>“cái này làm tôi nhớ đến cái gì?”</b></p>" +

      "<h3>Còn mít và sầu riêng thì sao?</h3>" +
      "<p>Đây là một chi tiết Gu muốn nói thật rõ, vì trên mạng đang có nhiều infographic và bài viết kể rằng wheel mới có mít, sầu riêng, thanh long... Paper gốc cho phép kiểm tra chuyện này.</p>" +
      "<p><b>Jackfruit (mít)</b> thực sự xuất hiện trong danh sách 170 descriptor sau khi nhóm thuật ngữ. Nhưng average mean score của jackfruit chỉ là <b>0,20</b>, trong khi ngưỡng để descriptor được đưa lên wheel cuối cùng là <b>≥ 0,50</b>. Vì vậy: <b>mít KHÔNG nằm trong 103 descriptor của flavor wheel cuối cùng</b> — nó xuất hiện trong dữ liệu nghiên cứu, nhưng bị loại khỏi graphic cuối. Đây là hai chuyện khác nhau.</p>" +
      "<p>Còn những claim như sầu riêng, thanh long thì không nên đưa vào danh sách chính thức của wheel nếu không chỉ ra được dữ liệu gốc tương ứng. Đây chính là lý do Gu ưu tiên paper hơn infographic: một chi tiết nhỏ sai có thể được copy hàng trăm lần và cuối cùng biến thành “sự thật trên Internet”.</p>" +

      "<h3>Việt Nam không chỉ “có mặt” — Lâm Đồng thực sự có mẫu trong nghiên cứu</h3>" +
      "<p>Đây là phần đặc biệt nhất với Gu. Bảng mẫu của paper ghi rõ:</p>" +
      "<ul>" +
      "<li><b>Cupping session 1 — Development.</b> Việt Nam: Gia Lai; Lâm Đồng — 3 mẫu, gồm 2 specialty natural và 1 low-grade.</li>" +
      "<li><b>Cupping session 2 — Validation.</b> Việt Nam: Đắk Lắk; Lâm Đồng — 4 mẫu specialty, với các phương pháp natural, honey và washed.</li>" +
      "</ul>" +
      "<p>Vậy chúng ta có thể nói chắc chắn: <b>Lâm Đồng có mẫu Coffea canephora tham gia quá trình phát triển và xác nhận flavor wheel 2025</b>. Đây không phải suy đoán — nó nằm trong Table 2 của paper.</p>" +

      "<h3>Nhưng điều đó KHÔNG có nghĩa 103 descriptor là “hương vị Robusta Lâm Đồng”</h3>" +
      "<p>Đây là ranh giới Gu muốn giữ rất chặt. Nghiên cứu sử dụng 67 mẫu từ 13 quốc gia; wheel là kết quả tổng hợp của <b>toàn bộ tập mẫu</b>. Do đó không thể nhìn thấy “coconut water” rồi viết “Robusta Lâm Đồng có vị nước dừa”, cũng không thể nhìn thấy “star fruit” rồi kết luận “đây là vị khế đặc trưng của Việt Nam”. Muốn nói descriptor nào đặc trưng cho Lâm Đồng, cần phân tích dữ liệu ở cấp từng mẫu hoặc thực hiện nghiên cứu riêng. Paper hiện tại không cho phép Gu nhảy tới kết luận đó.</p>" +

      "<h3>Và càng chưa thể nói Nam Ban có vị gì</h3>" +
      "<p>Nam Ban thuộc vùng Lâm Hà, Lâm Đồng. Điều đó khiến nghiên cứu này rất gần Gu về địa lý. Nhưng paper ghi <b>Lâm Đồng</b>, không ghi <b>Nam Ban</b> hay <b>Lâm Hà</b>. Vì vậy câu đúng không phải “khoa học đã chứng minh Robusta Nam Ban có 103 hương vị”.</p>" +
      "<div class='callout'>Câu đúng là: <b>một phần cà phê Canephora từ Lâm Đồng đã góp mặt trong nghiên cứu xây dựng flavor wheel; nhưng Robusta Nam Ban nằm ở đâu trên bản đồ 103 descriptor ấy thì chúng ta chưa biết.</b> Và chính chỗ “chưa biết” này mới thú vị.</div>" +

      "<h3>Robusta Nam Ban nằm ở đâu trên bản đồ ấy?</h3>" +
      "<p>Đây là câu Gu muốn theo đuổi — không phải bằng cách ngồi viết thêm, mà bằng cách đi ra ngoài. Lấy mẫu Robusta từ các farm, nhà sơ chế, nhà rang; các lot natural, washed, honey quanh Lâm Hà. Chuẩn hóa rang mẫu, chuẩn hóa nước, chuẩn hóa tỷ lệ. Blind cupping. Ghi descriptor. Lặp lại nhiều lần. So sánh mùa vụ, độ cao, giống, phương pháp sơ chế.</p>" +
      "<p>Rồi từ dữ liệu thật đó, Gu có thể bắt đầu xây <b>bản đồ cảm quan Robusta Lâm Hà</b>. Khi đó chúng ta mới có quyền nói: “Robusta vùng này thường xuất hiện descriptor gì?”, “Natural khác washed thế nào?”, “Farm A khác farm B ở đâu?”, “Lot mùa 2027 khác mùa 2026 thế nào?”. Đó không còn là content — <b>đó là dữ liệu gốc của vùng</b>.</p>" +

      "<h3>Người xuất khẩu và người nhập khẩu không hoàn toàn nếm giống nhau</h3>" +
      "<p>Nghiên cứu còn so sánh professional graders phía xuất khẩu tại Brazil với nhóm phía nhập khẩu cupping tại Switzerland. Các tác giả tìm thấy khác biệt về cách sử dụng descriptor, cường độ/tần suất của một số nhóm aroma/flavour, và điểm chất lượng cuối cùng.</p>" +
      "<p>Điều này không chứng minh nhóm nào “đúng” còn nhóm nào “sai”. Nó cho thấy sensory evaluation không hoàn toàn tách khỏi văn hóa, kinh nghiệm, reference quen thuộc, thị trường và quá trình đào tạo. Đây cũng là lý do việc xây một vocabulary có thể lặp lại rất quan trọng: hai người có thể cảm nhận tương tự nhau, nhưng nếu một người gọi nó bằng một từ khác, giao tiếp trong chuỗi giá trị lập tức khó hơn.</p>" +

      "<h3>Vậy flavor wheel có phải công cụ chấm điểm?</h3>" +
      "<p><b>Không.</b> Đây là một nhầm lẫn rất quan trọng. Flavor wheel chủ yếu trả lời “trong ly có những đặc tính cảm quan nào?”; còn chấm điểm chất lượng trả lời một câu hỏi khác: “chất lượng của ly này được đánh giá thế nào?”. Trong nghiên cứu, các graders vừa sử dụng RATA để mô tả, vừa sử dụng CQI/UCDA cupping protocol để đánh giá chất lượng. Hai việc có liên quan, nhưng không phải một. Một descriptor xuất hiện trên wheel cũng <b>không tự động là điểm cộng</b>. Wheel trước hết là <b>bản đồ mô tả</b>, không phải bảng xếp hạng ngon – dở.</p>" +

      "<h3>Vòng tròn mới có “minh oan” cho Robusta không?</h3>" +
      "<p>Gu không dùng chữ đó. Nó hấp dẫn về truyền thông nhưng khoa học không cần một phiên tòa. Nghiên cứu không chứng minh “Robusta trước đây bị cả thế giới đối xử bất công”. Nó chứng minh một điều cụ thể và giá trị hơn: <b>Coffea canephora thiếu một công cụ mô tả cảm quan được xây dựng từ tập mẫu Canephora đa dạng về nguồn gốc, processing và chất lượng</b>. Nghiên cứu 2025 bắt đầu lấp khoảng trống đó. Thay vì nói “Robusta được minh oan”, Gu thích nói: <b>Robusta cuối cùng có thêm một ngôn ngữ được xây từ chính Robusta</b>.</p>" +

      "<h3>Fine Robusta có phải cà phê trên 80 điểm?</h3>" +
      "<p>Cần cẩn thận với câu này giống như Specialty Coffee. Fine Canephora/Robusta là một hệ thống chất lượng phát triển quanh Canephora chất lượng cao, với lịch sử đánh giá riêng của Coffee Quality Institute và R Grader. Nhưng flavor wheel 2025 <b>không phải giấy chứng nhận Fine Robusta</b>, và cũng không biến một mẫu thành Fine Robusta chỉ vì người thử tìm thấy nhiều descriptor. Vai trò của nó là giúp <b>nhận diện, mô tả, hiểu và lập bản đồ đặc tính cảm quan Canephora một cách chuẩn hóa hơn</b> — một nền tảng rất hữu ích cho quality improvement và specialty Canephora. Nhưng <b>wheel ≠ chứng nhận chất lượng</b>.</p>" +

      "<h3>Vòng tròn hương vị có làm Robusta ngon hơn không?</h3>" +
      "<p>Không. Một tấm bản đồ không làm vùng đất đẹp hơn; nó chỉ giúp chúng ta hiểu vùng đất. Chất lượng ly vẫn bắt đầu từ: <b>genetics</b> (giống/cây), <b>environment</b> (đất, khí hậu, nước, độ cao), <b>farming</b> (dinh dưỡng, quản lý cây, sâu bệnh), <b>harvest</b> (độ chín và cách thu hoạch), <b>post-harvest</b> (natural, washed, honey, fermentation, drying), <b>storage</b> (bảo quản), <b>roasting</b> (rang) và <b>brewing</b> (pha).</p>" +
      "<p>Nếu quả xanh bị thu hoạch lẫn nhiều, sơ chế lỗi, phơi sai, bảo quản ẩm rồi rang cháy, 103 descriptor không cứu được nó. <b>Flavor wheel không tạo ra chất lượng. Nó giúp chúng ta nhìn thấy và nói về chất lượng rõ hơn.</b></p>" +

      "<h3>Tại sao chuyện này quan trọng với Việt Nam?</h3>" +
      "<p>Bởi Việt Nam không phải khán giả trong câu chuyện Canephora — chúng ta là một trong những trung tâm Robusta lớn nhất thế giới. Trong nhiều thập kỷ, lợi thế của cà phê Việt Nam nằm rất mạnh ở sản lượng, năng suất, chuỗi cung ứng và khả năng cung cấp nguyên liệu quy mô lớn. Điều đó không xấu: commodity là một thị trường khổng lồ và có vai trò thật.</p>" +
      "<p>Nhưng khi mọi thứ được bán chủ yếu dưới dạng “Vietnam Robusta” thì rất nhiều thông tin phía sau hạt biến mất: vùng nào? farm nào? giống gì? độ cao? mùa nào? quả chín bao nhiêu? processing gì? sensory profile ra sao? Khi bắt đầu trả lời được những câu đó, hạt cà phê dần thoát khỏi trạng thái vô danh. Và khi có vocabulary đủ tốt để mô tả nó, thị trường có thêm cơ sở để phân biệt <b>lot này với lot kia</b>. Đó mới là chỗ flavor wheel có giá trị kinh tế.</p>" +

      "<h3>Với Lâm Đồng, câu chuyện còn gần hơn</h3>" +
      "<p>Lâm Đồng không chỉ là cái tên Gu ghép vào bài để SEO — <b>Lâm Đồng thực sự xuất hiện trong sample set của nghiên cứu</b>. Nhưng Gu muốn đi thêm một bước mà paper quốc tế không thể làm thay: từ Canephora Lâm Đồng đi xuống Lâm Hà, rồi Nam Ban, rồi farm, rồi lot. Càng đi sâu, danh tính của hạt càng rõ.</p>" +
      "<p>Một ngày nào đó, thay vì chỉ viết “đây là Robusta Việt Nam”, chúng ta có thể nói: <b>“đây là Robusta từ một vườn cụ thể ở Lâm Hà, mùa vụ này, độ cao này, sơ chế theo cách này, và qua nhiều lần cupping nó thường thể hiện những descriptor này.”</b> Đó mới là lúc terroir bắt đầu có dữ liệu đứng phía sau.</p>" +

      "<h3>103 từ mới không phải điều quan trọng nhất</h3>" +
      "<p>Điều quan trọng hơn là <b>cách chúng ta sử dụng chúng</b>. Một poster có thể treo lên tường; một infographic có thể được share vài nghìn lần. Nhưng nếu nó không quay ngược trở lại người trồng, quả chín, processing, lot, cupping, feedback, giá mua, thì nó vẫn chỉ là poster.</p>" +
      "<p>Vòng tròn hương vị thực sự có giá trị khi người sản xuất có thể hỏi “tôi thay đổi cách làm này thì ly thay đổi thế nào?”; nhà sơ chế hỏi “natural và washed của cùng nguyên liệu khác nhau ở đâu?”; nhà rang hỏi “profile rang nào giữ được đặc tính của lot?”; người mua hỏi “tại sao lot này đáng giá hơn lot kia?”; và người uống cuối cùng hiểu “à, Robusta không chỉ có một vị.”</p>" +

      "<h3>Robusta không cần trở thành Arabica</h3>" +
      "<p>Có lẽ đây là điều hay nhất mà nghiên cứu này gợi ra. Trong nhiều năm, cách khen một Robusta đôi khi nghe giống “Robusta này thơm như Arabica”. Nhưng nếu Canephora có genetics khác, sinh hóa khác và một thế giới cảm quan riêng, tại sao tiêu chuẩn cao nhất của nó phải là giống một loài khác?</p>" +
      "<p>Một Robusta tốt không cần xin lỗi vì body lớn, cocoa, roasted, spice, woody, fermented hay những nét umami riêng của nó. Câu hỏi đúng hơn không phải “Robusta này giống Arabica đến đâu?”, mà là <b>“Canephora này thể hiện tốt đến đâu những gì chính nó có thể trở thành?”</b> Đó là một thay đổi nhỏ trong câu chữ, nhưng là thay đổi rất lớn trong cách nhìn một hạt cà phê.</p>" +

      "<div class='callout'><b>Bản dễ đọc:</b> nếu bạn mới bắt đầu và chỉ muốn hiểu ý chính một cách nhẹ nhàng, đọc bản viết lại đơn giản của bài này: <a href='/kien-thuc/robusta-khong-chi-vi-dang'>Robusta không chỉ có vị đắng: năm 2025, nó có vòng tròn hương vị của riêng mình</a>.</div>",
    faq: [
      { q: "Vòng tròn hương vị Robusta 2025 là gì?", a: "Là một flavor wheel được phát triển riêng cho Coffea canephora dựa trên nghiên cứu khoa học công bố năm 2025. Nó tổ chức 103 descriptor thành ba tầng để hỗ trợ việc nhận diện, mô tả và lập bản đồ các đặc tính aroma/flavour của Canephora." },
      { q: "Ai phát triển vòng tròn này?", a: "Nghiên cứu do Fabiana M. Carvalho cùng Enrique A. Alves, Mateus M. Artêncio, Alvaro L. L. Cassago và Lucas L. Pereira thực hiện. Fabiana M. Carvalho là corresponding author." },
      { q: "Nghiên cứu được công bố ở đâu?", a: "Trên tạp chí Scientific Reports, volume 15, article 16643, ngày 13/5/2025." },
      { q: "Có phải đây là nghiên cứu của SCA, WCR hay CQI không?", a: "Không nên ghi như vậy. Paper có sử dụng CQI/UCDA cupping protocol và có những người tham gia là Q/R Grader, nhưng nhóm tác giả thuộc UNICAMP, EMBRAPA, University of São Paulo và IFES. Paper cũng nói đây là một non-funded project với sự hỗ trợ tự nguyện từ nhiều thành viên cộng đồng cà phê." },
      { q: "Có bao nhiêu mẫu được nghiên cứu?", a: "67 mẫu Coffea canephora từ 13 quốc gia." },
      { q: "Có bao nhiêu người thử nếm?", a: "49 professional coffee graders, trong đó 40 người là Q Grader và/hoặc R Grader." },
      { q: "103 là gì?", a: "103 là số descriptor được đưa vào graphic cuối cùng của flavor wheel sau quá trình thu thập, gộp và lọc thuật ngữ." },
      { q: "Có phải nghiên cứu chỉ tìm được 103 từ?", a: "Không. Các graders tạo/chọn 202 thuật ngữ; sau khi gộp còn 170. Những descriptor có average mean score từ 0,5 trở lên được đưa lên wheel cuối, còn 103." },
      { q: "103 descriptor có nghĩa một ly Robusta có 103 vị?", a: "Không. Đây là vocabulary tổng hợp từ toàn bộ tập mẫu. Một ly cụ thể chỉ thể hiện một phần trong số đó." },
      { q: "Nhóm hương vị nổi bật nhất là gì?", a: "Theo average mean score của Tier 1, thứ tự cao nhất là: Roasted → Sweet → Fruity → Cocoa." },
      { q: "Descriptor riêng lẻ nào có average mean score cao nhất?", a: "Caramel, với average mean score 21,4 trong dữ liệu nghiên cứu." },
      { q: "Có Umami trong Robusta không?", a: "Nghiên cứu có nhóm Umami và xếp tomato, fermented soy sauce/shoyu, coconut water và mushroom vào nhóm này. Các tác giả cho rằng chúng dường như là những descriptor đáng chú ý riêng của Canephora so với Arabica wheel, nhưng cũng nhấn mạnh cần nghiên cứu thêm về cơ sở của sự khác biệt." },
      { q: "Có nước dừa thật trong cà phê không?", a: "Không. “Coconut water” là descriptor cảm quan — một sự liên tưởng về mùi/vị — không phải thành phần được thêm vào cà phê." },
      { q: "Vòng tròn có “mít” không?", a: "Không trong bản 103 descriptor cuối cùng. Jackfruit xuất hiện trong danh sách 170 thuật ngữ nhưng average mean score chỉ 0,20, dưới ngưỡng 0,50 để xuất hiện trên graphic cuối." },
      { q: "Có sầu riêng và thanh long không?", a: "Không nên khẳng định chúng thuộc wheel 103 nếu không có dữ liệu gốc chứng minh. Một số bài thứ cấp trên Internet đang trộn các thuật ngữ từng được đề xuất với các descriptor thực sự xuất hiện trên wheel cuối." },
      { q: "Có hạt điều không?", a: "Cần đọc đúng dữ liệu. “Cashew (caju)” xuất hiện trong danh sách 170 nhưng có average mean score 0,10, nên riêng thuật ngữ đó không đạt ngưỡng đưa vào graphic cuối. Không nên nhìn một danh sách sơ bộ rồi gọi tất cả là “103 hương vị chính thức”." },
      { q: "Có mẫu Việt Nam không?", a: "Có." },
      { q: "Có mẫu Lâm Đồng không?", a: "Có. Paper ghi rõ mẫu Việt Nam từ Gia Lai và Lâm Đồng ở cupping session 1, và Đắk Lắk và Lâm Đồng ở session 2." },
      { q: "Có mẫu Nam Ban hoặc Lâm Hà không?", a: "Paper không ghi cụ thể đến mức đó. Vì vậy chưa thể nói Nam Ban/Lâm Hà có mẫu trong nghiên cứu." },
      { q: "Có thể nói Robusta Lâm Đồng có vị nước dừa hay umami vì Lâm Đồng có mẫu không?", a: "Không. Wheel được xây từ toàn bộ 67 mẫu của 13 quốc gia. Muốn gán descriptor cụ thể cho Lâm Đồng cần dữ liệu ở cấp mẫu tương ứng." },
      { q: "Flavor wheel có phải bảng chấm điểm không?", a: "Không. Wheel chủ yếu dùng để mô tả aroma/flavour. Trong nghiên cứu, việc đánh giá chất lượng được thực hiện song song bằng CQI/UCDA cupping protocol." },
      { q: "Một descriptor xuất hiện trên wheel có phải luôn là vị tốt?", a: "Không. Descriptive và hedonic/quality evaluation là hai việc khác nhau. Flavor wheel trước hết giúp gọi tên thứ được cảm nhận." },
      { q: "Vòng tròn mới có chứng minh Robusta ngon hơn Arabica không?", a: "Không. Nghiên cứu không nhằm chứng minh loài nào ngon hơn. Nó xây một công cụ mô tả phù hợp hơn cho Canephora." },
      { q: "Có đúng trước đây Robusta bị chấm oan bằng tiêu chuẩn Arabica không?", a: "Đó là cách nói quá mạnh. Điều paper thực sự chỉ ra là những positive sensory attributes của high-quality Canephora chưa được đại diện đầy đủ trong lexicon/flavor wheel trước đó, vì Robusta dùng để xây công cụ cũ là commercial Robusta." },
      { q: "Fine Robusta là gì?", a: "Hiểu đơn giản là Canephora/Robusta chất lượng cao được sản xuất và đánh giá với mục tiêu chất lượng cảm quan cao hơn commodity Robusta. Tuy nhiên, flavor wheel 2025 không phải giấy chứng nhận Fine Robusta và 103 descriptor không phải thang điểm Fine Robusta." },
      { q: "Natural, honey và washed có tạo ra hương vị cố định không?", a: "Không. Processing có thể ảnh hưởng mạnh đến profile nhưng không đảm bảo một hương vị cố định. Giống, nguyên liệu quả, môi trường, fermentation, drying, storage, roasting và brewing đều tham gia vào kết quả cuối." },
      { q: "Người bình thường có sử dụng wheel được không?", a: "Có. Hãy bắt đầu từ nhóm rộng như Sweet, Fruity, Cocoa hoặc Roasted, sau đó mới đi ra những descriptor cụ thể. Không cần cố tìm thật nhiều vị." },
      { q: "Nếu tôi không nếm được các descriptor đó thì sao?", a: "Hoàn toàn bình thường. Khả năng sensory phụ thuộc vào kinh nghiệm, reference đã từng ngửi/nếm, văn hóa và luyện tập. Ngay trong nghiên cứu, nhóm graders xuất khẩu và nhập khẩu cũng có những khác biệt về cách mô tả và đánh giá." },
      { q: "Tại sao nghiên cứu này quan trọng với Việt Nam?", a: "Vì Việt Nam là một quốc gia sản xuất Canephora rất lớn và chính các mẫu Việt Nam — trong đó có Lâm Đồng — đã tham gia tập mẫu dùng để phát triển wheel. Quan trọng hơn, một vocabulary tốt hơn tạo điều kiện để Canephora được phân biệt theo chất lượng, origin, processing và sensory profile thay vì chỉ được nhìn như một nguyên liệu commodity đồng nhất." },
      { q: "Nó có ý nghĩa gì với Nam Ban, Lâm Hà?", a: "Chưa phải câu trả lời về hương vị Nam Ban. Nó cho chúng ta một bộ câu hỏi và một công cụ để bắt đầu tìm câu trả lời. Việc đáng làm tiếp theo là lấy mẫu thật quanh Lâm Hà, cupping có kiểm soát và xây dữ liệu cảm quan theo từng farm, lot, processing và mùa vụ. Nếu làm đủ lâu, chúng ta có thể trả lời bằng dữ liệu: Robusta Nam Ban thực sự có những gì?" }
    ],
    links: [
      { label: "Bản đơn giản: Robusta không chỉ có vị đắng", href: "/kien-thuc/robusta-khong-chi-vi-dang" },
      { label: "Vòng tròn hương vị (SCA) là gì?", href: "/kien-thuc/vong-tron-huong-vi" }
    ]
  },
  {
    id: "robusta-khong-chi-vi-dang",
    anh: "assets/img/robusta-wheel-vi.webp",
    tag: "Kiến thức",
    docPhut: 7, mucDo: "Người mới",
    tieuDe: "Robusta không chỉ có vị đắng: năm 2025, nó có vòng tròn hương vị của riêng mình",
    dek: "Phần lớn chúng ta biết Robusta qua vị đắng, mạnh. Nhưng năm 2025, khoa học đã cho Coffea canephora một vòng tròn hương vị riêng — đây là bản viết lại đơn giản, ai đọc cũng hiểu.",
    than:
      "<p>Nếu trước giờ bạn nghĩ cà phê Robusta chỉ có vị đắng, mạnh và nhiều caffeine thì cũng bình thường. Phần lớn chúng ta biết Robusta theo cách đó. Arabica thường được nói là thơm, có vị hoa, trái cây, chua thanh và tinh tế; còn Robusta thì đậm, đắng, rẻ hơn và thường dùng để pha blend hoặc làm cà phê hòa tan.</p>" +
      "<p>Nhưng Robusta thực ra có nhiều hương vị hơn thế. Vấn đề là trong một thời gian dài, thế giới cà phê chưa có một bộ từ đủ tốt để mô tả riêng những gì có trong Robusta chất lượng cao. Đến năm 2025, chuyện đó bắt đầu thay đổi.</p>" +

      "<h3>Robusta có vòng tròn hương vị riêng</h3>" +
      "<p>Tháng 5/2025, một nhóm nhà khoa học do Fabiana M. Carvalho và các cộng sự thực hiện đã công bố nghiên cứu trên tạp chí Scientific Reports. Họ xây dựng một <b>vòng tròn hương vị dành riêng cho Coffea canephora</b>, loài cà phê mà chúng ta thường gọi là Robusta.</p>" +
      "<figure><img src='/assets/img/robusta-wheel-vi.webp' alt='Vòng tròn hương vị Robusta — bản tiếng Việt' loading='lazy'><figcaption>Vòng tròn hương vị Robusta (bản tiếng Việt) — Gu Cà Phê.</figcaption></figure>" +
      "<p>Vòng tròn hương vị nghe có vẻ chuyên môn, nhưng thật ra rất dễ hiểu. Khi uống cà phê, đôi khi bạn thấy nó có mùi giống cacao, caramel, trái cây hay một thứ gì đó rất quen nhưng không biết gọi tên. Vòng tròn hương vị giống như một <b>tấm bản đồ giúp chúng ta tìm từ để gọi tên những gì mình đang ngửi và nếm được</b>.</p>" +
      "<p>Ví dụ bạn cảm thấy ly cà phê có gì đó giống trái cây. Bạn bắt đầu ở nhóm “trái cây”, rồi đi dần ra ngoài để tìm xem nó gần với loại trái cây nào hơn. Người mới uống cà phê dùng được, người rang cà phê dùng được, người thử nếm chuyên nghiệp cũng dùng được. Khác nhau chủ yếu ở mức độ luyện tập.</p>" +

      "<h3>Tại sao Robusta lại cần một vòng tròn riêng?</h3>" +
      "<p>Arabica và Robusta đều là cà phê nhưng không phải cùng một loài. Chúng khác nhau về di truyền, cây, điều kiện sinh trưởng, thành phần hóa học và cuối cùng là hương vị trong ly.</p>" +
      "<p>Thế giới specialty coffee trước đây đã có một vòng tròn hương vị rất nổi tiếng. Nhưng dữ liệu dùng để xây những công cụ cảm quan trước đó <b>chưa thể hiện đầy đủ thế giới hương vị của Canephora chất lượng cao</b>. Hiểu đơn giản giống như chúng ta có một cuốn từ điển rất tốt, nhưng cuốn từ điển ấy thiếu một số từ cần thiết để kể hết câu chuyện của Robusta.</p>" +
      "<p>Vì vậy nghiên cứu năm 2025 không nhằm chứng minh rằng “Robusta ngon hơn Arabica”, cũng không phải để nói trước đây Robusta “bị chấm oan”. Điều quan trọng hơn là: <b>Robusta bắt đầu có một bộ ngôn ngữ được xây từ chính Robusta để mô tả chính nó.</b></p>" +

      "<h3>Các nhà khoa học đã làm thế nào?</h3>" +
      "<p>Họ không ngồi nghĩ ra 103 mùi vị rồi vẽ thành một cái vòng. Nghiên cứu sử dụng <b>67 mẫu Coffea canephora đến từ 13 quốc gia</b>, có cả cà phê chất lượng cao lẫn cà phê thương mại và nhiều cách sơ chế khác nhau. Sau đó <b>49 chuyên gia thử nếm cà phê</b> tham gia đánh giá các mẫu.</p>" +
      "<p>Từ hàng trăm từ mô tả ban đầu, nhóm nghiên cứu lọc và sắp xếp lại thành <b>103 mô tả hương vị</b> xuất hiện trên vòng tròn cuối cùng. Con số 103 cần hiểu cho đúng: nó không có nghĩa <b>một ly Robusta có 103 vị</b>. Nó giống như một tấm bản đồ có 103 địa điểm — một ly cà phê cụ thể chỉ nằm ở một vài nơi trên tấm bản đồ đó.</p>" +

      "<h3>Điều thú vị nhất: Robusta không chỉ có “đắng”</h3>" +
      "<p>Khi các nhà nghiên cứu tổng hợp kết quả, những nhóm hương vị nổi bật nhất lần lượt là: <b>Rang → Ngọt → Trái cây → Cacao</b>.</p>" +
      "<p>Chỉ riêng kết quả này đã cho chúng ta một cách nhìn khác về Robusta. Người bình thường thường nghĩ tới Robusta bằng một chữ: <b>đắng</b>. Nhưng khi những mẫu Canephora khác nhau được thử nếm và mô tả kỹ hơn, người ta còn tìm thấy một thế giới gồm vị ngọt, trái cây, cacao, caramel, gia vị, gỗ và nhiều nhóm hương khác. Trong các mô tả riêng lẻ của nghiên cứu, <b>caramel là một descriptor nổi bật</b>.</p>" +
      "<p>Nghiên cứu còn ghi nhận một nhóm khá lạ với người mới uống cà phê: <b>umami</b>, với những liên tưởng như cà chua, nước tương lên men, nước dừa và nấm. Đọc đến đây nhiều người sẽ hỏi ngay: “ủa, trong cà phê có nước dừa với nước tương thật à?” Không.</p>" +

      "<h3>“Vị cacao”, “caramel” hay “nước dừa” nghĩa là gì?</h3>" +
      "<p>Khi người ta nói một ly cà phê có hương cacao, không có nghĩa người rang bỏ cacao vào. Nói có hương caramel cũng không có nghĩa hạt được tẩm caramel. Đó là <b>liên tưởng của mùi và vị</b>.</p>" +
      "<p>Ví dụ bạn ngửi một ly cà phê và mùi của nó làm não bạn nhớ đến caramel; người thử nếm sẽ dùng từ “caramel” để mô tả cảm giác đó. Cũng giống như khi chúng ta ngửi một loại nước hoa và nói “có mùi gỗ” hay “có mùi hoa” — trong chai nước hoa không nhất thiết có một miếng gỗ hay một bông hoa. Cà phê cũng vậy.</p>" +
      "<p>Đây cũng là lý do người đã từng ăn, uống và ngửi nhiều thứ thường có vốn từ cảm quan rộng hơn: não của họ có một “thư viện mùi vị” lớn hơn để so sánh.</p>" +

      "<h3>Vậy mít, sầu riêng có nằm trong vòng tròn Robusta không?</h3>" +
      "<p>Có khá nhiều bài trên Internet nói vòng tròn mới có mít, sầu riêng, thanh long và nhiều loại trái cây nhiệt đới khác. Nhưng cần phân biệt giữa <b>những từ từng xuất hiện trong quá trình nghiên cứu</b> và <b>103 từ thực sự được chọn vào vòng tròn cuối cùng</b>.</p>" +
      "<p>Ví dụ, <b>mít có xuất hiện trong danh sách từ ban đầu</b>, nhưng điểm của nó không đủ ngưỡng để được đưa vào vòng tròn 103 descriptor cuối cùng. Vì vậy nói “mít là một trong 103 hương vị trên vòng tròn Robusta 2025” là không chính xác. Gu chọn cách đơn giản: cái gì paper nói thì nói; cái gì paper chưa chứng minh thì không thêm cho bài nghe hấp dẫn hơn.</p>" +

      "<h3>Việt Nam có mặt trong nghiên cứu này không?</h3>" +
      "<p><b>Có. Và đây là phần rất đáng chú ý.</b> Trong giai đoạn đầu của nghiên cứu có các mẫu Việt Nam từ <b>Gia Lai và Lâm Đồng</b>. Ở giai đoạn tiếp theo lại có các mẫu từ <b>Đắk Lắk và Lâm Đồng</b>. Như vậy có thể nói chắc chắn rằng <b>cà phê Canephora từ Lâm Đồng đã tham gia vào tập mẫu dùng để phát triển và kiểm tra vòng tròn hương vị này</b>.</p>" +
      "<p>Nhưng phải dừng đúng ở đó. Nghiên cứu ghi “Lâm Đồng”, không ghi Nam Ban hay Lâm Hà; vì vậy chúng ta chưa thể nói Robusta Nam Ban đã được đưa vào nghiên cứu. Cũng không thể thấy trên vòng tròn có “nước dừa” rồi kết luận Robusta Lâm Đồng có vị nước dừa — 103 mô tả được tổng hợp từ <b>67 mẫu của 13 quốc gia</b>, chứ không phải riêng Lâm Đồng.</p>" +

      "<h3>Vậy Robusta Nam Ban có vị gì?</h3>" +
      "<p>Câu trả lời hiện nay rất đơn giản: <b>chúng ta chưa biết đủ để nói</b>. Và với Gu, đây lại là phần thú vị nhất.</p>" +
      "<p>Thay vì lấy một nghiên cứu quốc tế rồi cố gắn mọi hương vị trong đó vào Nam Ban, chúng ta có thể làm ngược lại: <b>đem Robusta Nam Ban ra nếm và tìm xem chính nó nằm ở đâu trên tấm bản đồ 103 hương vị này</b>. Lấy cà phê từ nhiều vườn quanh Nam Ban, Lâm Hà; lấy cả natural, honey, washed nếu có; rang mẫu theo cùng một cách, pha theo cùng một chuẩn rồi thử nếm nhiều lần; ghi lại từng mùi vị, từng vùng, từng mùa vụ.</p>" +
      "<p>Làm đủ lâu, chúng ta có thể bắt đầu trả lời những câu rất cụ thể: Robusta Nam Ban thường có nhóm hương gì? Vườn này khác vườn kia thế nào? Natural khác washed ra sao? Mùa năm nay khác mùa năm trước ở đâu? Khi ấy chúng ta mới có một <b>bản đồ hương vị Robusta của chính Lâm Hà</b>, dựa trên cà phê thật của vùng chứ không phải suy đoán từ Internet.</p>" +

      "<h3>Vòng tròn hương vị có làm cà phê ngon hơn không?</h3>" +
      "<p>Không. Nó chỉ giúp chúng ta <b>nhìn rõ hơn thứ đang có trong hạt</b>. Muốn có cà phê ngon, mọi chuyện vẫn bắt đầu từ ngoài vườn: giống cây, đất, khí hậu, cách chăm sóc, quả được hái chín tới đâu, cách sơ chế, lên men, phơi và bảo quản. Sau đó mới tới rang và pha.</p>" +
      "<p>Một quả cà phê hái xanh, sơ chế lỗi, phơi ẩm rồi rang cháy sẽ không trở thành cà phê ngon chỉ vì chúng ta có một vòng tròn 103 hương vị. Nói đơn giản: <b>flavor wheel không tạo ra chất lượng — nó giúp chúng ta gọi tên chất lượng.</b></p>" +

      "<h3>Điều quan trọng nhất của nghiên cứu này là gì?</h3>" +
      "<p>Không phải con số 103, cũng không phải tìm được một vài hương vị nghe lạ. Điều đáng chú ý nhất là cách chúng ta bắt đầu nhìn Robusta khác đi.</p>" +
      "<p>Robusta không cần phải giống Arabica mới được xem là ngon. Nếu hai loài cà phê khác nhau về cây, di truyền, hóa học và hương vị, thì một Robusta tốt nên được đánh giá dựa trên <b>những gì một Robusta tốt có thể trở thành</b>, chứ không phải dựa vào việc nó giống Arabica đến mức nào.</p>" +
      "<p>Năm 2025, khoa học cho Canephora một bộ từ rõ hơn để kể câu chuyện của chính nó. Còn với Gu, câu hỏi tiếp theo gần hơn nhiều: <b>trong 103 từ ấy, Robusta của Nam Ban sẽ chọn những từ nào?</b> Câu đó không thể tìm trên Google — phải uống mới biết.</p>" +

      "<div class='callout'><b>Muốn đọc kỹ hơn?</b> Bản đầy đủ của bài này có tên nghiên cứu, số liệu và cách Gu kiểm chứng từng chi tiết: <a href='/kien-thuc/vong-tron-huong-vi-robusta-2025'>Robusta có 103 cách để nói về hương vị: Vòng tròn hương vị Canephora 2025</a>.</div>",
    faq: [
      { q: "Robusta có phải chỉ có vị đắng không?", a: "Không. Đắng là một phần dễ nhận thấy của Robusta, nhưng nghiên cứu 2025 cho thấy Canephora có phổ cảm quan rộng hơn nhiều. Những nhóm nổi bật trong tập mẫu nghiên cứu gồm rang, ngọt, trái cây và cacao." },
      { q: "Vòng tròn hương vị Robusta là gì?", a: "Là một bản đồ giúp gọi tên những mùi và vị người ta cảm nhận được khi thử Coffea canephora. Vòng tròn công bố năm 2025 có 103 descriptor được sắp xếp thành các nhóm từ rộng đến cụ thể." },
      { q: "103 hương vị có nghĩa một ly Robusta có 103 vị không?", a: "Không. 103 là tổng số descriptor trên vòng tròn. Một ly cà phê cụ thể chỉ có thể thể hiện một phần trong số đó." },
      { q: "Ai làm vòng tròn hương vị Robusta 2025?", a: "Nó được phát triển từ nghiên cứu của Fabiana M. Carvalho và các cộng sự, công bố trên tạp chí khoa học Scientific Reports vào tháng 5/2025." },
      { q: "Họ nghiên cứu bao nhiêu cà phê?", a: "67 mẫu Coffea canephora từ 13 quốc gia, được 49 chuyên gia thử nếm chuyên nghiệp đánh giá." },
      { q: "Việt Nam có trong nghiên cứu không?", a: "Có. Nghiên cứu có các mẫu từ Việt Nam, trong đó bảng dữ liệu ghi Gia Lai, Đắk Lắk và Lâm Đồng ở các giai đoạn khác nhau." },
      { q: "Lâm Đồng có mẫu trong nghiên cứu không?", a: "Có. Lâm Đồng xuất hiện ở cả giai đoạn phát triển và giai đoạn xác nhận của nghiên cứu." },
      { q: "Nam Ban hoặc Lâm Hà có mẫu không?", a: "Chưa có bằng chứng trong paper. Nghiên cứu chỉ ghi Lâm Đồng, không ghi cụ thể Nam Ban hay Lâm Hà." },
      { q: "Có thể nói Robusta Lâm Đồng có vị nước dừa không?", a: "Chưa thể. Nước dừa là một descriptor trong nghiên cứu, nhưng vòng tròn được tổng hợp từ nhiều mẫu của 13 quốc gia. Không thể lấy một descriptor trên vòng tròn rồi tự gán cho Lâm Đồng." },
      { q: "Trong cà phê có thật sự có cacao, caramel hay nước dừa không?", a: "Thông thường không. Đó là những từ dùng để mô tả mùi và vị làm người uống liên tưởng đến cacao, caramel hay nước dừa." },
      { q: "Mít có nằm trong 103 descriptor không?", a: "Không. Jackfruit xuất hiện trong danh sách thuật ngữ trong quá trình nghiên cứu nhưng không đạt ngưỡng để xuất hiện trên vòng tròn 103 descriptor cuối cùng." },
      { q: "Vòng tròn này có dùng để chấm cà phê ngon hay dở không?", a: "Không trực tiếp. Nó chủ yếu giúp mô tả cà phê có mùi vị gì. Đánh giá chất lượng là một việc khác." },
      { q: "Vòng tròn hương vị có làm Robusta thành Specialty hay Fine Robusta không?", a: "Không. Một flavor wheel là công cụ mô tả cảm quan, không phải giấy chứng nhận chất lượng." },
      { q: "Robusta và Arabica loại nào ngon hơn?", a: "Không có câu trả lời chung. Chúng là hai loại cà phê khác nhau với đặc tính khác nhau. Một Robusta tốt không cần phải giống Arabica mới được xem là tốt." },
      { q: "Người bình thường có dùng vòng tròn hương vị được không?", a: "Có. Không cần biết chuyên môn. Khi uống, chỉ cần bắt đầu bằng câu hỏi rất đơn giản: ngoài đắng ra, ly cà phê này còn làm mình nhớ đến mùi hay vị gì?" },
      { q: "Vòng tròn này có ý nghĩa gì với Nam Ban?", a: "Nó chưa cho chúng ta biết Robusta Nam Ban có vị gì. Nhưng nó cho chúng ta một công cụ để bắt đầu tìm câu trả lời bằng cách lấy cà phê thật từ các vườn quanh Nam Ban, thử nếm có kiểm soát và ghi lại dữ liệu qua nhiều mùa vụ." }
    ],
    links: [
      { label: "Bản đầy đủ có nguồn nghiên cứu", href: "/kien-thuc/vong-tron-huong-vi-robusta-2025" },
      { label: "Vòng tròn hương vị (SCA) là gì?", href: "/kien-thuc/vong-tron-huong-vi" }
    ]
  },
  {
    id: "natural-washed",
    anh: "assets/img/art-natural-drying.jpg",
    tag: "Sơ chế",
    docPhut: 2, mucDo: "Người mới",
    tieuDe: "Natural hay Washed — vị khác nhau chỗ nào?",
    dek: "Cùng một hạt, hai cách sơ chế cho hai ly hoàn toàn khác. Chọn sai, bạn trách nhầm hạt.",
    than:
      "<p><b>Washed (sơ chế ướt)</b> tách sạch lớp thịt quả trước khi phơi hạt. Ly cà phê <b>sạch, sáng, rõ nét</b> — bạn cảm được đúng chất của giống và vùng đất, chua thanh như trái cây tươi. Đa số specialty rang sáng đi theo hướng này.</p>" +
      "<p><b>Natural (sơ chế khô)</b> phơi nguyên cả quả, để hạt ngâm trong lớp thịt ngọt nhiều tuần. Kết quả: <b>ngọt đậm, đầy miệng, thiên trái cây chín</b> — dâu, mận, đôi khi hơi lên men như rượu vang. Bù lại, vị kém sạch và mỗi mẻ dễ lệch nhau hơn.</p>" +
      "<p><b>Chọn thế nào?</b> Thích trong trẻo, tinh tế → Washed. Thích ngọt bùng nổ, trái cây rõ → Natural. Trường <i>Sơ chế</i> ở mỗi sản phẩm cho bạn biết ngay mình sắp uống kiểu nào.</p>",
    faq: [
      { q: "Natural khác Washed ở điểm nào?", a: "Washed tách sạch thịt quả trước khi phơi nên vị sạch, sáng, rõ nét. Natural phơi nguyên quả nên ngọt đậm, đầy miệng, thiên trái cây chín. Cùng một hạt, hai cách sơ chế cho hai ly khác hẳn." },
      { q: "Cà phê Natural có ngọt hơn Washed không?", a: "Thường là có. Vì phơi nguyên quả, hạt Natural ngấm nhiều đường từ lớp thịt hơn nên cảm giác ngọt đậm và thiên trái cây chín rõ hơn Washed." },
      { q: "Natural hợp pha gì?", a: "Natural body dày, ngọt đậm nên hợp cả phin lẫn pour over. Washed sạch và sáng thì tôn vị nhất khi pha V60 / pour over." }
    ],
    links: [
      { label: "Xem các gói đã thử", href: "/ca-phe" },
      { label: "Vị theo từng vùng trồng", href: "/vung-trong" }
    ]
  },
  {
    id: "rang-sang-dam",
    anh: "assets/img/art-2.jpg",
    tag: "Độ rang",
    docPhut: 2, mucDo: "Người mới",
    tieuDe: "Rang sáng hay rang đậm — chọn theo cách pha",
    dek: "Độ rang quyết định ‘ngon hay dở’ nhiều hơn cả giống hạt. Quen phin mà mua nhầm rang sáng là dễ chê oan.",
    than:
      "<p><b>Rang sáng (Light)</b> giữ độ chua và hương hoa quả của hạt. Tuyệt vời với <b>V60 / pour over</b>, nhưng <b>pha phin dễ chua gắt</b> vì phin ngâm lâu, chiết ra nhiều axit.</p>" +
      "<p><b>Rang đậm (Dark)</b> đốt bớt axit, đổi lại <b>đậm đầy miệng, vị chocolate, đắng rõ</b>. Hợp phin truyền thống và espresso, uống với sữa vẫn ‘gồng’ được vị.</p>" +
      "<p><b>Quy tắc nhanh:</b> Phin → chọn Medium đến Dark. V60 / pour over → chọn Light đến Medium. Cột <i>Rang</i> và <i>Hợp</i> ở mỗi sản phẩm đã ghi sẵn để bạn khỏi đoán.</p>",
    faq: [
      { q: "Pha phin nên chọn rang sáng hay rang đậm?", a: "Chọn Medium đến Dark. Rang sáng ngâm lâu trong phin dễ chua gắt; rang đậm cho body dày, vị chocolate, hợp gu phin truyền thống hơn." },
      { q: "Rang sáng có phải chưa chín không?", a: "Không. Rang sáng (Light) là mức rang chủ đích để giữ độ chua và hương hoa quả của hạt — không phải rang thiếu. Nó chỉ hợp pha pour over hơn pha phin." },
      { q: "Rang đậm có ít caffeine hơn không?", a: "Chênh lệch rất nhỏ, gần như không đáng kể. Cảm giác 'mạnh' của rang đậm đến từ vị đắng và body, không phải từ lượng caffeine cao hơn." }
    ],
    links: [
      { label: "Gói hợp phin (body dày) — vùng Nam Ban", href: "/vung-trong/nam-ban" },
      { label: "Gói hợp V60 (chua sáng) — vùng Cầu Đất", href: "/vung-trong/cau-dat" }
    ]
  },
  {
    id: "co-xay",
    anh: "assets/img/products/beans-tin.jpg",
    tag: "Cỡ xay",
    docPhut: 2, mucDo: "Người mới",
    tieuDe: "Cỡ xay cà phê — chọn theo cách pha",
    dek: "Xay sai cỡ thì hạt ngon vẫn ra ly dở. Mỗi cách pha cần một cỡ xay riêng.",
    than:
      "<p>Cùng một gói cà phê, xay sai cỡ là ra ly khác hẳn. <b>Cỡ xay quyết định tốc độ nước chảy qua bột</b>: xay quá mịn thì nước chảy chậm, chiết quá nhiều — vị đắng gắt; xay quá thô thì nước chảy nhanh, chiết chưa tới — vị loãng và chua.</p>" +
      "<p><b>Quy tắc chung:</b> cách pha càng nhanh thì xay càng mịn. Espresso (pha máy) chỉ vài chục giây → xay <b>mịn</b>. Phin và Moka pot lâu hơn → <b>mịn vừa</b>. Pour over / V60 → cỡ <b>thường</b>. Cold brew ngâm nhiều giờ → xay <b>thô</b>.</p>" +
      "<p>Nếu mua hạt về tự xay, chỉnh cối theo bảng dưới rồi nếm và tinh chỉnh: <b>đắng gắt thì xay thô hơn, chua loãng thì xay mịn hơn</b>.</p>",
    faq: [
      { q: "Pha phin nên xay cỡ nào?", a: "Xay mịn vừa — cỡ như cát mịn. Mịn quá thì phin chảy quá chậm, dễ đắng; thô quá thì nước loãng, nhạt." },
      { q: "Pha máy (espresso) xay mịn hay thô?", a: "Xay mịn. Espresso chiết rất nhanh dưới áp suất nên cần bột mịn để đủ vị; xay thô sẽ ra chua và loãng." },
      { q: "Pha V60 nên xay cỡ nào?", a: "Cỡ thường (medium) — như đường cát. Đây là điểm cân bằng cho pour over; đắng thì xay thô hơn, chua loãng thì xay mịn hơn." }
    ],
    links: [
      { label: "Cách Gu pha khi test", href: "/cach-test" },
      { label: "Xem các gói đã thử", href: "/ca-phe" }
    ]
  },
  {
    id: "cong-thuc-pha",
    anh: "assets/img/espresso-pull.jpg",
    tag: "Pha chuẩn",
    docPhut: 2, mucDo: "Thực hành",
    tieuDe: "Công thức pha chuẩn theo cách pha",
    dek: "Cùng một hạt, sai tỉ lệ hay nhiệt độ là hỏng. Đây là công thức nền để bắt đầu, rồi tinh chỉnh theo gu.",
    than:
      "<p>Không có con số nào đúng tuyệt đối, nhưng có <b>điểm khởi đầu chuẩn</b> cho từng cách pha. Pha xong thấy <b>đắng gắt → giảm cà phê hoặc hạ nhiệt độ</b>; thấy <b>chua loãng → tăng cà phê, xay mịn hơn hoặc tăng nhiệt</b>.</p>" +
      "<p>Bảng dưới là công thức nền Gu dùng khi thử. Tỉ lệ ghi theo dạng <b>cà phê : nước</b> — ví dụ 1:15 nghĩa là 1g cà phê cho 15ml nước.</p>",
    faq: [
      { q: "Tỉ lệ 1:15 nghĩa là gì?", a: "1g cà phê cho 15ml nước. Ví dụ 16g cà phê thì dùng khoảng 240ml nước. Tỉ lệ càng nhỏ (1:12) thì càng đậm, càng lớn (1:17) thì càng nhạt." },
      { q: "Nước pha cà phê nên bao nhiêu độ?", a: "Khoảng 90–93°C cho phần lớn cách pha. Nóng quá (sôi 100°C) dễ ra đắng gắt; nguội quá thì chiết chưa tới, chua và nhạt." },
      { q: "Pha phin theo tỉ lệ nào?", a: "Khoảng 1:4 — đậm hơn nhiều cách pha khác vì đây là kiểu pha đặc truyền thống. Ví dụ 20g cà phê cho ~80ml nước." }
    ],
    links: [
      { label: "Chọn cỡ xay theo cách pha", href: "/kien-thuc/co-xay" },
      { label: "Xem các gói đã thử", href: "/ca-phe" }
    ]
  },
  {
    id: "do-tuoi",
    anh: "assets/img/products/beans-tin.jpg",
    tag: "Độ tươi",
    docPhut: 2, mucDo: "Thực hành",
    tieuDe: "Cà phê ngon nhất khi nào? Đọc ngày rang",
    dek: "Cà phê vừa rang xong chưa chắc ngon nhất. Có một “tuần vàng” để thưởng thức.",
    than:
      "<p>Hạt cà phê rang xong vẫn <b>nhả khí CO₂</b> trong nhiều ngày (gọi là <i>degas</i>). Pha ngay lúc còn quá nhiều khí thì nước khó thấm đều, vị chưa ổn định. Vì vậy hãy nhìn <b>ngày rang</b> trên bao, đừng chỉ nhìn hạn dùng.</p>" +
      "<p>Bảo quản nơi khô mát, tránh nắng và không khí; xay tới đâu pha tới đó. Túi có van một chiều và ghi ngày rang là dấu hiệu nhà rang làm nghiêm túc.</p>",
    faq: [
      { q: "Cà phê rang xong bao lâu thì uống ngon nhất?", a: "Khoảng 7–45 ngày sau ngày rang — gọi là 'tuần vàng'. Trước đó hạt còn nhả khí, sau đó hương vị nhạt dần." },
      { q: "Cà phê để lâu có hỏng không?", a: "Sau ~45 ngày vẫn uống được nếu bảo quản kín, khô mát — chỉ kém tươi và thơm hơn. Đừng để nơi nóng, ẩm hay nắng chiếu." },
      { q: "Nên nhìn ngày rang hay hạn dùng?", a: "Ngày rang. Hạn dùng thường rất xa, còn chất lượng vị phụ thuộc thời gian kể từ ngày rang." }
    ],
    links: [
      { label: "Phương pháp đánh giá của Gu", href: "/cach-test" },
      { label: "Xem các gói đã thử", href: "/ca-phe" }
    ]
  },
  {
    id: "vi-sao-specialty-dat",
    anh: "assets/img/art-cherry-hand.jpg",
    tag: "Đáng tiền không?",
    docPhut: 3, mucDo: "Người mới",
    tieuDe: "Specialty đắt hơn — bạn trả tiền cho điều gì?",
    dek: "Một gói 250g specialty có thể đắt gấp 3–4 lần cà phê phổ thông. Đáng hay không tuỳ cách bạn uống.",
    than:
      "<p><b>1. Điểm số thật.</b> Specialty là hạt đạt từ 80/100 theo thang SCA — được chấm mù bởi bên thứ ba, không phải nhà bán tự phong.</p>" +
      "<p><b>2. Truy xuất nguồn gốc.</b> Bạn biết vùng trồng, giống, cách sơ chế — không phải ‘cà phê nguyên chất’ chung chung.</p>" +
      "<p><b>3. Hái chọn quả chín.</b> Chỉ hái quả chín đỏ thay vì tuốt cả cành xanh–chín làm tăng chi phí nhân công, nhưng đó là gốc rễ của vị ngọt sạch.</p>" +
      "<p><b>Có đáng không?</b> Nếu bạn pha máy/pour over và thật sự để ý vị — đáng. Nếu pha phin đậm uống với sữa mỗi sáng, một gói rang mộc giá mềm có khi hợp hơn. Chúng tôi không ép — chỉ tính giúp bạn <b>giá/100g</b> để so cho sòng phẳng.</p>",
    faq: [
      { q: "Cà phê specialty là gì?", a: "Là cà phê đạt từ 80/100 điểm theo thang SCA, truy xuất được vùng trồng, giống và cách sơ chế. Nó nói về chất lượng và minh bạch, không đồng nghĩa với 'hợp khẩu vị mọi người'." },
      { q: "Vì sao cà phê specialty đắt hơn?", a: "Vì hái chọn quả chín, sơ chế và rang có kiểm soát, truy xuất nguồn gốc và đạt điểm cupping thật. Chi phí nhân công và kiểm soát chất lượng cao hơn cà phê phổ thông." },
      { q: "Người pha phin uống sữa có nên mua specialty không?", a: "Không bắt buộc. Nếu bạn pha phin đậm uống với sữa mỗi sáng, một gói rang mộc giá mềm có khi hợp hơn. Specialty đáng tiền nhất khi bạn pha pour over/máy và thật sự để ý vị." }
    ],
    links: [
      { label: "So giá/100g các gói đã thử", href: "/ca-phe" },
      { label: "Để Gu chọn theo gu của bạn", href: "/#pick" }
    ]
  },
  {
    id: "ca-phe-nam-ban-nha-nao",
    anh: "assets/img/art-1.jpg",
    tag: "So sánh",
    docPhut: 4, mucDo: "Chọn mua",
    tieuDe: "Nên mua cà phê Nam Ban của nhà nào?",
    dek: "Bùi, Tám Trình hay Dehavi — ba nhà mạnh nhất Nam Ban, mỗi nhà một thế mạnh. Gu mua thật, pha mù, chấm điểm để bạn chọn đúng gói cho túi tiền của mình.",
    than:
      "<p>Nam Ban (Lâm Hà, Lâm Đồng) có ba nhà cà phê đáng chú ý nhất: <b>Bùi</b>, <b>Tám Trình</b> và <b>Dehavi</b>. Cả ba đều tự nói mình ngon — vì họ là người bán. Trang này khác: chúng tôi không bán cà phê của mình, mà mua của cả ba, pha mù, chấm theo cùng một thang.</p>" +
      "<p><b>Chọn nhanh:</b> Mới uống, muốn Arabica dễ uống → <b>Dehavi Yellow Bourbon Cầu Đất (175k)</b>. Muốn ngon chuẩn giải quốc tế → <b>Bùi Fine Robusta Nam Ban (179k)</b>, dòng đạt Top 14 Thế giới 2024. Mở quán hoặc mua sỉ → <b>Tám Trình</b>, 30 năm, mạnh nhân xanh.</p>" +
      "<p><b>① Bùi</b> (nông trại Bui Origin, Mê Linh): chuyên nghiệp và thành tích quốc tế nhất. Fine Robusta Nam Ban Top 14 Thế giới 2024, xưởng 5 tấn/ngày, chứng nhận FDA/HACCP/ISO 22000, xuất khẩu 12+ nước. Hợp người muốn trải nghiệm đặc sản đỉnh cao. Giá: Fine Robusta Nam Ban 179k, Arabica Cầu Đất 189k.</p>" +
      "<p><b>② Tám Trình</b> (Gia Lâm): lâu đời nhất, 30 năm, mạnh sản xuất, xuất khẩu và du lịch trải nghiệm. Shop mạnh mảng nhân xanh và sỉ. Hợp người mở quán, mua sỉ. Giá lẻ: coldbrew 100–280k, Arabica blend 150–280k.</p>" +
      "<p><b>③ Dehavi</b> (Đông Anh, Nam Ban): mạnh dòng Arabica rang mộc dễ uống, nhiều mức giá dễ tiếp cận. Chứng nhận OCOP 4 sao, ISO 22000, FDA. Dòng chủ lực: Yellow Bourbon Cầu Đất 175k; ngoài ra có Arabica Lạc Dương 130k, Moka 230k.</p>" +
      "<p><b>Cam kết:</b> Chúng tôi không nhận tài trợ để viết bài này. Điểm số cập nhật sau khi nếm mù từng gói — ngon thật chấm cao thật, có điểm yếu nói thẳng. Chưa uống thì chúng tôi không chấm.</p>",
    faq: [
      { q: "Cà phê Nam Ban nên mua nhà nào?", a: "Tuỳ nhu cầu: mới uống, muốn Arabica dễ uống → Dehavi Yellow Bourbon Cầu Đất (175k). Muốn chuẩn giải quốc tế → Bùi Fine Robusta Nam Ban (179k), Top 14 Thế giới 2024. Mở quán, mua sỉ → Tám Trình, 30 năm, mạnh nhân xanh." },
      { q: "Cà phê Bùi (Bui Coffee) có tốt không?", a: "Bùi là nhà có thành tích quốc tế cao nhất nhóm: Fine Robusta Nam Ban đạt Top 14 Thế giới 2024, xưởng 5 tấn/ngày, chứng nhận FDA/HACCP/ISO 22000. Hợp người muốn trải nghiệm đặc sản đỉnh cao." },
      { q: "Cà phê Nam Ban rẻ nhất mua ở đâu?", a: "Trong nhóm chúng tôi theo dõi, Dehavi bán lẻ giá mềm nhất — Arabica Lạc Dương 130.000₫/250g (52k/100g), dễ tiếp cận cho người uống phổ thông." }
    ],
    links: [
      { label: "Đọc hồ sơ vùng Nam Ban", href: "/vung-trong/nam-ban" },
      { label: "Xem các nhà rang", href: "/nha-rang" }
    ]
  },
  {
    id: "vong-tron-huong-vi",
    faq: [
      { q: "Vòng tròn hương vị cà phê là gì?", a: "Là tấm bản đồ các mùi vị có thể có trong cà phê, vẽ thành vòng tròn nhiều tầng, đọc từ trong ra ngoài: nhóm vị lớn, rồi nhóm hương chi tiết hơn, rồi mô tả cụ thể nhất." },
      { q: "Tôi có cần học thuộc vòng tròn hương vị không?", a: "Không. Chỉ cần dùng nó để gọi tên thứ mình đang nếm — thay vì “ngon thật” là “có vị cam, chocolate, hậu ngọt” — để lần sau biết đường tìm mua lại." },
      { q: "Dùng vòng tròn hương vị thế nào khi uống?", a: "Uống một ngụm rồi tự hỏi ba câu, mỗi câu đi sâu một tầng: vị chính là gì (chua, ngọt hay đắng)? có mùi gì đi kèm (trái cây, hoa, chocolate, hạt)? cụ thể hơn được không (trái cây thì giống cam hay berry)?" },
      { q: "Robusta có vòng tròn hương vị riêng không?", a: "Có. Từ năm 2025 Coffea canephora có vòng tròn riêng với 103 mô tả — Gu có bài riêng về vòng tròn hương vị Robusta." }
    ],
    anh: "assets/img/flavor-wheel-sca.jpg",
    tag: "Kiến thức",
    docPhut: 4, mucDo: "Người mới",
    tieuDe: "Vòng tròn hương vị cà phê: nó giúp gì cho bạn?",
    dek: "Bạn không cần học thuộc gì cả. Chỉ cần biết một điều: công cụ này giúp bạn gọi tên được cái mình đang nếm, thay vì chỉ nói 'ngon thật'.",
    than:
      "<p>Bạn có bao giờ uống một ly cà phê ngon và chỉ biết nói <i>'ngon thật'</i>, nhưng không tả được ngon ở chỗ nào không? Gần như ai mới uống cà phê cũng vậy — cảm nhận được mà không gọi tên được.</p>" +

      "<h3>Nó giúp gì cho bạn?</h3>" +
      "<p>Bạn <b>không cần nhớ hết</b> vòng tròn này. Bạn chỉ cần biết một điều: nó giúp bạn <b>gọi tên điều mình đang nếm</b>.</p>" +
      "<div class='flavor-eg'>" +
        "<p>Thay vì nói:</p>" +
        "<p class='eg-before'>“Ly này ngon.”</p>" +
        "<p>Bạn sẽ nói được:</p>" +
        "<p class='eg-after'>“Ly này có vị cam, chocolate và hậu ngọt.”</p>" +
      "</div>" +
      "<p>Đó chính là toàn bộ mục đích của vòng tròn hương vị. Không phải để thi cử, mà để bạn diễn tả được thứ mình thích — và lần sau biết đường tìm mua lại.</p>" +

      "<h3>Vòng tròn hương vị là gì?</h3>" +
      "<p>Nó là một tấm bản đồ các mùi vị có thể có trong cà phê, vẽ thành vòng tròn nhiều tầng, đọc từ <b>trong ra ngoài</b>:</p>" +
      "<p>• <b>Tầng trong cùng</b> — nhóm vị lớn: chua, ngọt, đắng, mùi trái cây, mùi hạt, mùi hoa…<br>" +
      "• <b>Tầng giữa</b> — chi tiết hơn: trong 'trái cây' tách ra họ cam quýt, họ berry, trái cây khô…<br>" +
      "• <b>Tầng ngoài cùng</b> — cụ thể nhất: trong 'berry' lại có dâu, việt quất, mâm xôi…</p>" +
      "<p>Càng ra ngoài càng chi tiết. <b>Ví dụ:</b> bạn thấy có mùi trái cây → nhìn sang nhóm trái cây → rồi nhận ra nó giống mùi cam hơn là mùi dâu. Vậy là xong, bạn vừa gọi tên được một hương vị.</p>" +
      "<figure><img src='/assets/img/flavor-wheel-tiers.jpg' alt='Vòng tròn hương vị đọc theo 3 bậc: vị chung, nhóm hương vị, mô tả cụ thể' loading='lazy'><figcaption>Đọc từ trong ra ngoài theo 3 bậc — <b>Bậc 1</b> vị chung → <b>Bậc 2</b> nhóm hương vị → <b>Bậc 3</b> mô tả cụ thể.</figcaption></figure>" +

      "<h3>Dùng thực tế: chỉ 3 câu hỏi</h3>" +
      "<p>Uống một ngụm, tự hỏi 3 câu, mỗi câu đi sâu một tầng:</p>" +
      "<p>1. <b>Vị chính là gì?</b> (chua / ngọt / đắng)<br>" +
      "2. <b>Có mùi gì đi kèm?</b> (trái cây / hoa / chocolate / hạt)<br>" +
      "3. <b>Cụ thể hơn được không?</b> (trái cây → cam hay berry?)</p>" +
      "<p>Không ai nhớ hết vòng tròn này ngay từ đầu. Bạn chỉ cần mỗi lần uống nhận ra thêm một mùi vị mới. Sau vài chục ly, bạn sẽ ngạc nhiên vì mình gọi tên hương vị dễ hơn hẳn.</p>" +

      "<div class='callout'><b>⚠️ Hiểu lầm phổ biến:</b> Vị <b>chua</b> trong cà phê <b>không phải là hỏng</b>. Với người quen cà phê phin đậm, chua nghe như dở. Nhưng trong cà phê đặc sản, chua thanh (kiểu chua của trái cây tươi) là <b>dấu hiệu hạt tốt, trồng ở vùng núi cao</b>. Cái đắng gắt mà nhiều người tưởng là chuẩn cà phê, thật ra thường do rang cháy để át hạt kém. Vòng tròn giúp bạn phân biệt 'chua ngon' với 'chua hỏng'.</div>" +

      "<h3>Ai làm ra nó?</h3>" +
      "<p>Đây là công cụ do Hiệp hội Cà phê Đặc sản (SCA) cùng các nhà nghiên cứu phát triển, hiện được dùng rộng rãi trong ngành cà phê đặc sản trên thế giới — như một 'ngôn ngữ chung' để nói về hương vị. Nó không phải thước đo cứng: vị giác mỗi người một khác, cùng một ngụm hai người có thể tả hai kiểu. Vòng tròn chỉ cho bạn <b>bộ từ để diễn đạt</b> — dùng như la bàn, đừng dùng như thước.</p>" +

      "<h3>Vì sao Gu kể bạn nghe điều này</h3>" +
      "<p>Từ bây giờ, mỗi khi Gu mô tả một ly cà phê có vị <i>cam</i>, <i>chocolate</i> hay <i>hoa trắng</i>, bạn sẽ biết đó <b>không phải hương liệu được thêm vào</b> — mà là cách diễn tả hương vị <b>tự nhiên có sẵn trong hạt</b>. Và đó cũng là lý do Gu luôn cố gắng mô tả hương vị thật cụ thể, thay vì chỉ nói 'ngon' hay 'đậm'. Nói cụ thể thì bạn mới biết gói nào hợp gu mình.</p>" +

      "<p class='ghi-chu-nho'>Muốn xem hình gốc màu: tra từ khóa tiếng Anh 'Coffee Taster's Flavor Wheel' hoặc 'SCA flavor wheel' — trang SCA có bản tải miễn phí.</p>",
    links: [
      { label: "Cách Gu chấm điểm cà phê", href: "/cach-test" },
      { label: "Xem các gói Gu đã mô tả hương vị", href: "/ca-phe" }
    ]
  },

  /* ===== Lộ trình "Bắt đầu với cà phê" — 6 bài liền mạch cho người mới (route /bat-dau) ===== */
  {
    id: "ca-phe-dac-san-la-gi",
    faq: [
      { q: "Cà phê đặc sản là gì?", a: "Là cà phê được người thẩm định chuyên nghiệp chấm trên 80/100 điểm, truy xuất rõ nguồn gốc (đồi nào, độ cao bao nhiêu, ai trồng, hái tháng mấy) và được rang vừa phải để giữ vị thật của hạt." },
      { q: "Cà phê đặc sản khác cà phê thường ở đâu?", a: "Ba điểm: được chấm điểm; biết rõ nguồn gốc thay vì trộn lẫn nhiều nguồn; rang để lộ vị thật thay vì rang thật đậm để che khuyết điểm của hạt kém." },
      { q: "Cà phê đặc sản có phải là cà phê đắt tiền để làm màu?", a: "Không. Giá cao hơn đến từ công sức: hái chín từng quả, sơ chế kỹ, trồng ở vùng núi cao sản lượng thấp. Bạn trả cho chất lượng và sự minh bạch, không phải cho thương hiệu." },
      { q: "Vị cà phê đặc sản khác gì cà phê rang cháy?", a: "Cà phê thường cho cảm giác “phê” quen thuộc; cà phê đặc sản cho hương vị — chua thanh, ngọt hậu, thơm nhiều tầng — thứ mà rang cháy đã đốt mất." }
    ],
    tag: "Bắt đầu với cà phê",
    thuTu: 1, docPhut: 2,
    tieuDe: "Cà phê đặc sản là gì? Khác cà phê thường ở đâu?",
    dek: "Không phải cứ đắt là đặc sản. Đây là khác biệt thật, nói cho người chưa biết gì.",
    than:
      "<p>Bạn nghe 'cà phê đặc sản' (specialty coffee) và tưởng đó là cà phê đắt tiền cho dân sành? Không hẳn. Khác biệt nằm ở chỗ khác.</p>" +
      "<h3>Khác ở 3 điểm</h3>" +
      "<p><b>1. Được chấm điểm.</b> Cà phê đặc sản là cà phê được người thẩm định chuyên nghiệp chấm trên 80/100 điểm. Cà phê thường không qua bước chấm này.</p>" +
      "<p><b>2. Biết rõ nguồn gốc.</b> Đặc sản truy được: trồng ở đồi nào, độ cao bao nhiêu, ai trồng, hái tháng mấy. Cà phê thường trộn lẫn nhiều nguồn, không rõ từ đâu.</p>" +
      "<p><b>3. Để lộ vị thật của hạt.</b> Đặc sản rang vừa phải để giữ hương vị tự nhiên. Cà phê thường hay rang thật đậm — một phần để tạo vị 'mạnh' quen thuộc, một phần để che khuyết điểm của hạt kém.</p>" +
      "<div class='callout'><b>⚠️ Hiểu lầm phổ biến:</b> 'Đặc sản = đắt tiền để làm màu.' Thật ra giá cao hơn đến từ công sức: hái chín từng quả, sơ chế kỹ, trồng ở vùng núi cao sản lượng thấp. Bạn trả cho <b>chất lượng và sự minh bạch</b>, không phải cho thương hiệu.</div>" +
      "<p>Nói ngắn gọn: cà phê thường cho bạn <b>chất 'phê'</b> quen thuộc. Cà phê đặc sản cho bạn <b>hương vị</b> — chua thanh, ngọt hậu, thơm nhiều tầng — thứ mà cà phê rang cháy đã đốt mất.</p>" +
      "<p><b>Gu khuyên:</b> Tò mò rồi? Bài tiếp theo sẽ giúp bạn chọn: <a href='/bat-dau/arabica-robusta'>Arabica và Robusta khác nhau thế nào, nên uống loại nào?</a></p>"
  },
  {
    id: "arabica-robusta",
    faq: [
      { q: "Arabica và Robusta khác nhau thế nào?", a: "Robusta đắng mạnh, đậm, ít chua, nhiều caffeine — nền của ly phin đen đá, sữa đá quen thuộc; trồng dễ, giá rẻ hơn. Arabica thơm, chua thanh như trái cây, ngọt hậu, nhiều tầng vị, ít caffeine hơn." },
      { q: "Arabica có xịn hơn Robusta không?", a: "Không. Không loại nào tốt hơn tuyệt đối — tùy gu. Việt Nam còn có Fine Robusta chất lượng cao, đã đạt giải quốc tế." },
      { q: "Tôi nên uống Arabica hay Robusta?", a: "Thích mạnh, đậm, tỉnh táo nhanh, quen phin sữa đá thì chọn Robusta (hoặc Fine Robusta nếu muốn thử bản cao cấp). Muốn thử vị thơm, chua thanh, nhiều tầng, uống chậm thì chọn Arabica." },
      { q: "Người mới nên bắt đầu với loại nào?", a: "Thường là Arabica, vì vị dễ gây bất ngờ — kiểu “ồ, cà phê mà có vị trái cây”." }
    ],
    tag: "Bắt đầu với cà phê",
    thuTu: 2, docPhut: 3,
    tieuDe: "Arabica và Robusta khác nhau thế nào? Tôi nên uống loại nào?",
    dek: "Hai loại hạt cà phê chính, khác nhau một trời một vực. Biết cái này là biết mình hợp gì.",
    than:
      "<p>Gần như mọi ly cà phê bạn từng uống đến từ một trong hai loại hạt: <b>Robusta</b> hoặc <b>Arabica</b>. Chúng khác nhau rõ rệt.</p>" +
      "<h3>Robusta — cà phê 'phê' quen thuộc</h3>" +
      "<p>Đắng mạnh, đậm, ít chua, nhiều caffeine (nên dễ tỉnh táo, dễ 'phê'). Đây là loại làm nên ly cà phê phin đen đá, cà phê sữa đá quen thuộc của người Việt. Trồng dễ, giá rẻ hơn.</p>" +
      "<h3>Arabica — cà phê 'hương vị'</h3>" +
      "<p>Thơm, chua thanh như trái cây, ngọt hậu, nhiều tầng vị. Ít caffeine hơn Robusta. Đây là loại cà phê đặc sản thế giới ưa chuộng, hợp pha để cảm nhận vị hơn là để 'phê'.</p>" +
      "<div class='callout'><b>⚠️ Hiểu lầm phổ biến:</b> 'Arabica xịn hơn, Robusta là hàng dởm.' Sai. Không loại nào tốt hơn — tùy gu. Và Việt Nam giờ có <b>Fine Robusta</b> (Robusta đặc sản chất lượng cao) ngon không kém, thậm chí đạt giải quốc tế.</div>" +
      "<h3>Vậy nên uống loại nào?</h3>" +
      "<p>• Thích <b>mạnh, đậm, tỉnh táo nhanh</b>, quen phin sữa đá → Robusta (hoặc Fine Robusta nếu muốn thử bản cao cấp).<br>" +
      "• Muốn thử <b>vị thơm, chua thanh, nhiều tầng</b>, uống chậm cảm nhận → Arabica.</p>" +
      "<p>Người mới muốn bước vào thế giới đặc sản thường bắt đầu với Arabica vì vị dễ gây bất ngờ ('ồ, cà phê mà có vị trái cây').</p>" +
      "<p><b>Gu khuyên:</b> Nghe 'chua thanh' mà thấy lạ? Đọc tiếp bài quan trọng nhất: <a href='/bat-dau/ca-phe-chua'>Cà phê chua có phải bị hỏng không?</a></p>"
  },
  {
    id: "ca-phe-chua",
    faq: [
      { q: "Cà phê chua có phải bị hỏng không?", a: "Không. Chua thanh — tươi mát như cam, táo, chanh dây — là dấu hiệu hạt tốt, thường từ Arabica vùng cao. Chỉ chua gắt, như đồ ôi, gắt cổ mới là hỏng hoặc pha sai." },
      { q: "Vì sao cà phê đặc sản lại chua?", a: "Vị chua thanh đến từ hạt Arabica trồng ở vùng núi cao: càng cao khí hậu càng lạnh, quả chín càng chậm, vị chua thanh và hương thơm càng rõ." },
      { q: "Vị đắng gắt quen thuộc là từ đâu?", a: "Thường từ rang cháy. Rang thật đậm tạo vị đắng mạnh và che luôn khuyết điểm của hạt kém. Đắng không phải dấu hiệu ngon, nhiều khi ngược lại." },
      { q: "Làm sao phân biệt chua ngon và chua hỏng?", a: "Nuốt xong để ý có vị ngọt đọng lại không. Có thì đó là ly ngon. Chua kèm vị ôi, gắt cổ, khó chịu thì đó là hỏng hoặc pha sai." }
    ],
    tag: "Bắt đầu với cà phê",
    thuTu: 3, docPhut: 3,
    tieuDe: "Cà phê chua có phải bị hỏng không?",
    dek: "Đây là hiểu lầm lớn nhất khiến nhiều người bỏ lỡ những ly cà phê ngon nhất đời.",
    than:
      "<p>Bạn uống một ngụm cà phê, thấy <b>chua</b>, và nghĩ ngay: 'hỏng rồi' hoặc 'pha dở'? Bạn không đơn độc — đây là phản xạ của hầu hết người Việt quen cà phê phin đậm. Nhưng nó là một hiểu lầm.</p>" +
      "<h3>Chua thanh là dấu hiệu hạt TỐT</h3>" +
      "<p>Cà phê ngon tự nhiên có vị chua thanh — giống vị chua tươi mát của cam, táo, hay chanh dây. Vị chua này đến từ hạt <b>Arabica trồng ở vùng núi cao</b>. Càng cao, khí hậu càng lạnh, quả chín càng chậm, vị chua thanh và hương thơm càng rõ. Đây là thứ dân cà phê khắp thế giới săn lùng.</p>" +
      "<h3>Vậy cái 'đắng gắt' quen thuộc là gì?</h3>" +
      "<p>Vị đắng gắt mà nhiều người tưởng là chuẩn mực cà phê, thật ra thường đến từ <b>rang cháy</b>. Rang thật đậm tạo vị đắng mạnh — và tiện thể che luôn khuyết điểm của hạt kém. Đắng không phải là dấu hiệu ngon; nhiều khi ngược lại.</p>" +
      "<div class='callout'><b>⚠️ Phân biệt 2 loại chua:</b> Có <b>chua thanh</b> (dễ chịu, mát, như trái cây tươi — đây là ngon) và <b>chua gắt</b> (khó chịu, như đồ ôi, gắt cổ — đây mới là hỏng hoặc pha sai). Vị giác bạn sẽ tự phân biệt được sau vài lần uống.</div>" +
      "<p>Thử thế này: lần tới uống cà phê đặc sản thấy chua, đừng vội chê. Nuốt xong, để ý xem có vị ngọt đọng lại không. Nếu có — đó chính là ly cà phê ngon mà trước giờ bạn tưởng là 'hỏng'.</p>" +
      "<p><b>Gu khuyên:</b> Hết sợ vị chua rồi? Giờ tới câu thực tế nhất: <a href='/bat-dau/mua-goi-nao-dau-tien'>Muốn uống ngon thì nên mua gói nào đầu tiên?</a></p>"
  },
  {
    id: "mua-goi-nao-dau-tien",
    faq: [
      { q: "Người mới nên mua gói cà phê đặc sản nào đầu tiên?", a: "Gói có ba điều: là Arabica (hoặc blend nhẹ); rang vừa (medium); từ vùng quen thuộc như Đà Lạt, Cầu Đất, Lạc Dương." },
      { q: "Có nên mua loại đắt hoặc lạ nhất cho đáng không?", a: "Không. Loại lên men, yếm khí có vị rất mạnh và lạ, người mới dễ thấy khó uống rồi bỏ luôn cà phê đặc sản. Đi từ dễ đến khó." },
      { q: "Uống gói đầu bao lâu rồi mới thử loại khác?", a: "Uống vài lần cho quen “vị đặc sản” rồi mới thử các loại đặc biệt hơn — như tập bơi ở hồ nông trước khi ra biển." },
      { q: "Gu khuyên gói cụ thể nào?", a: "Gói Gu đã mua thật, nếm mù, chấm điểm cao và đúng ba tiêu chí trên — xem ngay trong bài." }
    ],
    tag: "Bắt đầu với cà phê",
    thuTu: 4, docPhut: 3,
    tieuDe: "Muốn uống ngon thì nên mua gói nào đầu tiên?",
    dek: "Đừng nhảy vào loại kỳ lạ nhất. Đây là gói dễ uống để bắt đầu, và gói Gu khuyên cụ thể.",
    than:
      "<p>Đứng trước hàng chục loại cà phê đặc sản với đủ tên lạ — honey, natural, yếm khí, lên men — người mới rất dễ hoang mang. Quy tắc đơn giản: <b>đừng bắt đầu bằng loại kỳ lạ nhất.</b></p>" +
      "<h3>Gói đầu tiên nên có 3 điều</h3>" +
      "<p><b>1. Là Arabica</b> (hoặc blend nhẹ) — vị dễ tiếp cận, không gây sốc.<br>" +
      "<b>2. Rang vừa (medium)</b> — cân bằng, không quá chua cũng không quá đắng.<br>" +
      "<b>3. Từ vùng quen thuộc</b> như Đà Lạt, Cầu Đất, Lạc Dương — nền tảng ổn định để bạn làm quen 'vị đặc sản'.</p>" +
      "<p>Uống gói này vài lần cho quen, rồi mới thử các loại đặc biệt hơn. Giống như tập bơi ở hồ nông trước khi ra biển.</p>" +
      "<div class='callout'><b>⚠️ Hiểu lầm phổ biến:</b> 'Mua ngay loại đắt/lạ nhất cho đáng.' Ngược lại — loại lên men, yếm khí có vị rất mạnh và lạ, người mới dễ thấy 'khó uống' rồi bỏ luôn cà phê đặc sản. Đi từ dễ đến khó.</div>" +
      "<h3>Gu khuyên gói cụ thể nào?</h3>" +
      "<p>Thay vì để bạn tự đoán, Gu đã mua thật, nếm mù và chấm điểm từng gói. Gói Gu khuyên cho người mới bắt đầu — dễ uống, điểm cao, đúng 3 tiêu chí trên — chính là gói này:</p>" +
      "{{GU_PICK}}" +
      "<p><b>Gu khuyên:</b> Lo phải mua máy móc đắt tiền để pha? Đọc tiếp: <a href='/bat-dau/co-can-may-dat-tien'>Có cần máy pha đắt tiền không?</a></p>"
  },
  {
    id: "co-can-may-dat-tien",
    faq: [
      { q: "Uống cà phê đặc sản có cần máy pha đắt tiền không?", a: "Không. Cái phin bạn đang có pha cà phê đặc sản vẫn ngon. Muốn vị trong trẻo hơn có thể thêm phễu lọc giấy V60 giá vài chục nghìn, nhưng không bắt buộc." },
      { q: "Hai điều gì quan trọng hơn dụng cụ?", a: "Nước đừng quá sôi — đun sôi xong chờ khoảng 30 giây rồi rót; và cà phê nên mới xay — xay tới đâu pha tới đó, chưa có máy xay thì mua gói xay sẵn loại nhỏ dùng trong 1–2 tuần." },
      { q: "Vì sao nước quá sôi làm cà phê dở?", a: "Nước đang sôi sùng sục (100°C) “nấu cháy” cà phê, ra vị đắng gắt. Chờ khoảng 30 giây là mẹo nâng chất lượng ly cà phê rõ rệt mà không tốn đồng nào." },
      { q: "Cà phê dở có phải do chưa có máy xịn?", a: "Thường không. Hai lỗi phổ biến nhất — nước quá sôi và cà phê để lâu mất mùi — chẳng liên quan gì đến máy đắt tiền." }
    ],
    tag: "Bắt đầu với cà phê",
    thuTu: 5, docPhut: 3,
    tieuDe: "Có cần máy pha đắt tiền không?",
    dek: "Không. Cái phin bạn đang có pha cà phê đặc sản vẫn ngon. Chỉ cần nhớ 2 điều.",
    than:
      "<p>Nhiều người tưởng uống cà phê đặc sản phải sắm máy pha vài triệu, cân điện tử, ấm cổ ngỗng... rồi thấy phiền quá nên thôi. Sự thật nhẹ nhàng hơn nhiều.</p>" +
      "<h3>Phin Việt Nam là đủ</h3>" +
      "<p>Cái <b>phin</b> bạn đang có pha cà phê đặc sản hoàn toàn ngon. Nếu muốn vị trong trẻo hơn để cảm nhận rõ hương trái cây, có thể thử thêm <b>phễu lọc giấy V60</b> (giá rẻ, vài chục nghìn) — nhưng không bắt buộc. Không cần máy đắt tiền nào cả để bắt đầu.</p>" +
      "<h3>2 điều quan trọng hơn cả dụng cụ</h3>" +
      "<p><b>1. Nước đừng quá sôi.</b> Nước đang sôi sùng sục (100°C) sẽ 'nấu cháy' cà phê, ra vị đắng gắt. Đun sôi xong, chờ khoảng 30 giây rồi hãy rót. Đây là mẹo nâng chất lượng ly cà phê rõ rệt mà không tốn đồng nào.</p>" +
      "<p><b>2. Cà phê nên mới xay.</b> Cà phê xay ra để lâu sẽ bay hết mùi thơm trong vòng ít phút. Nếu có điều kiện, mua hạt và xay tới đâu pha tới đó. Chưa có máy xay thì mua gói xay sẵn loại nhỏ, dùng nhanh trong 1–2 tuần.</p>" +
      "<div class='callout'><b>⚠️ Hiểu lầm phổ biến:</b> 'Cà phê dở là do chưa có máy xịn.' Thật ra hai lỗi phổ biến nhất — nước quá sôi và cà phê để lâu mất mùi — chẳng liên quan gì đến máy đắt tiền. Sửa hai lỗi này còn hiệu quả hơn mua máy triệu bạc.</div>" +
      "<p>Tóm lại: bắt đầu bằng phin sẵn có, nước nguội bớt một chút, cà phê càng mới càng tốt. Vậy là đủ để uống ngon.</p>" +
      "<p><b>Gu khuyên:</b> Câu cuối cùng, và là câu giúp bạn tin Gu: <a href='/bat-dau/gu-cham-diem-the-nao'>Gu chọn gói cà phê như thế nào?</a></p>"
  },
  {
    id: "gu-cham-diem-the-nao",
    faq: [
      { q: "Điểm số của Gu đến từ đâu?", a: "Từ nếm mù: Gu tự bỏ tiền mua, che nhãn, đánh số rồi chấm theo ba tiêu chí — độ chua, độ đậm, hậu vị — trong cùng một điều kiện pha cho mọi gói." },
      { q: "Gu có nhận hàng tài trợ hay mẫu thử miễn phí không?", a: "Không. Gu mua như một khách hàng bình thường. Nhận đồ miễn phí thì khó chấm thẳng tay." },
      { q: "Gu có nhận hoa hồng không, và có ảnh hưởng điểm không?", a: "Có nhận hoa hồng khi bạn mua qua link giới thiệu. Nhưng điểm được chấm mù trước khi có bất kỳ thỏa thuận nào, và không nhà nào trả tiền để được điểm cao. Gói dở thì Gu nói dở, hoặc loại thẳng khỏi web." },
      { q: "Vì sao phải nếm mù?", a: "Để cảm tình với thương hiệu không làm lệch điểm. Chấm xong mới lật nhãn ra." }
    ],
    tag: "Bắt đầu với cà phê",
    thuTu: 6, docPhut: 3,
    tieuDe: "Gu chọn gói cà phê như thế nào?",
    dek: "Điểm số của Gu đến từ đâu? Nói thẳng cách làm, để bạn tự quyết có tin hay không.",
    than:
      "<p>Bạn thấy Gu chấm gói này 9.3, gói kia 8.7 — và tự hỏi: điểm đó ở đâu ra, có phải phán bừa không? Câu hỏi đúng. Đây là cách Gu làm, nói thẳng.</p>" +
      "<h3>Mua thật bằng tiền của Gu</h3>" +
      "<p>Gu <b>tự bỏ tiền mua</b> cà phê trên thị trường như một khách hàng bình thường, không nhận hàng tài trợ, không nhận mẫu thử miễn phí từ nhà bán. Vì sao? Nhận đồ miễn phí thì khó chấm thẳng tay.</p>" +
      "<h3>Nếm mù — không biết trước gói nào</h3>" +
      "<p>Khi chấm điểm, Gu <b>nếm mù</b>: che nhãn, không biết đang uống gói của nhà nào, đánh số 1-2-3 rồi mới chấm. Chấm xong mới lật nhãn ra. Làm vậy để cảm tình với thương hiệu không làm lệch điểm.</p>" +
      "<h3>Chấm theo 3 tiêu chí</h3>" +
      "<p>Điểm số của Gu dựa trên <b>ba tiêu chí cảm quan cốt lõi: độ chua, độ đậm và hậu vị</b> — chấm trong cùng một điều kiện pha cho mọi gói. Trên trang từng gói, Gu còn ghi thêm hồ sơ hương vị chi tiết để bạn dễ hình dung, nhưng điểm cuối gói gọn ở ba tiêu chí này. Không phải một con số cảm tính.</p>" +
      "<div class='callout'><b>⚠️ Về chuyện hoa hồng:</b> Gu có nhận hoa hồng khi bạn mua qua link giới thiệu. Nhưng điểm số được chấm mù <b>trước</b> khi có bất kỳ thỏa thuận nào, và <b>không nhà nào trả tiền để được điểm cao</b>. Gói dở thì Gu nói dở, hoặc loại thẳng khỏi web.</div>" +
      "<p>Đó là lý do khi Gu nói một gói đáng mua, bạn có thể tin — vì Gu chấm nó như một người mua khó tính, không phải như một người đi bán.</p>" +
      "<p><b>Gu khuyên:</b> Giờ bạn đã hiểu và tin cách Gu chọn. Xem gói Gu khuyên cho ly cà phê đặc sản đầu tiên của bạn: <b><a href='/ca-phe'>Gói Gu khuyên cho người mới →</a></b></p>"
  },

  /* ===== CỤM "GIỐNG CÀ PHÊ" (19 bài) — kiến thức lấy nền từ WCR/WASI, Gu kể lại theo hướng người mới + Việt Nam/Lâm Đồng ===== */
  {
    id: "vi-sao-ca-phe-nhieu-giong",
    anh: "assets/img/products/green-beans.jpg",
    tag: "Kiến thức", docPhut: 10, mucDo: "Giống cà phê", thuTu: 1,
    tieuDe: "Vì sao cà phê có nhiều giống đến vậy? Từ Typica, Bourbon đến Gesha",
    dek: "Typica, Bourbon, Caturra, Gesha, SL28… vì sao cà phê có nhiều tên giống đến vậy, và giống có quyết định hương vị không? Bài mở đầu cụm kiến thức về giống cà phê của Gu.",
    than:
      "<p>Nếu bạn mới bắt đầu tìm hiểu cà phê, sẽ có lúc bạn thấy trên bao bì những cái tên rất lạ: <b>Typica, Bourbon, Caturra, Catimor, Gesha, SL28, Pacamara, THA-1…</b> Đều là cà phê. Vậy tại sao phải chia ra nhiều tên như vậy?</p>" +
      "<p>Có phải giống khác nhau thì hương vị cũng khác nhau? Gesha có luôn ngon hơn Catimor? Và vì sao vài giống nổi tiếng tới mức một gói có thể đắt gấp nhiều lần cà phê thường?</p>" +
      "<p>Muốn hiểu, trước hết cần một ý rất đơn giản: <b>cây cà phê cũng có giống — như xoài có xoài cát, xoài keo, xoài tượng.</b> Cùng là cây cà phê, nhưng mỗi giống khác nhau về hình dáng cây, kích thước hạt, năng suất, khả năng chống bệnh, khả năng thích nghi và tiềm năng chất lượng trong tách. Đó là lý do thế giới có rất nhiều tên giống.</p>" +
      "<h3>“Giống cà phê” thực ra là gì?</h3>" +
      "<p>Hiểu đơn giản, <b>giống là một nhóm cây có đặc điểm di truyền tương đối ổn định, được con người nhận biết, duy trì hoặc chọn lọc qua nhiều thế hệ.</b> Một số hình thành từ quần thể tự nhiên; một số là đột biến tự nhiên được phát hiện rồi nhân giống; một số được tạo ra bằng cách lai hai dòng; một số là kết quả của chương trình chọn giống có chủ đích.</p>" +
      "<p>Vì vậy khi thấy chữ <b>Caturra</b>, <b>Pacas</b> hay <b>Gesha</b>, đó không phải tên một cách rang hay một phương pháp sơ chế — đó là <b>tên của một dòng/giống cà phê</b>. World Coffee Research phân loại các giống Arabica theo những nhóm di truyền lớn như Bourbon–Typica, landrace Ethiopia, nhóm liên quan Catimor, Sarchimor và F1 hybrid — cho thấy thế giới giống cà phê là một mạng lưới quan hệ di truyền, không phải một danh sách những cái tên rời rạc <span class='src'>(theo World Coffee Research)</span>.</p>" +
      "<h3>Nhưng giống có quyết định hương vị không?</h3>" +
      "<p><b>Có ảnh hưởng, nhưng không quyết định một mình.</b> Bạn có thể trồng cùng một giống ở hai nơi khác nhau và thu được hai ly rất khác. Bởi cái ta uống là kết quả của cả một chuỗi: <b>giống → đất và khí hậu → độ cao → cách chăm sóc → độ chín khi thu hoạch → sơ chế → phơi → bảo quản → rang → pha.</b></p>" +
      "<p>Giống là phần “di truyền”. Vùng trồng là môi trường sống. Canh tác và sơ chế là cách con người tác động. Rang và pha là cách đưa những đặc tính đó vào ly. Vì vậy đừng nói “Gesha ngon vì là Gesha”.</p>" +
      "<blockquote><p>Gesha có tiềm năng tạo ra một số đặc tính cảm quan rất đặc biệt, nhưng ly cuối cùng còn phụ thuộc rất lớn vào nơi trồng và cách làm.</p></blockquote>" +
      "<h3>Vì sao Typica và Bourbon quan trọng đến thế?</h3>" +
      "<p>Nếu chọn hai cái tên để bắt đầu tìm hiểu lịch sử Arabica hiện đại, đó là <b>Typica và Bourbon</b> — không phải vì chúng luôn ngon nhất, mà vì vị trí của chúng trong lịch sử di truyền. Arabica có nguồn gốc từ Ethiopia rồi tới Yemen; từ Yemen, các quần thể đi theo những con đường khác nhau, một nhánh thành Typica, một nhánh thành Bourbon. Từ hai nhóm này, rất nhiều giống nổi tiếng về sau được hình thành <span class='src'>(theo World Coffee Research)</span>.</p>" +
      "<h3>Typica: một trong những “ông tổ” của Arabica</h3>" +
      "<p>Typica phát triển qua Java rồi tới châu Âu và lan sang châu Mỹ. WCR mô tả Typica là một trong những cà phê <b>có tầm quan trọng văn hoá và di truyền lớn nhất</b> của <i>Coffea arabica</i>: cây thường cao, năng suất thấp, nhạy cảm với nhiều bệnh, nhưng có tiềm năng chất lượng tốt. Một bài học hay: một giống có thể không năng suất cao nhất nhưng vẫn quan trọng nhờ chất lượng và lịch sử di truyền.</p>" +
      "<h3>Bourbon: một nhánh khác từ Yemen</h3>" +
      "<p>Các nhà truyền giáo Pháp đưa cây cà phê từ Yemen tới đảo Bourbon (nay là Réunion) đầu thế kỷ 18 — tên Bourbon bắt nguồn từ đây. Sau đó Bourbon lan sang châu Phi và châu Mỹ. Từ Bourbon xuất hiện nhiều câu chuyện: <b>Caturra</b> là đột biến tự nhiên của Bourbon; <b>Pacas</b> cũng vậy. Khi những dòng này tiếp tục được lai tạo, chúng lại tạo ra giống mới — đó là lý do cây gia phả cà phê càng ngày càng nhiều nhánh.</p>" +
      "<h3>Caturra, Mundo Novo, Pacamara: gia phả bắt đầu hiện ra</h3>" +
      "<p><b>Caturra</b> là đột biến tự nhiên của Bourbon làm cây thấp gọn — nghe không liên quan hương vị, nhưng cây thấp cho phép trồng mật độ cao hơn, dễ quản lý hơn. <b>Mundo Novo</b> lại là lai tự nhiên giữa Bourbon và Typica. Và <b>Catuai = Mundo Novo × Caturra</b>. <b>Pacamara</b> là Pacas × Maragogipe — hạt rất lớn, tiềm năng chất lượng cao nhưng cây kém đồng đều và nhạy bệnh gỉ sắt <span class='src'>(theo World Coffee Research)</span>.</p>" +
      "<p>Chỉ nhìn vài cái tên bạn đã thấy một phần “gia phả” Arabica: Bourbon → Caturra; Typica + Bourbon → Mundo Novo; Mundo Novo + Caturra → Catuai.</p>" +
      "<h3>Rồi xuất hiện Gesha</h3>" +
      "<p>Gesha là cái tên khiến người uống specialty chú ý nhất nhiều năm qua. Nhưng Gesha không “sinh ra ở Panama” — nguồn gốc nằm ở Ethiopia, sau đó qua các chương trình nghiên cứu rồi tới Panama, nơi một số dòng thể hiện chất lượng đặc biệt và trở nên nổi tiếng. Từ đó tên Gesha gắn với hoa, trà, cam quýt, trái cây nhiệt đới. Nhưng một lần nữa: đừng hiểu cứ trồng Gesha là có một ly Gesha nổi tiếng — giống chỉ là một phần của phương trình.</p>" +
      "<h3>SL28, SL34, Ombligon: không phải giống nào cũng ra đời cùng một cách</h3>" +
      "<p><b>SL28 và SL34</b> được chọn lọc trong lịch sử chương trình nghiên cứu cà phê Kenya. <b>Ombligon</b> gắn với một quần thể địa phương ở Colombia. Có giống được lai tạo, có giống là đột biến, có giống chọn lọc từ quần thể tự nhiên, có giống do viện nghiên cứu phát triển. “Giống cà phê” không chỉ có một con đường hình thành — đó chính là chỗ thú vị.</p>" +
      "<h3>Và Việt Nam đang bước vào câu chuyện này</h3>" +
      "<p>Việt Nam không chỉ nhập giống rồi trồng. Ngành cà phê trong nước cũng có chương trình chọn tạo, chọn lọc và phát triển giống phù hợp điều kiện Việt Nam — ví dụ <b>THA-1</b> được WASI phát triển từ chương trình lai tạo và chọn lọc Arabica; ở Robusta cũng có nhiều dòng được chọn lọc hướng tới năng suất, kích thước hạt, thích nghi và chất lượng. Tương lai cà phê Việt không chỉ là “trồng được bao nhiêu tấn?”, mà ngày càng là <b>“chúng ta đang trồng giống gì, ở đâu, với mục tiêu chất lượng nào?”</b>.</p>" +
      "<h3>Vậy giống nào ngon nhất?</h3>" +
      "<p>Không có câu trả lời. Gesha có những lô cực nổi tiếng; Typica, Bourbon, Pacamara, SL28 đều có thể tạo ra cà phê rất tốt. Nhưng <b>tên giống không thay thế chất lượng của lô cụ thể</b>. Một Gesha trồng sai điều kiện, sơ chế kém vẫn có thể là một ly thất vọng; một giống ít nổi tiếng, nếu trồng đúng nơi và làm tốt, hoàn toàn có thể rất đáng nhớ.</p>" +
      "<blockquote><p>Đừng mua một cái tên. Hãy tìm hiểu cả câu chuyện phía sau cái tên.</p></blockquote>" +
      "<h3>Cách đọc một gói cà phê từ giờ trở đi</h3>" +
      "<p>Lần tới cầm một gói, đừng chỉ hỏi “ngon không?”. Hãy nhìn 6 lớp:</p>" +
      "<ul>" +
      "<li><b>Loài gì?</b> Arabica, Canephora hay blend.</li>" +
      "<li><b>Giống gì?</b> Typica, Bourbon, Caturra, Catimor, Gesha…</li>" +
      "<li><b>Ở đâu?</b> Quốc gia, vùng, farm nếu có.</li>" +
      "<li><b>Điều kiện trồng?</b> Độ cao, khí hậu, môi trường.</li>" +
      "<li><b>Sơ chế gì?</b> Natural, Washed, Honey…</li>" +
      "<li><b>Rang và pha thế nào?</b> Cùng một hạt, cách rang/pha khác cho trải nghiệm khác.</li>" +
      "</ul>" +
      "<p>Khi đọc được 6 lớp này, bạn chuyển từ “tôi uống cà phê” sang <b>“tôi hiểu mình đang uống cái gì”</b>. Một hạt cà phê không bắt đầu từ máy espresso — nó bắt đầu từ một cái cây, có giống, sống trong một vùng đất. Càng hiểu những cái tên như Typica, Bourbon, Gesha hay Catimor, bạn càng hiểu vì sao hai cây cùng là Arabica lại có thể tạo ra hai thế giới rất khác trong ly.</p>",
    faq: [
      { q: "Giống cà phê là gì?", a: "Là nhóm cây có đặc điểm di truyền tương đối ổn định, được duy trì hoặc chọn lọc qua nhiều thế hệ. Một số hình thành tự nhiên, một số từ đột biến, một số từ lai tạo." },
      { q: "Giống có quyết định hương vị không?", a: "Có ảnh hưởng nhưng không quyết định hoàn toàn. Hương vị cuối cùng còn phụ thuộc giống, môi trường, canh tác, độ chín, sơ chế, bảo quản, rang và pha." },
      { q: "Arabica có phải một giống không?", a: "Không. Arabica là loài (Coffea arabica). Bên trong loài này có rất nhiều nhóm và giống như Typica, Bourbon, Caturra, Gesha, SL28, Pacamara…" },
      { q: "Caturra có phải Bourbon không?", a: "Caturra là một đột biến tự nhiên của Bourbon, với đặc điểm cây thấp/gọn hơn." },
      { q: "Catuai là giống gì?", a: "Catuai được tạo ra từ phép lai Mundo Novo × Caturra tại Brazil — cây thấp, cho phép trồng mật độ cao." },
      { q: "Gesha cứ trồng là ngon?", a: "Không. Giống có tiềm năng đặc biệt nhưng chất lượng thực tế còn phụ thuộc mạnh vào môi trường, canh tác, thu hái, sơ chế, rang và pha." },
      { q: "Giống hiếm có đồng nghĩa với ngon không?", a: "Không. Độ hiếm và chất lượng là hai chuyện khác nhau." },
      { q: "Robusta có giống không?", a: "Có. Robusta thường chỉ Coffea canephora, và bên trong Canephora cũng có các nhóm, quần thể và vật liệu di truyền khác nhau." },
      { q: "Người mới có cần biết giống không?", a: "Không bắt buộc, nhưng biết giống giúp bạn hiểu thêm một lớp quan trọng về nguồn gốc của hạt và vì sao các loại cà phê khác nhau có đặc tính khác nhau." }
    ],
    links: [
      { label: "Bài kế: F1 Hybrid là gì", href: "/kien-thuc/f1-hybrid-la-gi" },
      { label: "Danh mục giống của World Coffee Research", href: "https://varieties.worldcoffeeresearch.org/arabica/varieties" }
    ]
  },
  {
    id: "f1-hybrid-la-gi",
    anh: "",
    tag: "Kiến thức", docPhut: 8, mucDo: "Giống cà phê", thuTu: 2,
    tieuDe: "F1 Hybrid trong cà phê là gì? Vì sao người ta phải lai hai giống với nhau?",
    dek: "Centroamericano, Starmaya, Milenio… F1 hybrid là gì, vì sao phải lai, “ưu thế lai” là gì, và vì sao một cây F1 không thể gieo hạt lại y hệt cây mẹ?",
    than:
      "<p>Nếu đọc về cà phê specialty đủ lâu, bạn sẽ gặp một thuật ngữ khá lạ: <b>F1 Hybrid</b>. Centroamericano H1. Starmaya. Milenio. Mundo Maya. Casiopea. Những cái tên này không phải các giống Arabica cổ điển như Typica hay Bourbon — chúng thuộc một câu chuyện khác: <b>con người chủ động lai những vật liệu di truyền khác nhau để tạo ra thế hệ cây mới.</b></p>" +
      "<p>Và điều thú vị là mục tiêu không đơn giản là “làm cà phê ngon hơn”. Người ta muốn một cây vừa thích nghi, vừa có năng suất, vừa có sức chống chịu, nhưng vẫn giữ được tiềm năng chất lượng trong tách.</p>" +
      "<h3>F1 nghĩa là gì?</h3>" +
      "<p>F1 là viết tắt của <b>First Filial Generation</b> — thế hệ con đầu tiên tạo ra từ hai bố mẹ có đặc điểm di truyền khác nhau. Hãy tưởng tượng cây A chống chịu tốt, cây B có tiềm năng chất lượng cao; nhà chọn giống lấy phấn cây này thụ phấn cho cây kia, những cây con đầu tiên là <b>F1</b>. Đây là lai bằng sinh sản thông thường, <b>không phải biến đổi gene</b> — WCR nêu rõ các F1 hybrid của họ được tạo bằng phương pháp lai truyền thống, không phải GMO <span class='src'>(theo World Coffee Research)</span>.</p>" +
      "<h3>Tại sao phải tạo F1?</h3>" +
      "<p>Bởi cây cà phê luôn có những sự đánh đổi. Một giống có thể năng suất tốt nhưng chất lượng không nổi bật; một giống khác chất lượng rất tốt nhưng dễ bệnh hoặc năng suất thấp; một cây hợp môi trường này nhưng không hợp môi trường khác. Nhà chọn giống vì vậy không chỉ tìm “cây ngon nhất”, mà tìm cách <b>kết hợp những đặc điểm có giá trị</b>. Đó là lý do F1 trở nên quan trọng.</p>" +
      "<h3>Centroamericano H1 là một ví dụ</h3>" +
      "<p>Centroamericano — thường gọi là H1 — là một F1 hybrid nổi tiếng trong chương trình nghiên cứu cà phê Trung Mỹ, phát triển với mục tiêu kết hợp sinh trưởng, năng suất và khả năng chống chịu với tiềm năng chất lượng. WCR xếp Centroamericano cùng Starmaya, Mundo Maya, Milenio, Casiopea và Ruiru 11 trong nhóm F1 hybrid <span class='src'>(theo World Coffee Research)</span>. Điểm đáng chú ý: F1 không có nghĩa “giống mới = ngon hơn tất cả giống cũ”, mà là <b>kết quả của một phép lai có chủ đích nhằm tạo ra một tổ hợp đặc điểm mới</b>.</p>" +
      "<h3>Vậy tại sao không cứ lấy hạt F1 trồng tiếp?</h3>" +
      "<p>Đây là phần rất quan trọng. Một cây F1 tạo ra từ hai bố mẹ khác nhau có một tổ hợp gene cụ thể. Khi F1 tự thụ phấn hoặc giao phấn để tạo thế hệ sau, gene lại phân ly — cây con F2 có thể không đồng đều như F1. Đó là một trong những lý do sản xuất cây F1 thương mại thường gắn với quy trình nhân giống và kiểm soát nguồn vật liệu rất chặt.</p>" +
      "<h3>F1 có phải tương lai của cà phê?</h3>" +
      "<p>Có thể là một phần quan trọng của tương lai. Nhưng không nên hiểu F1 như một “chiếc đũa thần”. Một giống tốt vẫn cần môi trường phù hợp; cùng một giống có thể cho kết quả khác nhau giữa các vùng. Cuối cùng, chất lượng tách vẫn là kết quả của <b>genetics + môi trường + canh tác + thu hái + sơ chế + rang + pha</b>. Điều F1 làm tốt nhất không phải biến cà phê thành một thứ hoàn toàn mới — nó <b>mở rộng bộ công cụ di truyền</b> mà ngành cà phê có thể sử dụng.</p>",
    faq: [
      { q: "F1 có phải GMO không?", a: "Không. F1 hybrid được tạo bằng lai hữu tính truyền thống; WCR nêu rõ chương trình F1 của họ không dùng biến đổi gene." },
      { q: "F1 có ngon hơn Arabica truyền thống không?", a: "Không thể kết luận như vậy. F1 có thể có tiềm năng chất lượng rất cao nhưng kết quả phụ thuộc giống, môi trường và quản lý." },
      { q: "Centroamericano H1 có phải Robusta không?", a: "Không. Centroamericano là F1 hybrid thuộc Arabica." },
      { q: "Starmaya là gì?", a: "Là một F1 hybrid trong danh mục giống Arabica của WCR, được mô tả có năng suất cao và thích nghi với độ cao trung bình." },
      { q: "Vì sao không nên gieo lại hạt từ cây F1?", a: "Vì ở thế hệ sau, gene phân ly nên cây con có thể không đồng đều như F1. Sản xuất F1 thương mại thường cần nhân giống có kiểm soát." }
    ],
    links: [
      { label: "Bài trước: Vì sao cà phê có nhiều giống", href: "/kien-thuc/vi-sao-ca-phe-nhieu-giong" },
      { label: "Bài kế: Cà phê Sẻ là gì", href: "/kien-thuc/ca-phe-se" },
      { label: "WCR — F1 Hybrids explainer", href: "https://worldcoffeeresearch.org/news/2019/f1-hybrids-explainer" }
    ]
  },
  {
    id: "ca-phe-se",
    anh: "",
    tag: "Kiến thức", docPhut: 4, mucDo: "Giống cà phê", thuTu: 3,
    tieuDe: "Cà phê Sẻ là gì? Vì sao một giống Robusta nhỏ hạt lại được quan tâm?",
    dek: "Sẻ là tên dân gian cho vật liệu cà phê hạt nhỏ đã thích nghi lâu năm ở Việt Nam — và vì sao hạt nhỏ không đồng nghĩa với chất lượng thấp.",
    than:
      "<p>Khi nói về cà phê Việt Nam, phần lớn người ta nghĩ ngay đến Robusta. Nhưng Robusta Việt Nam không phải một khối giống hoàn toàn đồng nhất — trong nhiều vùng trồng lâu năm tồn tại những quần thể và dòng cây khác nhau. Một cái tên đáng chú ý là <b>cà phê Sẻ</b>.</p>" +
      "<p>Tên gọi này dễ khiến người mới tưởng đây là một giống tạo ra trong phòng thí nghiệm. Không hẳn. Điều đáng nói của Sẻ nằm ở chỗ nó gắn với <b>nguồn vật liệu cà phê đã thích nghi lâu năm tại Việt Nam</b>.</p>" +
      "<h3>Vì sao gọi là “Sẻ”?</h3>" +
      "<p>Tên dân gian này xuất phát từ đặc điểm hạt tương đối nhỏ. So với những dòng Robusta được chọn lọc mạnh về kích thước hạt, Sẻ gây chú ý bởi hạt nhỏ và hình dáng khác biệt. Nhưng <b>nhỏ không đồng nghĩa với kém</b> — trong cà phê, kích thước hạt là một đặc tính nông học và thương mại quan trọng, nhưng không phải thước đo duy nhất của chất lượng trong tách.</p>" +
      "<h3>Sẻ có phải specialty không?</h3>" +
      "<p>Không thể nhìn tên “Sẻ” rồi kết luận ngay. Một giống hay quần thể có tiềm năng không có nghĩa mọi lô từ đó đều đạt specialty. Muốn đánh giá một lô Sẻ cụ thể vẫn phải xem: <b>vật liệu, vùng trồng, độ chín, thu hái, sơ chế, độ sạch, rang và cupping.</b></p>" +
      "<blockquote><p>Sẻ là tên gọi dân gian cho những vật liệu cà phê hạt tương đối nhỏ đã tồn tại lâu năm ở Việt Nam. Hạt nhỏ không đồng nghĩa với chất lượng thấp; chất lượng một lô vẫn phải đánh giá qua nguyên liệu, thu hái, sơ chế, bảo quản, rang và pha.</p></blockquote>",
    faq: [
      { q: "Cà phê Sẻ có phải Robusta không?", a: "Trong bối cảnh Việt Nam, Sẻ thường được nhắc như một vật liệu/quần thể thuộc cà phê vối. Tuy nhiên cần phân biệt tên dân gian với tên giống được chuẩn hoá." },
      { q: "Hạt Sẻ nhỏ có nghĩa chất lượng thấp không?", a: "Không. Kích thước hạt không tự động quyết định chất lượng cảm quan." },
      { q: "Cà phê Sẻ có thể làm Fine Robusta không?", a: "Có thể nghiên cứu và đánh giá, nhưng không thể khẳng định mọi cà phê Sẻ đều là Fine Robusta." }
    ],
    links: [
      { label: "Bài trước: F1 Hybrid là gì", href: "/kien-thuc/f1-hybrid-la-gi" },
      { label: "Bài kế: Bourbon và Typica khác nhau ở đâu", href: "/kien-thuc/bourbon-va-typica" }
    ]
  },
  {
    id: "bourbon-va-typica",
    anh: "",
    tag: "Kiến thức", docPhut: 7, mucDo: "Giống cà phê", thuTu: 4,
    tieuDe: "Bourbon và Typica khác nhau ở đâu? Hai “ông tổ” của Arabica hiện đại",
    dek: "Nếu chỉ nhớ hai cái tên khi bước vào thế giới Arabica, hãy nhớ Typica và Bourbon — không phải vì luôn ngon nhất, mà vì vị trí đặc biệt trong lịch sử di truyền.",
    than:
      "<p>Nếu bước vào thế giới Arabica mà chỉ nhớ hai cái tên, hãy nhớ: <b>Typica. Bourbon.</b> Không phải vì hai giống này luôn ngon nhất, mà bởi chúng nằm ở vị trí đặc biệt trong lịch sử di truyền của Arabica — rất nhiều câu chuyện về giống hiện đại bắt đầu từ đây.</p>" +
      "<h3>Typica là gì?</h3>" +
      "<p>Typica thuộc nhóm Bourbon–Typica và là một trong những dòng Arabica có ảnh hưởng lớn nhất. WCR mô tả Typica là một trong những cà phê có tầm quan trọng văn hoá và di truyền lớn nhất của <i>C. arabica</i>: cây cao, hạt tương đối lớn, tiềm năng chất lượng tốt, nhưng nhạy cảm với nhiều bệnh, đặc biệt gỉ sắt <span class='src'>(theo World Coffee Research)</span>.</p>" +
      "<h3>Bourbon là gì?</h3>" +
      "<p>Bourbon cũng thuộc nhóm di truyền nền tảng của Arabica, có nguồn gốc sâu xa từ vật liệu Arabica được đưa từ Yemen tới đảo Bourbon (nay là Réunion), rồi lan sang nhiều khu vực khác. WCR mô tả Bourbon là cây cao, năng suất tương đối thấp nhưng có tiềm năng chất lượng tách rất tốt, đặc biệt ở độ cao phù hợp <span class='src'>(theo World Coffee Research)</span>.</p>" +
      "<h3>Vậy Bourbon ngon hơn Typica?</h3>" +
      "<p>Không — đây là câu hỏi sai cách. Hai giống có đặc điểm di truyền và lịch sử khác nhau, nhưng chất lượng một ly không thể quyết định chỉ bằng tên giống. Một Typica được trồng, thu hái và sơ chế tốt có thể rất xuất sắc; một Bourbon ở điều kiện không phù hợp có thể không đặc biệt.</p>" +
      "<h3>Điểm khác biệt lớn nhất nằm ở cây</h3>" +
      "<p>Typica cao, Bourbon cũng cao; cả hai đều có hạn chế về năng suất và khả năng chống bệnh so với nhiều giống hiện đại. Vì vậy ngành cà phê bắt đầu tìm cách <b>giữ những đặc tính tốt, đồng thời cải thiện năng suất, hình dáng cây hoặc khả năng chống bệnh</b> — và đó là lúc những cái tên như Caturra, Pacas, Villa Sarchi, Mundo Novo, Catuai xuất hiện. Caturra là đột biến tự nhiên của Bourbon; Pacas cũng vậy; Mundo Novo hình thành từ lai tự nhiên giữa Bourbon và Typica <span class='src'>(theo World Coffee Research)</span>.</p>" +
      "<blockquote><p>Typica và Bourbon không chỉ là hai giống để uống. Chúng là hai chương lớn trong “gia phả” Arabica.</p></blockquote>",
    faq: [
      { q: "Typica và Bourbon có phải hai loài khác nhau?", a: "Không. Cả hai đều thuộc Coffea arabica." },
      { q: "Bourbon có phải cà phê Pháp không?", a: "Tên Bourbon gắn với đảo Bourbon, nay là Réunion. Dòng này có nguồn gốc sâu xa từ Yemen." },
      { q: "Caturra có liên quan Bourbon không?", a: "Có. Caturra là đột biến tự nhiên của Bourbon." },
      { q: "Giống nào ngon hơn?", a: "Không có câu trả lời tuyệt đối. Chất lượng một ly phụ thuộc cả chuỗi từ giống tới pha." }
    ],
    links: [
      { label: "Bài trước: Cà phê Sẻ là gì", href: "/kien-thuc/ca-phe-se" },
      { label: "Bài kế: Caturra là gì", href: "/kien-thuc/caturra-la-gi" }
    ],
    guTried: { giong: "Bourbon (Red Bourbon)", tenGoi: "The Married Beans — Red Bourbon Cầu Đất", href: "/review/married-beans-red-bourbon-cau-dat" }
  },
  {
    id: "caturra-la-gi",
    anh: "",
    tag: "Kiến thức", docPhut: 6, mucDo: "Giống cà phê", thuTu: 5,
    tieuDe: "Caturra là gì? Một đột biến nhỏ với ảnh hưởng lớn",
    dek: "Không phải phép lai phức tạp, cũng không tạo ra trong phòng thí nghiệm — Caturra là một đột biến tự nhiên của Bourbon, và nó thay đổi cách người ta trồng cà phê.",
    than:
      "<p>Có những thay đổi lớn bắt đầu từ một thay đổi rất nhỏ. Caturra là một ví dụ. Không phải một phép lai phức tạp, không phải một giống tạo ra trong phòng thí nghiệm — mà là <b>một đột biến tự nhiên của Bourbon</b>.</p>" +
      "<h3>Cây thấp hơn — nhưng chuyện lớn hơn</h3>" +
      "<p>Caturra được phát hiện tại Minas Gerais, Brazil, khoảng năm 1915–1918. Điểm nổi bật là một đột biến làm cây thấp và gọn hơn. WCR ghi nhận chính đặc điểm này tạo lợi thế quan trọng: cây có thể trồng gần nhau hơn và có nhiều cành thứ cấp trong cùng không gian <span class='src'>(theo World Coffee Research)</span>. Nghe đơn giản, nhưng với nông nghiệp đó là thay đổi cực kỳ quan trọng: nếu mỗi hecta bố trí được nhiều cây hơn, việc quản lý, chăm sóc và thu hoạch cũng thay đổi.</p>" +
      "<h3>Caturra không phải chỉ để uống</h3>" +
      "<p>Đây là điều người uống thường bỏ qua. Nhà chọn giống không chỉ nhìn hương vị, họ nhìn cả chiều cao cây, năng suất, mật độ trồng, khả năng chống bệnh, thích nghi, kích thước hạt và chất lượng. Caturra trở nên quan trọng vì nó giải được một bài toán sản xuất.</p>" +
      "<h3>Caturra trở thành “cha mẹ” của nhiều giống</h3>" +
      "<p>Một hậu duệ nổi tiếng nhất là <b>Catuai</b>, tạo ra từ Mundo Novo × Caturra <span class='src'>(theo World Coffee Research)</span>. Caturra cũng là vật liệu quan trọng trong nhiều chương trình lai tạo liên quan tới Catimor và các giống chống gỉ sắt. Vì vậy khi thấy Caturra trên một gói cà phê, bạn đang nhìn vào một giống có lịch sử rất dài.</p>" +
      "<h3>Caturra có ngon không?</h3>" +
      "<p>Có tiềm năng chất lượng tốt. Nhưng đừng biến tên giống thành lời quảng cáo: một giống có tiềm năng cao chỉ là điểm bắt đầu. Cùng một Caturra nhưng khác độ cao, đất, khí hậu, độ chín, sơ chế, rang thì ly cuối cùng có thể khác rất xa.</p>",
    faq: [
      { q: "Caturra có phải Bourbon không?", a: "Caturra là đột biến tự nhiên của Bourbon." },
      { q: "Tại sao Caturra thấp?", a: "Do một đột biến gene liên quan đến đặc tính lùn/gọn (compact)." },
      { q: "Caturra có năng suất cao hơn Bourbon không?", a: "Đặc điểm cây thấp cho phép trồng mật độ cao hơn, tạo lợi thế về năng suất trên diện tích." },
      { q: "Caturra có phổ biến ở Lâm Đồng không?", a: "Caturra và các hậu duệ của nó có vai trò quan trọng trong lịch sử Arabica Lâm Đồng; con số diện tích cụ thể cần dựa trên thống kê địa phương cập nhật." }
    ],
    links: [
      { label: "Bài trước: Bourbon và Typica", href: "/kien-thuc/bourbon-va-typica" },
      { label: "Bài kế: Mundo Novo", href: "/kien-thuc/mundo-novo" }
    ]
  },
  {
    id: "mundo-novo",
    anh: "",
    tag: "Kiến thức", docPhut: 6, mucDo: "Giống cà phê", thuTu: 6,
    tieuDe: "Mundo Novo: khi hai giống cà phê tự nhiên “gặp nhau”",
    dek: "Đôi khi con người không tạo ra giống mới — tự nhiên làm trước. Mundo Novo là lai tự nhiên của Bourbon và Typica, và trở thành cha mẹ của Catuai.",
    than:
      "<p>Một trong những điều thú vị nhất của di truyền cà phê là đôi khi con người không tạo ra giống mới — <b>tự nhiên làm trước</b>. Mundo Novo là một ví dụ.</p>" +
      "<h3>Mundo Novo là gì?</h3>" +
      "<p>Mundo Novo là kết quả của một phép lai tự nhiên giữa <b>Bourbon và Typica</b> tại Brazil. WCR ghi nhận cây được phát hiện năm 1943, sau đó được chọn lọc và phát triển tại Brazil, thuộc nhóm Bourbon–Typica <span class='src'>(theo World Coffee Research)</span>.</p>" +
      "<h3>Vì sao Mundo Novo quan trọng?</h3>" +
      "<p>Mundo Novo có cây cao, sinh trưởng mạnh và năng suất tốt so với một giống truyền thống; chất lượng tách tốt nhưng nhạy cảm với các bệnh quan trọng. Điểm đặc biệt hơn: Mundo Novo trở thành <b>một vật liệu lai tạo quan trọng</b>. Ví dụ nổi tiếng nhất: <b>Mundo Novo × Caturra = Catuai</b> <span class='src'>(theo World Coffee Research)</span>. Như vậy chỉ từ một phép lai tự nhiên giữa Bourbon và Typica, ngành cà phê có thêm nguồn vật liệu cho những giống về sau.</p>" +
      "<h3>Một cây cao có phải bất lợi?</h3>" +
      "<p>Không nhất thiết. Cây cao có thể mạnh và sinh trưởng tốt nhưng gây khó cho thu hoạch và quản lý. Đó là lý do các chương trình chọn giống thường tìm cách kết hợp ưu điểm của cây khỏe với đặc điểm cây thấp — Catuai là một ví dụ rõ ràng.</p>" +
      "<blockquote><p>Khi nói về “giống ngon”, đừng chỉ nhìn vào tách. Một giống có thể quan trọng vì nó là cha mẹ của giống khác.</p></blockquote>",
    faq: [
      { q: "Mundo Novo có phải giống lai không?", a: "Có. Nó hình thành từ lai tự nhiên giữa Bourbon và Typica." },
      { q: "Mundo Novo do ai tạo ra?", a: "Không phải phép lai nhân tạo ban đầu — nó được phát hiện từ một phép lai tự nhiên tại Brazil, sau đó được chọn lọc và phát triển bởi IAC." },
      { q: "Mundo Novo liên quan Catuai thế nào?", a: "Catuai được tạo từ Mundo Novo × Caturra." }
    ],
    links: [
      { label: "Bài trước: Caturra là gì", href: "/kien-thuc/caturra-la-gi" },
      { label: "Bài kế: Vì sao Cầu Đất trồng được Arabica", href: "/kien-thuc/cau-dat-trong-arabica" }
    ]
  },
  {
    id: "cau-dat-trong-arabica",
    anh: "assets/img/regions/cau-dat.jpg",
    tag: "Kiến thức", docPhut: 6, mucDo: "Giống cà phê", thuTu: 7,
    tieuDe: "Vì sao Cầu Đất trồng được Arabica còn nhiều vùng Việt Nam thì không?",
    dek: "Arabica không chỉ là câu chuyện về giống, mà là câu chuyện về môi trường sống. Cầu Đất là nơi ở Việt Nam cho thấy điều đó rõ nhất.",
    than:
      "<p>Có một hiểu lầm rất phổ biến: <b>“Arabica ngon nên đem đi đâu trồng cũng được.”</b> Không. Arabica không chỉ là câu chuyện về giống — nó là câu chuyện về <b>môi trường sống</b>. Và Cầu Đất là một trong những nơi ở Việt Nam cho thấy điều đó rõ nhất.</p>" +
      "<h3>Arabica thích điều kiện khác Robusta</h3>" +
      "<p>Arabica thường phù hợp hơn với những vùng có điều kiện mát và độ cao tương đối lớn. Điều đó không có nghĩa cứ càng cao càng ngon — mà nghĩa là giống cần được đặt trong <b>một tổ hợp khí hậu phù hợp</b>: nhiệt độ, lượng mưa, mùa khô, đất, ánh sáng và độ cao cùng tác động lên cây.</p>" +
      "<h3>Cầu Đất có gì đặc biệt?</h3>" +
      "<p>Cầu Đất nằm ở khu vực Đà Lạt, Lâm Đồng và từ lâu gắn với lịch sử Arabica Việt Nam. Theo tư liệu địa phương, Arabica đã được trồng ở Lâm Đồng từ thời Pháp và Cầu Đất là một vùng Arabica quan trọng, trong đó từng tồn tại các vật liệu như Typica và Bourbon <span class='src'>(theo tư liệu địa phương)</span>. Điều đáng chú ý: <b>không phải toàn bộ Lâm Đồng có điều kiện giống nhau</b> — Cầu Đất khác Bảo Lộc, Bảo Lộc khác Lâm Hà, Lâm Hà lại khác Lạc Dương.</p>" +
      "<blockquote><p>Không thể nói “Lâm Đồng trồng Arabica được”. Câu đúng hơn là: một số vùng sinh thái của Lâm Đồng có điều kiện phù hợp cho Arabica.</p></blockquote>" +
      "<h3>Vậy tại sao Cầu Đất nổi tiếng?</h3>" +
      "<p>Không chỉ vì độ cao. Lịch sử canh tác lâu năm, khí hậu, giống, đất, kỹ thuật và hệ sinh thái sản xuất cùng tạo nên danh tiếng. Đây cũng là lý do khi đánh giá một vùng cà phê, không nên chỉ lấy một con số độ cao rồi kết luận.</p>" +
      "<h3>Bài học quan trọng</h3>" +
      "<p>Một giống cà phê là <b>tiềm năng</b>. Một terroir phù hợp biến tiềm năng đó thành <b>khả năng thực tế</b>. Còn chất lượng cuối cùng lại phụ thuộc thêm vào con người.</p>",
    faq: [
      { q: "Có phải Arabica chỉ trồng được ở Cầu Đất?", a: "Không. Arabica được trồng ở nhiều vùng cao khác của Việt Nam phù hợp điều kiện." },
      { q: "Lâm Hà có trồng Arabica không?", a: "Có những vùng và mô hình sản xuất Arabica, nhưng điều kiện từng tiểu vùng cần được đánh giá riêng." },
      { q: "Độ cao có quyết định chất lượng không?", a: "Không. Độ cao chỉ là một biến số trong hệ sinh thái trồng cà phê." },
      { q: "Cầu Đất có phải toàn bộ là Typica/Bourbon?", a: "Không. Cầu Đất hiện có nhiều vật liệu Arabica khác nhau." }
    ],
    links: [
      { label: "Bài trước: Mundo Novo", href: "/kien-thuc/mundo-novo" },
      { label: "Bài kế: Fine Robusta là gì", href: "/kien-thuc/fine-robusta-la-gi" },
      { label: "Vùng cà phê Cầu Đất", href: "/vung-trong/cau-dat" }
    ],
    guTried: { giong: "Arabica Cầu Đất", tenGoi: "Dehavi — 100% Arabica Cầu Đất Pha Máy", href: "/review/dehavi-arabica-pha-may" }
  },
  {
    id: "fine-robusta-la-gi",
    anh: "assets/img/products/bui-fine-robusta.jpg",
    tag: "Kiến thức", docPhut: 6, mucDo: "Giống cà phê", thuTu: 8,
    tieuDe: "Fine Robusta là gì? Khi Robusta không còn được bán chỉ bằng giá",
    dek: "Fine Robusta không phải một giống — đó là phân khúc chất lượng cao của Canephora. Giống tốt chỉ là điểm bắt đầu; cả một chuỗi sản xuất mới tạo nên nó.",
    than:
      "<p>Robusta từng bị gắn với một hình ảnh rất đơn giản: <b>đắng, mạnh, nhiều caffeine, giá thấp.</b> Nhưng câu chuyện đang thay đổi. Ngày càng nhiều người hỏi: Robusta có thể ngon đến đâu nếu được làm đúng? Đó là nơi khái niệm <b>Fine Robusta</b> xuất hiện.</p>" +
      "<h3>Fine Robusta không phải một giống</h3>" +
      "<p>Đây là điều phải nói trước. Fine Robusta không phải tên giống — nó là cách nói về <b>phân khúc chất lượng cao của cà phê Canephora/Robusta</b>. Một lô Robusta muốn được đánh giá cao không thể chỉ dựa vào giống; nó cần một chuỗi sản xuất tốt.</p>" +
      "<h3>Giống tốt chỉ là điểm bắt đầu</h3>" +
      "<p>Việt Nam đã có nhiều dòng Robusta được WASI chọn tạo và đưa vào sản xuất như TR4, TR5, TR6, TR7, TR8, TR9, TR11, TR12, TR13, TRS1… theo những mục tiêu như năng suất, kích thước hạt, thích nghi và khả năng chống chịu <span class='src'>(theo WASI)</span>. Nhưng <b>TR4 không tự động = Fine Robusta</b>; TR9 cũng vậy; Xanh Lùn cũng vậy. Giống chỉ tạo ra <b>nền nguyên liệu</b>.</p>" +
      "<h3>Vậy Fine Robusta cần gì?</h3>" +
      "<p>Một lô chất lượng cao thường phải kiểm soát tốt: quả chín, thu hái, phân loại, sơ chế, lên men (nếu có), phơi, bảo quản, rang và pha. Nếu quả xanh, quả khô, quả lỗi lẫn quá nhiều, ngay cả giống tốt cũng khó cứu.</p>" +
      "<h3>Đây là cơ hội lớn của Việt Nam</h3>" +
      "<p>Việt Nam là cường quốc Robusta. Vấn đề không còn chỉ là “làm sao sản xuất nhiều hơn?”, mà là <b>“làm sao tạo ra nhiều giá trị hơn từ mỗi kilogram?”</b>. Nếu một lô Robusta chứng minh được chất lượng bằng dữ liệu cảm quan, nguồn gốc, giống, quy trình và chất lượng vật lý, nó có thể bước ra khỏi cuộc chơi chỉ dựa trên giá hàng hoá.</p>",
    faq: [
      { q: "Fine Robusta có phải giống mới không?", a: "Không. Đó là cách nói về phân khúc chất lượng cao của Robusta, không phải tên giống." },
      { q: "Robusta có thể có hương trái cây không?", a: "Có. Hương vị phụ thuộc vào giống, môi trường, sơ chế, rang và pha." },
      { q: "TR4 có phải Fine Robusta không?", a: "Không tự động. TR4 là một giống/vật liệu Robusta; Fine Robusta là đánh giá về chất lượng của lô cà phê." },
      { q: "Việt Nam có lợi thế gì?", a: "Việt Nam có nền sản xuất Robusta rất lớn, hệ thống giống chọn lọc và kinh nghiệm canh tác lâu năm. WASI hiện có nhiều giống Robusta đã đưa vào sản xuất." }
    ],
    links: [
      { label: "Bài trước: Vì sao Cầu Đất trồng được Arabica", href: "/kien-thuc/cau-dat-trong-arabica" },
      { label: "Bài kế: Pacamara là gì", href: "/kien-thuc/pacamara-la-gi" },
      { label: "Robusta không chỉ có vị đắng (Canephora 2025)", href: "/kien-thuc/vong-tron-huong-vi-robusta-2025" }
    ],
    guTried: { giong: "Fine Robusta", tenGoi: "Bui Coffee Supply — Fine Robusta Nam Ban", href: "/review/bui-fine-robusta-nam-ban" }
  },
  {
    id: "pacamara-la-gi",
    anh: "assets/img/products/son-pacamara-microlot.webp",
    tag: "Kiến thức", docPhut: 6, mucDo: "Giống cà phê", thuTu: 9,
    tieuDe: "Pacamara là gì? Vì sao một giống cà phê hạt rất lớn lại nổi tiếng trong specialty?",
    dek: "Pacas × Maragogipe = Pacamara. Hạt rất lớn, tiềm năng chất lượng cao — nhưng hạt to không có nghĩa ngon hơn.",
    than:
      "<p>Có những giống nhìn vào hạt đã thấy khác thường. Pacamara là một trong số đó. Tên Pacamara nghe như một cái tên riêng, nhưng thực ra nó kể luôn câu chuyện di truyền: <b>Pacas + Maragogipe = Pacamara.</b></p>" +
      "<h3>Pacas là gì?</h3>" +
      "<p>Pacas là một đột biến tự nhiên của Bourbon, đáng chú ý ở đặc điểm cây thấp hơn Bourbon. WCR ghi nhận Pacas được phát hiện ở El Salvador năm 1949 và sau đó được chọn lọc <span class='src'>(theo World Coffee Research)</span>.</p>" +
      "<h3>Maragogipe thì sao?</h3>" +
      "<p>Maragogipe nổi tiếng với <b>kích thước hạt rất lớn</b>. Khi hai nguồn vật liệu này kết hợp, Pacamara ra đời. WCR xác nhận Pacamara có nguồn gốc từ phép lai Pacas × Maragogipe và được phát triển tại El Salvador <span class='src'>(theo World Coffee Research)</span>.</p>" +
      "<h3>Vì sao Pacamara được chú ý?</h3>" +
      "<p>Một phần vì kích thước hạt. Nhưng điều khiến specialty quan tâm hơn là <b>tiềm năng chất lượng trong tách</b>. WCR ghi nhận Pacamara có khả năng tạo ra chất lượng tách đặc biệt, đồng thời cảnh báo nó có tính không đồng nhất và dễ bị bệnh gỉ sắt <span class='src'>(theo World Coffee Research)</span>. Đây là một ví dụ rất hay về trade-off: một giống có thể rất thú vị về chất lượng nhưng đồng thời khó trồng hơn.</p>" +
      "<h3>Hạt to có ngon hơn không?</h3>" +
      "<p>Không. Đây là một trong những hiểu lầm phổ biến nhất. Kích thước hạt chỉ là một đặc điểm vật lý; không có quy luật “hạt càng to → càng ngon”. Pacamara đáng chú ý không chỉ vì hạt lớn, mà vì toàn bộ câu chuyện di truyền và tiềm năng cảm quan của nó.</p>",
    faq: [
      { q: "Pacamara là lai của gì?", a: "Pacas × Maragogipe." },
      { q: "Pacas là gì?", a: "Một đột biến tự nhiên của Bourbon, cây thấp hơn Bourbon." },
      { q: "Pacamara có phải specialty không?", a: "Tên giống không quyết định specialty. Một lô Pacamara cụ thể cần được đánh giá chất lượng." },
      { q: "Hạt Pacamara có lớn không?", a: "Có, đây là một trong những đặc điểm nổi bật của giống." }
    ],
    links: [
      { label: "Bài trước: Fine Robusta là gì", href: "/kien-thuc/fine-robusta-la-gi" },
      { label: "Bài kế: Xanh Lùn, TR4, TR9", href: "/kien-thuc/xanh-lun-tr4-tr9" }
    ],
    guTried: { giong: "Pacamara", tenGoi: "Sơn Pacamara — Micro-lot (Pacamara)", href: "/review/son-pacamara-pacamara" }
  },
  {
    id: "xanh-lun-tr4-tr9",
    tag: "Kiến thức", docPhut: 6, mucDo: "Giống cà phê", thuTu: 10,
    tieuDe: "Xanh Lùn, TR4, TR9 là gì? Vì sao Việt Nam phải chọn lại giống Robusta?",
    dek: "Ba cái tên rất dễ gặp ở Tây Nguyên — nhưng chúng không cùng một nhóm, và “Xanh Lùn” trên bao bì không tự động là nguồn giống được xác thực.",
    than:
      "<p>Nếu bạn đi qua vùng cà phê Tây Nguyên, ba cái tên rất dễ gặp là <b>TR4, TR9 và Xanh Lùn</b>. Nhưng chúng không phải một nhóm giống hoàn toàn giống nhau. Và càng không nên gom tất cả thành “Robusta ngon”.</p>" +
      "<h3>TR4 là gì?</h3>" +
      "<p>TR4 là một dòng Robusta được WASI chọn lọc và đưa vào sản xuất. WASI ghi nhận TR4 thuộc nhóm các giống Robusta được công nhận chính thức, nổi bật về năng suất, kích thước hạt và khả năng thích nghi <span class='src'>(theo WASI)</span>. Nó trở nên phổ biến vì phù hợp với nhu cầu tái canh và sản xuất quy mô lớn.</p>" +
      "<h3>TR9 thì sao?</h3>" +
      "<p>TR9 cũng là giống Robusta được WASI chọn lọc. WASI xếp TR9 cùng TR11 và TR12 trong nhóm có thời gian chín trung bình đến hơi muộn, năng suất cao trong điều kiện khảo nghiệm <span class='src'>(theo WASI)</span>. Điều này quan trọng trong sản xuất: không phải lúc nào người trồng cũng muốn tất cả cây chín cùng một thời điểm. Có các giống khác nhau về thời gian chín giúp tổ chức mùa vụ linh hoạt hơn.</p>" +
      "<h3>Còn Xanh Lùn?</h3>" +
      "<p>Xanh Lùn là một câu chuyện khác. Tên này được dùng cho vật liệu Robusta có đặc điểm cây thấp, tán gọn. Nhưng đây cũng là nơi người mua giống phải cẩn thận: WASI từng cảnh báo rằng họ không bán giống Xanh Lùn, và từng có tình trạng thị trường dùng tên WASI gây hiểu nhầm <span class='src'>(theo Báo Đắk Lắk)</span>.</p>" +
      "<blockquote>“Xanh Lùn” trên bao bì không tự động đồng nghĩa với nguồn giống được xác thực.</blockquote>" +
      "<h3>Vì sao Việt Nam phải chọn giống?</h3>" +
      "<p>Cây cà phê sống nhiều năm. Nếu chọn sai giống, người trồng không thể dễ dàng sửa sai sau một vụ. Giống ảnh hưởng đến:</p>" +
      "<ul><li>năng suất;</li><li>kích thước hạt;</li><li>thời gian chín;</li><li>khả năng chống bệnh;</li><li>khả năng thích nghi;</li><li>chi phí chăm sóc;</li><li>và cuối cùng là hiệu quả kinh tế.</li></ul>" +
      "<p>WASI hiện công bố một hệ thống lớn các giống Robusta được chọn tạo và chuyển giao sản xuất <span class='src'>(theo Cục Thông tin, Thống kê KH&amp;CN)</span>.</p>",
    faq: [
      { q: "TR4 và TR9 có phải giống nhau?", a: "Không. Đây là hai dòng Robusta khác nhau, khác cả về thời gian chín." },
      { q: "TR4 có phải giống tốt nhất?", a: "Không có “tốt nhất” cho mọi vùng. Giống phù hợp phụ thuộc điều kiện cụ thể." },
      { q: "Xanh Lùn có phải giống của WASI?", a: "Tên Xanh Lùn xuất hiện trong hệ thống giống Robusta Việt Nam, nhưng nguồn gốc và tình trạng công nhận của từng vật liệu cần được kiểm tra cụ thể; không nên dựa chỉ vào nhãn thương mại." },
      { q: "Giống có ảnh hưởng đến chất lượng cà phê không?", a: "Có, nhưng chất lượng cuối cùng còn phụ thuộc toàn bộ hệ thống sản xuất." }
    ],
    links: [
      { label: "Bài trước: Pacamara là gì", href: "/kien-thuc/pacamara-la-gi" },
      { label: "Bài kế: Typica là gì", href: "/kien-thuc/typica-la-gi" },
      { label: "Kết quả nghiên cứu & chuyển giao giống của WASI", href: "https://wasi.org.vn/mot-so-ket-qua-nghien-cuu-khoa-hoc-va-chuyen-giao-cong-nghe-noi-bat-phuc-vu-phat-trien-nong-nghiep-tai-tay-nguyen-cua-vien-khoa-hoc-ky-thuat-nong-lam-nghiep-tay-nguyen/" }
    ]
  },
  {
    id: "typica-la-gi",
    anh: "assets/img/regions/cau-dat.jpg",
    tag: "Kiến thức", docPhut: 5, mucDo: "Giống cà phê", thuTu: 11,
    tieuDe: "Typica là gì? Giống cà phê đã đi vòng quanh thế giới như thế nào?",
    dek: "Có giống nổi tiếng vì giá. Typica nổi tiếng vì lịch sử — và vì nó là một trong những “ông tổ” di truyền của Arabica hiện đại.",
    than:
      "<p>Có những giống cà phê nổi tiếng vì giá. Typica nổi tiếng vì <b>lịch sử</b>. Nếu muốn hiểu vì sao Arabica ngày nay có hàng chục cái tên khác nhau, Typica là một trong những điểm bắt đầu tốt nhất.</p>" +
      "<h3>Typica đi từ đâu?</h3>" +
      "<p>Câu chuyện của Typica gắn với lịch sử lan truyền Arabica từ Yemen sang nhiều khu vực trồng cà phê trên thế giới. Từ các trung tâm cà phê ban đầu, vật liệu Typica theo các tuyến thương mại và thuộc địa tới châu Á, rồi sang châu Mỹ. Qua hàng trăm năm, nó trở thành một trong những dòng Arabica có ảnh hưởng lớn nhất. WCR xếp Typica trong nhóm Bourbon–Typica và mô tả nó là một trong những Arabica quan trọng nhất về mặt văn hóa và di truyền <span class='src'>(theo World Coffee Research)</span>.</p>" +
      "<h3>Vì sao Typica vẫn tồn tại?</h3>" +
      "<p>Bởi nó có chất lượng. Nhưng đồng thời nó có nhược điểm: <b>cây cao và nhạy cảm với bệnh</b>. Trong nông nghiệp thương mại, đây là vấn đề lớn — năng suất không phải lúc nào cũng cao, thu hoạch khó hơn, rủi ro bệnh cao hơn. Vì vậy ngành cà phê dần phát triển nhiều giống mới.</p>" +
      "<h3>Nhưng Typica chưa bao giờ biến mất</h3>" +
      "<p>Bởi nó vẫn là một nguồn gene quan trọng. Một giống có thể không chiếm diện tích lớn nhưng vẫn cực kỳ quan trọng đối với lịch sử cà phê. Đó là trường hợp của Typica.</p>" +
      "<h3>Typica và Cầu Đất</h3>" +
      "<p>Ở Việt Nam, Typica gắn với lịch sử Arabica ở Cầu Đất và Lâm Đồng. Một phần giá trị của những cây Typica lâu năm không chỉ nằm ở số kilogram cà phê chúng tạo ra — nó còn nằm ở <b>di sản di truyền và lịch sử canh tác</b>. Đó là lý do những vườn Arabica cũ đôi khi đáng được nhìn như một tài sản di truyền chứ không chỉ là một khu đất sản xuất.</p>",
    faq: [
      { q: "Typica có phải loài cà phê không?", a: "Không. Typica là một giống/nhóm giống trong loài Coffea arabica." },
      { q: "Typica có ngon không?", a: "Có tiềm năng chất lượng cao, nhưng không phải mọi lô Typica đều ngon." },
      { q: "Typica có năng suất cao không?", a: "Thông thường năng suất không phải lợi thế chính của Typica." },
      { q: "Typica có còn quan trọng không?", a: "Rất quan trọng về lịch sử và di truyền. WCR xếp nó vào nhóm Arabica có ý nghĩa văn hóa và di truyền lớn." }
    ],
    links: [
      { label: "Bài trước: Xanh Lùn, TR4, TR9", href: "/kien-thuc/xanh-lun-tr4-tr9" },
      { label: "Bài kế: SL28 là gì", href: "/kien-thuc/sl28-la-gi" },
      { label: "Typica trên World Coffee Research", href: "https://varieties.worldcoffeeresearch.org/varieties/typica" }
    ],
    guTried: { giong: "Typica", tenGoi: "Fruit Mood — Special Blend (có Typica)", href: "/review/son-pacamara-fruit-mood" }
  },
  {
    id: "sl28-la-gi",
    tag: "Kiến thức", docPhut: 5, mucDo: "Giống cà phê", thuTu: 12,
    tieuDe: "SL28 là gì? Vì sao một giống cà phê có thể tạo nên danh tiếng cho Kenya?",
    dek: "SL28 không phải giống “tự nhiên” mà là kết quả chọn lọc — năng suất thấp nhưng tiềm năng chất lượng tách rất cao.",
    than:
      "<p>Có những cái tên khi nhắc tới là người uống specialty lập tức nghĩ tới một quốc gia. <b>SL28 → Kenya.</b> Tất nhiên Kenya không chỉ có SL28, nhưng SL28 đã trở thành một phần rất quan trọng của hình ảnh cà phê Kenya.</p>" +
      "<h3>SL28 không phải giống “tự nhiên”</h3>" +
      "<p>SL28 là kết quả của quá trình chọn lọc. WCR ghi nhận nó được chọn tại Scott Agricultural Laboratories ở Kenya trong những năm 1930; một cây từ quần thể được gọi là Tanganyika Drought Resistant đã được chọn năm 1935 <span class='src'>(theo World Coffee Research)</span>. Mục tiêu ban đầu không đơn giản là “tạo ra cà phê thơm” — người ta quan tâm tới năng suất, chất lượng, khả năng chịu hạn và khả năng chống bệnh.</p>" +
      "<h3>Điều đặc biệt của SL28</h3>" +
      "<p>SL28 là cây cao, hạt lớn, năng suất không phải điểm mạnh. Nhưng WCR đánh giá nó có <b>tiềm năng chất lượng tách rất tốt</b> và khả năng chịu hạn đáng chú ý <span class='src'>(theo World Coffee Research)</span>. Đây là một trade-off rất rõ: năng suất không cao nhưng chất lượng có thể rất tốt.</p>" +
      "<h3>Tại sao SL28 nổi tiếng?</h3>" +
      "<p>Không chỉ vì gene, mà vì gene đó gặp một môi trường phù hợp. Kenya có những vùng cao, khí hậu và hệ thống sản xuất tạo điều kiện cho các giống như SL28 thể hiện đặc tính cảm quan. Và từ đó hình thành một “ngôn ngữ hương vị” mà người uống trên thế giới liên tưởng đến cà phê Kenya.</p>",
    faq: [
      { q: "SL28 có phải giống Ethiopia không?", a: "Không. Nó được chọn lọc tại Kenya." },
      { q: "SL28 có phải cây năng suất cao không?", a: "Không. WCR xếp tiềm năng năng suất của SL28 ở mức thấp." },
      { q: "SL28 có chất lượng cao không?", a: "Có tiềm năng chất lượng tách rất tốt trong điều kiện phù hợp." },
      { q: "SL28 có thể trồng ở Việt Nam không?", a: "Có thể có các thử nghiệm và mô hình trồng, nhưng không nên mặc định rằng môi trường Việt Nam sẽ tạo ra profile giống Kenya." }
    ],
    links: [
      { label: "Bài trước: Typica là gì", href: "/kien-thuc/typica-la-gi" },
      { label: "Bài kế: SL28 và SL34 khác nhau ở đâu", href: "/kien-thuc/sl28-va-sl34" },
      { label: "SL28 trên World Coffee Research", href: "https://varieties.worldcoffeeresearch.org/varieties/sl28" }
    ]
  },
  {
    id: "sl28-va-sl34",
    tag: "Kiến thức", docPhut: 5, mucDo: "Giống cà phê", thuTu: 13,
    tieuDe: "SL28 và SL34: Hai giống Kenya khác nhau ở đâu?",
    dek: "Hay được nhắc cùng nhau, nhưng đây là hai giống có nền di truyền khác nhau — không phải một dòng chia đôi.",
    than:
      "<p>SL28 và SL34 thường được nhắc cùng nhau. Nhưng chúng không phải một giống. Tên “SL” đến từ <b>Scott Agricultural Laboratories</b>, nơi nhiều cây cà phê được chọn lọc trong chương trình nghiên cứu Kenya.</p>" +
      "<h3>SL28</h3>" +
      "<p>SL28 được chọn năm 1935 từ một cây thuộc quần thể Tanganyika Drought Resistant. WCR ghi nhận nó có nguồn gốc Bourbon-related và có tiềm năng chất lượng tách rất tốt <span class='src'>(theo World Coffee Research)</span>.</p>" +
      "<h3>SL34</h3>" +
      "<p>SL34 cũng được chọn tại Scott Agricultural Laboratories trong giai đoạn cuối những năm 1930. WCR xếp SL34 vào nhóm Bourbon–Typica nhưng có nền di truyền Typica-related, và ghi nhận nó nổi bật về tiềm năng chất lượng tách <span class='src'>(theo World Coffee Research)</span>.</p>" +
      "<h3>Vậy tại sao hai cái tên này hay đi cùng?</h3>" +
      "<p>Bởi cả hai đều trở thành những giống Arabica quan trọng của Kenya. Nhưng chúng không có cùng lịch sử di truyền: SL28 gắn với lựa chọn từ Tanganyika Drought Resistant, còn SL34 có nền Typica-like.</p>" +
      "<h3>Người uống có cần phân biệt?</h3>" +
      "<p>Nếu chỉ uống cà phê hàng ngày: không cần. Nhưng nếu muốn hiểu specialty, đây là một bài học rất hay. Một quốc gia có thể xây dựng danh tiếng không chỉ bằng một “vùng trồng”, mà bằng <b>giống + khí hậu + canh tác + sơ chế + hệ thống đấu giá + văn hóa chất lượng</b>. Kenya là một ví dụ điển hình.</p>",
    faq: [
      { q: "SL28 và SL34 có phải cùng giống?", a: "Không. Đây là hai giống riêng." },
      { q: "SL34 có phải hậu duệ trực tiếp của SL28?", a: "Không nên mô tả đơn giản như vậy. WCR ghi nhận hai giống có nền di truyền khác nhau." },
      { q: "Giống nào ngon hơn?", a: "Không thể kết luận tuyệt đối; còn phụ thuộc vùng trồng và cách sản xuất." }
    ],
    links: [
      { label: "Bài trước: SL28 là gì", href: "/kien-thuc/sl28-la-gi" },
      { label: "Bài kế: Gesha là gì", href: "/kien-thuc/gesha-la-gi" },
      { label: "SL34 trên World Coffee Research", href: "https://varieties.worldcoffeeresearch.org/varieties/sl34" }
    ]
  },
  {
    id: "gesha-la-gi",
    tag: "Kiến thức", docPhut: 6, mucDo: "Giống cà phê", thuTu: 14,
    tieuDe: "Gesha là gì? Vì sao một giống cà phê Ethiopia lại trở thành biểu tượng của Panama?",
    dek: "Nguồn gốc ở Ethiopia, danh tiếng nổ ra ở Panama — nhưng một giống nổi tiếng không biến mọi lô thành cà phê xuất sắc.",
    than:
      "<p>Có lẽ không cái tên nào trong specialty coffee tạo ra nhiều tò mò như <b>Gesha</b>. Giá cao. Hương hoa. Nhài. Đào. Những cuộc đấu giá hàng chục, thậm chí hàng trăm USD/kg. Nhưng câu chuyện thật sự thú vị hơn giá.</p>" +
      "<h3>Gesha không sinh ra ở Panama</h3>" +
      "<p>Nguồn gốc của vật liệu Gesha nằm ở Ethiopia. Sau đó nó được đưa qua các chương trình nghiên cứu và cuối cùng tới Panama. WCR ghi nhận dòng Geisha Panama nổi tiếng có nguồn gốc từ T2722 và có sự khác biệt di truyền rõ ràng so với nhiều vật liệu khác cũng được gọi là Geisha/Gesha <span class='src'>(theo World Coffee Research)</span>.</p>" +
      "<h3>Tại sao Panama làm Gesha nổi tiếng?</h3>" +
      "<p>Bởi một số cây Gesha tại Panama thể hiện chất lượng tách cực kỳ nổi bật khi được quản lý tốt ở độ cao phù hợp. Năm 2005, gia đình Peterson tại Boquete đưa Gesha vào cuộc thi Best of Panama và đấu giá; nó nhận điểm rất cao và phá kỷ lục giá cà phê xanh thời điểm đó <span class='src'>(theo World Coffee Research)</span>. Từ đó: <b>Gesha + Panama = một biểu tượng specialty.</b></p>" +
      "<h3>Nhưng đây là điểm quan trọng</h3>" +
      "<p>Không phải mọi cây mang tên Gesha đều giống nhau. WCR cảnh báo có sự nhầm lẫn đáng kể quanh tên Geisha/Gesha vì nhiều vật liệu khác nhau đã được gọi bằng tên này. Đây là lý do <b>truy xuất nguồn gốc vật liệu giống</b> rất quan trọng.</p>" +
      "<h3>Gesha có phải giống ngon nhất thế giới?</h3>" +
      "<p>Không. Nó là một giống có khả năng tạo ra những lô rất đặc biệt. Đó là hai chuyện khác nhau — một giống nổi tiếng không biến mọi lô thành cà phê xuất sắc.</p>",
    faq: [
      { q: "Gesha hay Geisha?", a: "Cả hai cách viết đều được sử dụng. WCR ghi nhận “Geisha” xuất hiện lâu trong hồ sơ giống, trong khi nhiều người trong ngành thích “Gesha” vì liên hệ với vùng Gesha ở Ethiopia." },
      { q: "Gesha có nguồn gốc Panama không?", a: "Không. Nguồn gốc sâu xa nằm ở Ethiopia." },
      { q: "Tại sao Gesha Panama đắt?", a: "Một phần vì chất lượng cảm quan đặc biệt của các lô tốt, độ hiếm, danh tiếng và thị trường đấu giá." },
      { q: "Gesha có hương hoa không?", a: "Các dòng Gesha Panama chất lượng cao thường được mô tả với đặc tính hoa, nhài và trái cây như đào." }
    ],
    links: [
      { label: "Bài trước: SL28 và SL34", href: "/kien-thuc/sl28-va-sl34" },
      { label: "Bài kế: Ombligon là gì", href: "/kien-thuc/ombligon-la-gi" },
      { label: "Geisha (Panama) trên World Coffee Research", href: "https://varieties.worldcoffeeresearch.org/varieties/geisha-panama" }
    ]
  },
  {
    id: "ombligon-la-gi",
    tag: "Kiến thức", docPhut: 5, mucDo: "Giống cà phê", thuTu: 15,
    tieuDe: "Ombligon là gì? Vì sao một giống cà phê địa phương ở Colombia được chú ý?",
    dek: "Không phải giống nổi tiếng nào cũng có hàng trăm năm hồ sơ. Ombligon nổi lên từ cộng đồng sản xuất — và là ví dụ cho xu hướng specialty coi trọng nguồn gốc.",
    than:
      "<p>Không phải giống cà phê nổi tiếng nào cũng có lịch sử hàng trăm năm được các viện nghiên cứu ghi chép đầy đủ. Có những cái tên nổi lên từ chính cộng đồng sản xuất địa phương. <b>Ombligon</b> là một trường hợp thú vị.</p>" +
      "<h3>Cái tên nghe rất lạ</h3>" +
      "<p>“Ombligo” trong tiếng Tây Ban Nha nghĩa là <b>rốn</b>. Tên Ombligon gắn với hình dạng đặc trưng của quả/hạt được người trồng địa phương nhận biết. Nó được biết đến tại vùng Huila, Colombia.</p>" +
      "<h3>Vì sao specialty quan tâm?</h3>" +
      "<p>Bởi một số lô Ombligon cho thấy profile cảm quan rất khác biệt và nổi bật. Đây là kiểu câu chuyện specialty rất thích: một vật liệu địa phương → được người sản xuất chăm sóc đặc biệt → tạo ra một profile khác thường → thị trường bắt đầu chú ý. Nhưng cần rất cẩn thận: không nên biến nó thành “giống ngon nhất Colombia”, cũng không nên nói mọi cây Ombligon đều có một profile cố định.</p>" +
      "<h3>Điều quan trọng nhất là nguồn gốc</h3>" +
      "<p>Một trong những điều làm specialty hiện đại thay đổi là người mua ngày càng quan tâm đến <b>identity của vật liệu</b>. Trước đây chỉ cần “Colombia”. Bây giờ người mua có thể muốn biết vùng nào, farm nào, giống nào, độ cao nào, sơ chế nào, và đôi khi là dòng di truyền nào. Ombligon là ví dụ cho xu hướng đó.</p>" +
      "<h3>Bài học cho Việt Nam</h3>" +
      "<p>Việt Nam cũng có những vật liệu địa phương có thể đáng được nghiên cứu: Sẻ, những dòng Robusta bản địa, các quần thể Arabica cũ, các dòng được chọn lọc tại địa phương. Không phải tất cả đều trở thành “Gesha thứ hai”. Nhưng có thể có những câu chuyện riêng. Và specialty đang ngày càng trả tiền cho <b>sự khác biệt có thể chứng minh</b>.</p>",
    faq: [
      { q: "Ombligon là gì?", a: "Một vật liệu/giống Arabica được biết đến tại Huila, Colombia." },
      { q: "Tên Ombligon nghĩa là gì?", a: "Gắn với “ombligo”, nghĩa là rốn — theo hình dạng đặc trưng của quả/hạt." },
      { q: "Ombligon có phải giống lai F1 không?", a: "Không nên mặc định như vậy. Đây là một vật liệu địa phương có lịch sử và phân loại phức tạp hơn." }
    ],
    links: [
      { label: "Bài trước: Gesha là gì", href: "/kien-thuc/gesha-la-gi" },
      { label: "Bài kế: Centroamericano H1 là gì", href: "/kien-thuc/centroamericano-h1" },
      { label: "Danh mục giống Arabica — World Coffee Research", href: "https://varieties.worldcoffeeresearch.org/arabica/varieties" }
    ]
  },
  {
    id: "centroamericano-h1",
    tag: "Kiến thức", docPhut: 5, mucDo: "Giống cà phê", thuTu: 16,
    tieuDe: "Centroamericano H1 là gì? Một giống cà phê có thể vừa khỏe vừa ngon không?",
    dek: "F1 hybrid ra đời để giải bài toán khó nhất của chọn giống: một cây vừa khỏe, vừa năng suất, vừa có tiềm năng chất lượng.",
    than:
      "<p>Trong chọn giống cà phê có một bài toán rất khó: <b>làm sao có một cây vừa khỏe vừa cho cà phê ngon?</b> Nếu chỉ cần năng suất, việc chọn giống có thể đơn giản hơn. Nếu chỉ cần chất lượng tách, cũng có thể chọn những dòng nổi tiếng. Nhưng nông dân cần một cây sống được, sản xuất được và vẫn tạo ra sản phẩm có giá trị. Đó là lý do F1 hybrid trở nên hấp dẫn.</p>" +
      "<h3>Centroamericano H1</h3>" +
      "<p>Centroamericano, thường gọi là H1, là một F1 hybrid thuộc Arabica, nằm trong nhóm F1 được phát triển thông qua các chương trình hợp tác nghiên cứu cà phê Trung Mỹ. WCR liệt kê Centroamericano cùng Starmaya, Milenio, Mundo Maya, Casiopea và Ruiru 11 trong nhóm F1 hybrid <span class='src'>(theo World Coffee Research)</span>.</p>" +
      "<h3>Tại sao H1 được chú ý?</h3>" +
      "<p>Bởi nó hướng tới việc kết hợp nhiều đặc điểm mà nông dân cần: sức sinh trưởng, năng suất, khả năng chống chịu, và tiềm năng chất lượng. WCR từng ghi nhận các F1 hybrid đạt thành tích rất tốt tại các cuộc thi Cup of Excellence, cho thấy F1 không đồng nghĩa với “giống công nghiệp chất lượng thấp” <span class='src'>(theo World Coffee Research)</span>.</p>" +
      "<h3>Nhưng F1 không phải phép màu</h3>" +
      "<p>Nếu trồng ở nơi không phù hợp, giống tốt vẫn có thể thất bại. Nếu dinh dưỡng không phù hợp, cây vẫn kém. Nếu sơ chế kém, chất lượng tách vẫn thấp. Vì vậy câu hỏi đúng không phải “H1 có ngon không?” mà là <b>“H1 hoạt động thế nào trong điều kiện cụ thể này?”</b> Đó mới là tư duy chọn giống hiện đại.</p>",
    faq: [
      { q: "Centroamericano H1 là Arabica hay Robusta?", a: "Arabica. Nó là một F1 hybrid trong loài Arabica." },
      { q: "H1 có phải GMO?", a: "Không. F1 được tạo bằng lai truyền thống, không phải biến đổi gene." },
      { q: "F1 có luôn ngon hơn giống truyền thống?", a: "Không. Kết quả còn phụ thuộc điều kiện trồng và cách sản xuất." },
      { q: "Tại sao F1 quan trọng?", a: "Vì nó mở ra khả năng kết hợp nhiều đặc tính có giá trị trong cùng một vật liệu." }
    ],
    links: [
      { label: "Bài trước: Ombligon là gì", href: "/kien-thuc/ombligon-la-gi" },
      { label: "Bài kế: Red Bourbon là gì", href: "/kien-thuc/red-bourbon-la-gi" },
      { label: "Centroamericano trên World Coffee Research", href: "https://varieties.worldcoffeeresearch.org/varieties/centroamericano" }
    ]
  },
  {
    id: "red-bourbon-la-gi",
    anh: "assets/img/products/married-beans-red-bourbon.webp",
    tag: "Kiến thức", docPhut: 5, mucDo: "Giống cà phê", thuTu: 17,
    tieuDe: "Red Bourbon là gì? Vì sao một giống cà phê từ Réunion lại có mặt ở Lạc Dương?",
    dek: "Bourbon đi từ Yemen qua đảo Réunion rồi lan khắp thế giới. Red Bourbon là dòng quả đỏ phổ biến — nhưng màu quả không phải toàn bộ câu chuyện di truyền.",
    than:
      "<p>Có những giống cà phê đã đi qua nửa vòng trái đất. Bourbon là một trong số đó. Và <b>Red Bourbon</b> là một trong những cái tên phổ biến nhất khi nói về Arabica chất lượng cao.</p>" +
      "<h3>Bourbon bắt đầu từ đâu?</h3>" +
      "<p>Bourbon có nguồn gốc sâu xa từ Yemen, sau đó được đưa tới đảo Bourbon (nay là Réunion), rồi từ đây lan sang châu Phi và châu Mỹ. WCR ghi nhận Bourbon là một trong những giống Arabica có ý nghĩa văn hóa và di truyền lớn, có tiềm năng chất lượng rất tốt ở độ cao phù hợp <span class='src'>(theo World Coffee Research)</span>.</p>" +
      "<h3>Red Bourbon là gì?</h3>" +
      "<p>Tên Bourbon không chỉ có một màu quả. Trong ngành cà phê có những dòng Bourbon khác nhau, trong đó Red Bourbon là một tên thương mại/vật liệu rất phổ biến để chỉ Bourbon có quả chín màu đỏ. Nhưng phải cẩn thận: <b>màu quả không phải toàn bộ câu chuyện di truyền.</b></p>" +
      "<h3>Tại sao Bourbon có mặt ở Việt Nam?</h3>" +
      "<p>Việt Nam có lịch sử Arabica lâu đời, đặc biệt ở Lâm Đồng. Những vùng có khí hậu phù hợp cho Arabica từng tiếp nhận nhiều vật liệu giống khác nhau. Ngày nay Bourbon và các hậu duệ Bourbon vẫn được quan tâm trong các mô hình specialty.</p>" +
      "<h3>Lạc Dương có gì đáng chú ý?</h3>" +
      "<p>Lạc Dương nằm trong vùng sinh thái Arabica quan trọng của Lâm Đồng. Nhưng không nên nói “Bourbon Lạc Dương chắc chắn ngon hơn Bourbon nơi khác”. Một giống chỉ tạo ra <b>tiềm năng</b>; terroir và cách sản xuất mới quyết định nó được thể hiện tới đâu.</p>",
    faq: [
      { q: "Red Bourbon có phải giống hoàn toàn khác Bourbon?", a: "Tên Red Bourbon thường dùng để phân biệt dòng Bourbon có quả đỏ với các dạng màu quả khác; không nên coi “red” là một loài hay một nhóm di truyền độc lập." },
      { q: "Bourbon có nguồn gốc Việt Nam không?", a: "Không. Lịch sử Bourbon gắn với Yemen và đảo Bourbon/Réunion." },
      { q: "Bourbon có ngon không?", a: "Có tiềm năng chất lượng cao, nhưng không phải mọi lô đều giống nhau." }
    ],
    links: [
      { label: "Bài trước: Centroamericano H1", href: "/kien-thuc/centroamericano-h1" },
      { label: "Bài kế: THA-1 là gì", href: "/kien-thuc/tha-1-la-gi" },
      { label: "Bourbon trên World Coffee Research", href: "https://varieties.worldcoffeeresearch.org/varieties/bourbon" }
    ],
    guTried: { giong: "Red Bourbon", tenGoi: "The Married Beans — Red Bourbon rang sáng Cầu Đất", href: "/review/married-beans-red-bourbon-cau-dat" }
  },
  {
    id: "tha-1-la-gi",
    tag: "Kiến thức", docPhut: 5, mucDo: "Giống cà phê", thuTu: 18,
    tieuDe: "THA-1 là gì? Việt Nam đã tự chọn tạo giống Arabica như thế nào?",
    dek: "Việt Nam không chỉ nhập Arabica về trồng — WASI đã có chương trình chọn tạo giống Arabica riêng cho điều kiện trong nước.",
    than:
      "<p>Khi nói về giống cà phê Việt Nam, người ta thường nhắc đến những cái tên Robusta như TR4, TR9, TRS1. Nhưng Việt Nam cũng có câu chuyện riêng về <b>chọn tạo Arabica</b>. Một trong những cái tên đáng chú ý là <b>THA-1</b>.</p>" +
      "<h3>THA-1 đến từ đâu?</h3>" +
      "<p>THA-1 là một giống Arabica được WASI chọn tạo và đưa vào hệ thống giống Arabica Việt Nam. WASI hiện liệt kê THA1 cùng TN1, TN2, TN6, TN7 và TN9 trong nhóm các giống cà phê chè đã được giới thiệu và đưa vào sản xuất <span class='src'>(theo Cục Thông tin, Thống kê KH&amp;CN)</span>. Điều này rất đáng chú ý: Việt Nam không chỉ là nơi nhập Arabica rồi trồng, mà đã có <b>chương trình chọn tạo giống phù hợp với điều kiện trong nước</b>.</p>" +
      "<h3>Tại sao phải chọn giống Arabica riêng cho Việt Nam?</h3>" +
      "<p>Bởi Arabica ở Việt Nam có những bài toán riêng: bệnh gỉ sắt, khí hậu, độ cao, năng suất, chất lượng, và khả năng thích nghi. Một giống tốt ở Colombia chưa chắc là giống tốt nhất ở Lâm Đồng. Một giống tốt ở Ethiopia chưa chắc phù hợp với Sơn La. Chọn giống luôn phải đặt trong bối cảnh môi trường.</p>" +
      "<h3>THA-1 có phải “Gesha Việt Nam”?</h3>" +
      "<p>Không. Không nên dùng cách gọi như vậy. THA-1 có câu chuyện di truyền và mục tiêu chọn tạo riêng. Giá trị của nó nằm ở việc Việt Nam có thể chủ động hơn trong việc phát triển vật liệu Arabica phù hợp với điều kiện sản xuất trong nước.</p>" +
      "<h3>Đây mới là điều đáng nói</h3>" +
      "<p>Tương lai Arabica Việt Nam không nhất thiết phải là “trồng Gesha”. Nó có thể là <b>chọn giống phù hợp + terroir phù hợp + kỹ thuật tốt + sơ chế tốt</b>. Nếu làm được điều đó, Việt Nam có thể tạo ra những profile riêng thay vì chỉ cố bắt chước các vùng nổi tiếng khác.</p>",
    faq: [
      { q: "THA-1 là Arabica hay Robusta?", a: "Arabica (cà phê chè)." },
      { q: "Ai phát triển THA-1?", a: "WASI là đơn vị nghiên cứu/chọn tạo và đưa THA1 vào hệ thống giống Arabica Việt Nam." },
      { q: "THA-1 có phải giống specialty không?", a: "Không thể kết luận chỉ bằng tên giống. Một lô cụ thể cần được đánh giá chất lượng." },
      { q: "THA-1 có liên quan Lâm Đồng không?", a: "THA1 nằm trong hệ thống giống Arabica được WASI phát triển cho Việt Nam; việc một lô cụ thể có phù hợp hay đạt chất lượng cao tại Lâm Đồng vẫn phải xét điều kiện sản xuất cụ thể." }
    ],
    links: [
      { label: "Bài trước: Red Bourbon là gì", href: "/kien-thuc/red-bourbon-la-gi" },
      { label: "Bài kế: Catimor Đà Lạt là gì", href: "/kien-thuc/catimor-da-lat" },
      { label: "20 giống cà phê của WASI đã chuyển giao sản xuất", href: "https://vista.gov.vn/vi/news/print/cac-linh-vuc-khoa-hoc-va-cong-nghe/20-giong-ca-phe-cua-vien-khoa-hoc-ky-thuat-nong-lam-nghiep-tay-nguyen-da-duoc-chuyen-giao-san-xuat-9705.html" }
    ]
  },
  {
    id: "catimor-da-lat",
    anh: "assets/img/regions/da-lat.jpg",
    tag: "Kiến thức", docPhut: 6, mucDo: "Giống cà phê", thuTu: 19,
    tieuDe: "Catimor Đà Lạt là gì? Vì sao giống này quan trọng với Arabica Lâm Đồng?",
    dek: "Không hào nhoáng như Gesha, nhưng về vai trò sản xuất, Catimor cực kỳ quan trọng với Arabica Lâm Đồng — và không nên bị kết luận “không ngon” chỉ vì cái tên.",
    than:
      "<p>Nếu Robusta là câu chuyện lớn của Tây Nguyên, thì với Arabica Lâm Đồng, có một cái tên gần như không thể bỏ qua: <b>Catimor</b>. Nó không nổi tiếng theo cách Gesha nổi tiếng, không có mức giá đấu giá như Gesha. Nhưng xét về <b>vai trò sản xuất</b>, Catimor cực kỳ quan trọng.</p>" +
      "<h3>Catimor là gì?</h3>" +
      "<p>Catimor không phải một giống đơn lẻ theo cách đơn giản như người mới thường nghĩ. Tên này gắn với nhóm vật liệu Arabica có nền di truyền liên quan đến <b>Caturra và Timor Hybrid</b>. Điểm quan trọng của nhóm này là khả năng mang gene chống chịu bệnh gỉ sắt từ Timor Hybrid trong khi vẫn giữ nhiều đặc điểm sản xuất hữu ích của Arabica.</p>" +
      "<h3>Tại sao người trồng cần gene chống gỉ sắt?</h3>" +
      "<p>Bệnh gỉ sắt là một trong những vấn đề nghiêm trọng nhất của Arabica. Một giống có chất lượng tốt nhưng cực kỳ nhạy bệnh sẽ gặp khó khăn khi trồng thương mại. Đây chính là bài toán mà các chương trình chọn giống phải giải: <b>làm sao không hy sinh toàn bộ chất lượng nhưng vẫn giúp cây sống và sản xuất được?</b> Catimor là một trong những câu trả lời lịch sử cho bài toán đó.</p>" +
      "<h3>Vì sao Catimor quan trọng ở Lâm Đồng?</h3>" +
      "<p>Arabica Lâm Đồng đã trải qua nhiều giai đoạn phát triển giống. Các nguồn tư liệu địa phương ghi nhận Catimor hiện diện rộng trong sản xuất Arabica Lâm Đồng và có lợi thế về khả năng chống chịu cũng như năng suất <span class='src'>(theo Bảo tàng tỉnh Lâm Đồng)</span>. Điều này giải thích một nghịch lý: một số người uống specialty nghe “Catimor” rồi lập tức nghĩ “giống thương mại, không ngon”. Nhưng điều đó quá đơn giản.</p>" +
      "<h3>Catimor có thể ngon không?</h3>" +
      "<p>Có. Một giống không thể bị kết luận là “ngon” hay “dở” chỉ bằng tên. Điều kiện trồng, độ cao, dinh dưỡng, mức độ chín, sơ chế và rang có thể tạo ra khác biệt rất lớn. Một Catimor được chăm sóc tốt ở môi trường phù hợp hoàn toàn có thể tạo ra một lô cà phê chất lượng đáng chú ý.</p>" +
      "<h3>Đây mới là điều Gu muốn giữ lại</h3>" +
      "<p>Catimor có thể không phải cái tên hào nhoáng nhất trong specialty. Nhưng nó đại diện cho một điều rất quan trọng: <b>cà phê ngon không chỉ là cuộc chơi của những giống đắt tiền.</b> Nó còn là câu chuyện của <b>giống phù hợp + nơi phù hợp + người làm đúng</b>.</p>",
    faq: [
      { q: "Catimor có phải Arabica không?", a: "Có. Catimor thuộc nhóm vật liệu Arabica có liên quan đến Timor Hybrid và Caturra." },
      { q: "Catimor có phải giống kém chất lượng không?", a: "Không thể kết luận như vậy chỉ bằng tên giống." },
      { q: "Tại sao Catimor phổ biến?", a: "Một lý do quan trọng là khả năng chống chịu bệnh gỉ sắt kết hợp với đặc điểm sản xuất phù hợp." },
      { q: "Catimor có thể làm specialty không?", a: "Có thể có những lô chất lượng cao, nhưng phải đánh giá từng lô chứ không dựa vào tên giống." },
      { q: "Catimor có quan trọng ở Lâm Đồng không?", a: "Có. Các nguồn tư liệu địa phương ghi nhận Catimor là vật liệu rất phổ biến trong Arabica Lâm Đồng." }
    ],
    links: [
      { label: "Bài trước: THA-1 là gì", href: "/kien-thuc/tha-1-la-gi" },
      { label: "Về đầu cụm: Vì sao cà phê có nhiều giống", href: "/kien-thuc/vi-sao-ca-phe-nhieu-giong" },
      { label: "Cây cà phê Arabica tại Lâm Đồng — Bảo tàng tỉnh Lâm Đồng", href: "https://baotanglamdong.com.vn/research/cay-ca-phe-arabica-tai-lam-dong" }
    ],
    guTried: { giong: "Catimor", tenGoi: "Là Việt — RICH 100% Arabica Đà Lạt", href: "/review/la-viet-rich-arabica-da-lat" }
  }
  ,
  { id:"mua-thu-hoach-ca-phe-lam-dong", tag:"Kiến thức", mucDo:"Người mới", docPhut:5,
    tieuDe:"Cà phê Lâm Đồng thu hoạch mùa nào? Khi nào có cà phê vụ mới (new crop)?",
    dek:"Vụ chính của Lâm Đồng rơi vào cuối năm, nhưng từ lúc hái đến lúc thành gói rang còn cả một chặng; đây là mốc thời gian theo nguồn, và chữ “new crop” thật sự nghĩa là gì.",
    than:"<p>Nói gọn: vụ cà phê chính của Lâm Đồng rơi vào cuối năm, tập trung khoảng tháng 11–12, có nơi kéo sang đầu tháng 1. Nhưng đó là mốc chung của cả tỉnh, mỗi vùng, mỗi năm sớm muộn khác nhau. Bài này giải thích mốc đó đến từ đâu, chữ “new crop” trên bao bì nghĩa là gì, và vì sao quả vừa hái xong chưa thể có ngay trong gói cà phê bạn mua.</p><h3>Cà phê Lâm Đồng thu hoạch vào tháng mấy?</h3><p>Thời gian thu hoạch chủ yếu của tỉnh là khoảng tháng 11–12, một số vùng kéo dài đến đầu tháng 1 năm sau <span class='src'>(theo Báo Lâm Đồng, 30/10/2025)</span>. Cùng bài báo ghi nhận từ cuối tháng 10 đã có nơi bắt đầu hái. Cuối tháng 11/2026, báo tỉnh tả cảnh “những ngày cuối năm” các vùng chuyên canh từ Di Linh, Bảo Lâm, Lâm Hà đến phía tây tỉnh đang vào mùa hái <span class='src'>(theo Báo Lâm Đồng, 29/11/2026)</span>.</p><p>Cần nhớ mốc thời gian: từ 01/07/2025, tỉnh Lâm Đồng mới gồm cả Đắk Nông và Bình Thuận cũ, nên những vùng như Krông Nô, Tuy Đức nay cũng là “Lâm Đồng”. Theo ngành nông nghiệp tỉnh, niên vụ 2026–2027 có khoảng 319.000 ha cà phê cho thu hoạch, sản lượng ước hơn 1,09 triệu tấn <span class='src'>(theo Báo Lâm Đồng, 29/11/2026)</span>. Phần lớn trong đó là Robusta.</p><h3>Arabica Cầu Đất, Lạc Dương có thu hoạch cùng lúc với Robusta không?</h3><p>Cũng rơi vào mùa khô cuối năm, nhưng Gu chưa tìm được nguồn chính thống nào ghi riêng tháng hái Arabica ở từng vùng. Bảo tàng tỉnh Lâm Đồng viết rằng với Arabica, mùa khô từ tháng 11 đến tháng 3 là giai đoạn hoa nở, kết trái và thu hoạch <span class='src'>(theo Bảo tàng Lâm Đồng, 11/2025)</span>. Arabica chỉ chiếm khoảng một phần mười cà phê của tỉnh, chủ yếu trên cao nguyên Lâm Viên <span class='src'>(theo báo Nhân Dân, 03/2026)</span>.</p><p>Bảo tàng cũng ghi Cầu Đất ở độ cao trung bình khoảng 1.450–1.650 m, Lạc Dương khoảng 1.400–1.600 m, và ở vùng cao cây lớn chậm hơn vùng thấp, giúp trái tích luỹ nhiều dưỡng chất hơn. Vì vậy, nếu thấy nơi bán ghi một tháng hái cụ thể cho Cầu Đất, đó là thông tin của riêng vườn đó, nên hỏi lại chứ đừng coi là lịch chung.</p><h3>Vì sao có năm vụ đến sớm, có năm đến muộn?</h3><p>Vì thời tiết và độ chín của vườn quyết định, không phải lịch cố định. Bình thường cuối tháng 11 Tây Nguyên đã hết mưa, nhưng niên vụ 2025–2026 mưa kéo dài khiến nhiều rẫy ở Bảo Lâm tới kỳ mà chưa hái được; quả hái về không có nắng phơi, phải chất đống trong nhà, làm nhân thâm đen <span class='src'>(theo Báo Lâm Đồng, 28/11/2025)</span>.</p><p>Trong một vườn, quả cũng không chín cùng lúc. Báo Lâm Đồng ghi nhận có hộ chia làm hai đợt: đợt đầu hái lựa những cây chín trước, đợt hai khi trái trên cành đã chín trên 80% thì hái đồng loạt <span class='src'>(theo Báo Lâm Đồng, 30/10/2025)</span>. Ngành nông nghiệp tỉnh khuyến cáo hái đúng độ chín, hạn chế tuốt cả chùm quả xanh <span class='src'>(theo Báo Lâm Đồng, 29/11/2026)</span>. Với cà phê đặc sản, hái chọn quả chín là điều kiện gần như bắt buộc.</p><h3>“New crop” trên bao bì nghĩa là gì?</h3><p>“New crop” (vụ mới) là hạt của vụ thu hoạch gần nhất, khi đã sơ chế xong và sẵn sàng bán cho nhà rang. Theo Hiệp hội Cà phê Đặc sản (SCA), lúc này hạt nhân có màu tươi, hương vị sáng và ở độ đẹp nhất; đến khi vụ năm sau về, lô cũ được gọi là “past crop” (vụ trước) <span class='src'>(theo SCA)</span>.</p><p>“Past crop” không có nghĩa là hỏng. SCA viết rằng có lô mất nét chỉ sau vài tháng, có lô giữ được đặc tính 14–16 tháng; nơi mát, khô giúp hạt nhân giữ độ tươi lâu hơn. Nói cách khác, “new crop” là mốc theo lịch vụ mùa, không phải lời bảo đảm ngon. Nó cũng khác hẳn ngày rang in trên gói.</p><h3>Vì sao quả vừa hái chưa có ngay trên kệ?</h3><p>Vì từ quả tươi đến hạt rang còn cả một chặng. SCA ghi rằng ở phần lớn nước trồng, cà phê được hái trong một mùa nhất định rồi mất nhiều tuần để sơ chế và chuẩn bị xuất bán. Quả phải được phơi hoặc sấy ngay, không ủ đống lâu, đổ trên nền sạch, khô, không dày quá 40 cm để hạn chế nấm mốc <span class='src'>(theo Báo Lâm Đồng, 29/12/2026)</span>. Ví dụ một nông trại ở sườn Langbiang: quả hái tay, xát ướt tại chỗ, sau lên men phơi khô tối đa 20 ngày <span class='src'>(theo trang du lịch quốc gia vietnam.travel)</span>.</p><p>Sau đó hạt còn phải xát vỏ, phân loại, rồi nhà rang mới rang, và hạt vừa rang lại cần vài ngày nghỉ mới pha ngon. Cách sơ chế cũng đổi vị ly cà phê, xem thêm bài Natural và Washed. Vì vậy, lô Lâm Đồng vụ cuối năm thường cần thêm một khoảng thời gian mới thành gói rang có bán; khoảng đó dài bao lâu tuỳ từng nơi, Gu không đưa một con số chung.</p><div class='callout'>Mua vào mùa vụ mới, hãy hỏi nhà rang hai câu: hạt thuộc vụ thu hoạch năm nào, và rang ngày nào. Câu đầu cho biết độ tươi của hạt nhân, câu sau cho biết độ tươi của hạt rang.</div>",
    faq:[
      { q:"Cà phê Lâm Đồng thu hoạch tháng mấy?", a:"Theo Báo Lâm Đồng, thời gian thu hoạch chủ yếu của tỉnh là khoảng tháng 11 đến tháng 12, một số vùng kéo dài đến đầu tháng 1 năm sau. Mỗi năm có thể sớm hoặc muộn tuỳ thời tiết." },
      { q:"Arabica Cầu Đất thu hoạch khi nào?", a:"Bảo tàng tỉnh Lâm Đồng ghi mùa khô từ tháng 11 đến tháng 3 là giai đoạn hoa nở, kết trái và thu hoạch của Arabica. Chưa có nguồn chính thống ghi lịch hái riêng cho Cầu Đất, nên tháng cụ thể cần hỏi từng vườn." },
      { q:"New crop có phải là cà phê mới rang không?", a:"Không. New crop nói về hạt nhân của vụ thu hoạch gần nhất. Ngày rang là chuyện khác, in riêng trên gói." },
      { q:"Cà phê past crop có uống được không?", a:"Được. Theo SCA, hạt vụ trước đã qua độ đẹp nhất nhưng vẫn dùng được, và có lô giữ đặc tính tới 14 đến 16 tháng nếu bảo quản mát, khô." }
    ],
    links:[
      { label:"Cầu Đất — vùng trồng", href:"/vung-trong/cau-dat" },
      { label:"Lạc Dương — vùng trồng", href:"/vung-trong/lac-duong" },
      { label:"Cà phê ngon nhất khi nào? Đọc ngày rang", href:"/kien-thuc/do-tuoi" },
      { label:"Natural hay Washed — vị khác nhau chỗ nào?", href:"/kien-thuc/natural-washed" },
      { label:"Chuẩn hơn khâu thu hái để nâng cao chất lượng cà phê — Báo Lâm Đồng", href:"https://baolamdong.vn/chuan-hon-khau-thu-hai-de-nang-cao-chat-luong-ca-phe-398844.html" },
      { label:"Coffee Decoded: What is “fresh crop” coffee? — SCA", href:"https://sca.coffee/sca-news/coffee-decoded-10-fresh-green-coffee" }
    ] }
];

/* ---- NGÀY XUẤT BẢN THẬT — lần đầu mỗi trang xuất hiện trên web, lấy từ lịch sử git
   (mốc sớm nhất chứng minh được; lịch sử git bắt đầu 30/07/2026 nên vài trang có thể cũ hơn).
   Dùng cho datePublished trong schema, chip “Đăng …” đầu bài và pubDate trong feed.
   Khoá = id bài, hoặc "review/<slug>" cho trang review. Bài mới: thêm một dòng ngày đăng thật. ---- */
const XUAT_BAN = {
  "ca-phe-dac-san-la-gi": "2026-07-30",
  "arabica-robusta": "2026-07-30",
  "ca-phe-chua": "2026-07-30",
  "mua-goi-nao-dau-tien": "2026-07-30",
  "co-can-may-dat-tien": "2026-07-30",
  "gu-cham-diem-the-nao": "2026-07-30",
  "ca-phe-nam-ban-nha-nao": "2026-07-30",
  "co-xay": "2026-07-30",
  "cong-thuc-pha": "2026-07-30",
  "do-tuoi": "2026-07-30",
  "natural-washed": "2026-07-30",
  "rang-sang-dam": "2026-07-30",
  "vi-sao-specialty-dat": "2026-07-30",
  "vong-tron-huong-vi": "2026-07-30",
  "review/bui-fine-robusta-nam-ban": "2026-07-30",
  "review/dehavi-arabica-pha-may": "2026-07-30",
  "review/dehavi-blend-pha-may": "2026-07-30",
  "review/dehavi-yellow-bourbon-cau-dat": "2026-07-30",
  "review/la-viet-rich-arabica-da-lat": "2026-07-30",
  "review/married-beans-red-bourbon-cau-dat": "2026-07-30",
  "review/son-pacamara-fruit-mood": "2026-07-30",
  "review/son-pacamara-heirloom": "2026-07-30",
  "review/son-pacamara-lang-biang": "2026-07-30",
  "review/son-pacamara-pacamara": "2026-07-30",
  "review/tam-trinh-golden-birds-sanh-dieu": "2026-07-30",
  "ca-phe-tu-goc-den-ly": "2026-08-01",
  "robusta-khong-chi-vi-dang": "2026-08-02",
  "vong-tron-huong-vi-robusta-2025": "2026-08-02",
  "do-cao-khong-con-la-tat-ca": "2026-09-03",
  "vi-sao-ca-phe-nhieu-giong": "2026-09-11",
  "f1-hybrid-la-gi": "2026-09-11",
  "ca-phe-se": "2026-09-11",
  "bourbon-va-typica": "2026-09-11",
  "caturra-la-gi": "2026-09-11",
  "mundo-novo": "2026-09-11",
  "cau-dat-trong-arabica": "2026-09-11",
  "fine-robusta-la-gi": "2026-09-11",
  "pacamara-la-gi": "2026-09-11",
  "xanh-lun-tr4-tr9": "2026-09-11",
  "typica-la-gi": "2026-09-11",
  "sl28-la-gi": "2026-09-11",
  "sl28-va-sl34": "2026-09-11",
  "gesha-la-gi": "2026-09-11",
  "ombligon-la-gi": "2026-09-11",
  "centroamericano-h1": "2026-09-11",
  "red-bourbon-la-gi": "2026-09-11",
  "tha-1-la-gi": "2026-09-11",
  "catimor-da-lat": "2026-09-11",
  "mua-thu-hoach-ca-phe-lam-dong": "2027-01-02"
};

/* ---- Trả lời nhanh — 1–3 câu tự đủ nghĩa, trả lời thẳng tiêu đề mỗi bài.
   Hiện thành khung "Trả lời nhanh" đầu bài + đưa vào schema (abstract, speakable)
   để Google (featured snippet) và AI (AI Overview, ChatGPT, Perplexity) trích được
   nguyên đoạn. QUY TẮC: chỉ tóm lại điều bài đã viết — không thêm claim, không ghi giá
   (giá tự cập nhật nên dễ lệch). Bài mới: thêm một dòng theo id. ---- */
const TRA_LOI_NHANH = {
  "ca-phe-tu-goc-den-ly": "Cà phê là hạt nằm trong quả của cây thuộc chi Coffea: quả chín được hái, sơ chế để lấy hạt, phơi khô, rồi rang và pha thành ly. Cùng gọi là cà phê nhưng giá chênh nhau nhiều lần vì khác giống, vùng trồng, độ chín khi hái, cách sơ chế và cách rang. Tên “cà phê” có trước từ “caffeine” — cây không được gọi là cà phê vì chứa caffeine.",
  "do-cao-khong-con-la-tat-ca": "Độ cao vẫn quan trọng — trời mát giúp quả chín chậm, cho vị chua sáng và hương phức tạp — nhưng không còn là điều kiện duy nhất. “Độ cao lý tưởng” được định nghĩa theo khí hậu quá khứ; khi trái đất nóng lên, tương lai của hạt cà phê còn phụ thuộc nguồn gene chịu nóng hơn, cách canh tác và sơ chế.",
  "vong-tron-huong-vi-robusta-2025": "Năm 2025, nhóm của Fabiana M. Carvalho công bố trên Scientific Reports vòng tròn hương vị đầu tiên dành riêng cho Coffea canephora (Robusta): 103 mô tả cảm quan chia ba tầng, xây từ 67 mẫu ở 13 quốc gia với 49 chuyên gia thử nếm. Việt Nam có mẫu từ Gia Lai, Đắk Lắk và Lâm Đồng.",
  "robusta-khong-chi-vi-dang": "Không. Đắng chỉ là phần dễ nhận ra nhất; nghiên cứu năm 2025 cho thấy Robusta chất lượng cao còn có các nhóm vị rang, ngọt, trái cây và cacao, và đã có vòng tròn hương vị riêng với 103 mô tả. Một ly cụ thể chỉ thể hiện một phần trong số đó.",
  "natural-washed": "Washed tách sạch thịt quả trước khi phơi nên ly sạch, sáng, chua thanh như trái cây tươi; Natural phơi nguyên quả nên ngọt đậm, đầy miệng, thiên trái cây chín nhưng kém sạch và dễ lệch mẻ hơn. Thích trong trẻo chọn Washed, thích ngọt bùng nổ chọn Natural.",
  "rang-sang-dam": "Pha phin chọn rang Medium đến Dark; pha V60/pour over chọn Light đến Medium. Rang sáng giữ độ chua và hương hoa quả nhưng dễ chua gắt khi ngâm phin lâu; rang đậm cho body dày, vị chocolate, đắng rõ và uống với sữa vẫn giữ được vị.",
  "co-xay": "Cách pha càng nhanh thì xay càng mịn: espresso xay mịn, phin và moka pot mịn vừa, pour over/V60 cỡ thường, cold brew xay thô. Pha xong thấy đắng gắt thì xay thô hơn, thấy chua loãng thì xay mịn hơn.",
  "cong-thuc-pha": "Điểm khởi đầu: nước khoảng 90–93°C; pha phin tỉ lệ khoảng 1:4 (20g cà phê cho ~80ml nước); tỉ lệ ghi dạng cà phê : nước, ví dụ 1:15 là 1g cà phê cho 15ml nước. Đắng gắt thì giảm cà phê hoặc hạ nhiệt; chua loãng thì tăng cà phê, xay mịn hơn hoặc tăng nhiệt.",
  "do-tuoi": "Cà phê ngon nhất khoảng 7–45 ngày sau ngày rang — “tuần vàng”. Trước đó hạt còn nhả CO₂ nên vị chưa ổn định, sau đó hương nhạt dần; vì vậy hãy nhìn ngày rang trên bao, không chỉ nhìn hạn dùng.",
  "vi-sao-specialty-dat": "Bạn trả tiền cho ba thứ: điểm chất lượng thật (từ 80/100 theo thang SCA, chấm mù bởi bên thứ ba), truy xuất được vùng trồng–giống–sơ chế, và việc hái chọn quả chín tốn nhân công. Đáng tiền nhất khi bạn pha pour over hoặc pha máy và để ý vị; pha phin đậm uống sữa thì gói rang mộc giá mềm có khi hợp hơn.",
  "ca-phe-nam-ban-nha-nao": "Tùy nhu cầu: mới uống, muốn Arabica dễ uống thì chọn Dehavi Yellow Bourbon Cầu Đất; muốn Fine Robusta chuẩn giải quốc tế thì chọn Bùi Fine Robusta Nam Ban (dòng đạt Top 14 Thế giới 2024); mở quán hoặc mua sỉ thì chọn Tám Trình, 30 năm, mạnh nhân xanh.",
  "vong-tron-huong-vi": "Vòng tròn hương vị là tấm bản đồ mùi vị cà phê, đọc từ trong ra ngoài: nhóm vị lớn → nhóm hương → mô tả cụ thể. Nó giúp bạn gọi tên thứ mình đang nếm — thay vì “ngon thật” là “có vị cam, chocolate, hậu ngọt” — để lần sau biết tìm mua lại.",
  "ca-phe-dac-san-la-gi": "Cà phê đặc sản (specialty coffee) là cà phê được người thẩm định chuyên nghiệp chấm từ 80/100 điểm, truy xuất rõ nguồn gốc (vùng, độ cao, người trồng) và được rang vừa phải để giữ vị thật của hạt. Nó không đồng nghĩa với đắt tiền: giá cao hơn đến từ hái chín từng quả, sơ chế kỹ và sản lượng thấp.",
  "arabica-robusta": "Robusta đắng mạnh, đậm, ít chua, nhiều caffeine — hợp phin sữa đá quen thuộc; Arabica thơm, chua thanh như trái cây, ngọt hậu, ít caffeine hơn — hợp uống chậm để cảm vị. Không loại nào tốt hơn tuyệt đối: chọn theo gu, và Việt Nam còn có Fine Robusta chất lượng cao.",
  "ca-phe-chua": "Không. Chua thanh — tươi mát như cam, táo, chanh dây — là dấu hiệu hạt tốt, thường từ Arabica vùng cao; chỉ chua gắt, như đồ ôi, mới là hỏng hoặc pha sai. Mẹo: nuốt xong thấy vị ngọt đọng lại thì đó là ly ngon.",
  "mua-goi-nao-dau-tien": "Gói đầu tiên nên là Arabica (hoặc blend nhẹ), rang vừa (medium), từ vùng quen như Đà Lạt, Cầu Đất, Lạc Dương. Đừng bắt đầu bằng loại lên men hay yếm khí — vị rất mạnh và lạ, người mới dễ thấy khó uống rồi bỏ luôn.",
  "co-can-may-dat-tien": "Không. Cái phin sẵn có pha cà phê đặc sản vẫn ngon. Hai điều quan trọng hơn dụng cụ: nước đừng quá sôi (đun sôi rồi chờ khoảng 30 giây) và cà phê càng mới xay càng tốt.",
  "gu-cham-diem-the-nao": "Gu tự bỏ tiền mua như một khách hàng bình thường, nếm mù (che nhãn, đánh số) rồi chấm theo ba tiêu chí — độ chua, độ đậm, hậu vị — trong cùng một điều kiện pha. Gu có nhận hoa hồng qua link, nhưng điểm được chấm mù trước và không nhà nào trả tiền để được điểm cao.",
  "vi-sao-ca-phe-nhieu-giong": "Vì cây cà phê cũng có giống, như xoài có xoài cát, xoài keo: mỗi giống khác nhau về hình dáng cây, kích thước hạt, năng suất, khả năng chống bệnh và tiềm năng chất lượng. Giống ảnh hưởng hương vị nhưng không quyết định hết — ly cuối cùng còn phụ thuộc nơi trồng, độ chín, sơ chế, rang và pha.",
  "f1-hybrid-la-gi": "F1 Hybrid là thế hệ con đầu tiên khi lai hai bố mẹ khác nhau về di truyền, nhằm có một cây vừa thích nghi, năng suất, chống chịu tốt mà vẫn giữ tiềm năng chất lượng. Đây là lai truyền thống, không phải GMO; ví dụ nổi tiếng là Centroamericano H1 và Starmaya. Gieo lại hạt của cây F1 không cho ra cây y hệt cây mẹ.",
  "ca-phe-se": "Cà phê Sẻ là tên dân gian cho những vật liệu cà phê vối (Robusta) hạt tương đối nhỏ đã tồn tại lâu năm ở Việt Nam. Nó được quan tâm như nguồn vật liệu đã thích nghi tại chỗ; hạt nhỏ không có nghĩa chất lượng thấp, nhưng cũng không phải lô Sẻ nào cũng đạt specialty.",
  "bourbon-va-typica": "Typica và Bourbon đều là Arabica (Coffea arabica), hai nhánh nền tảng của nhiều giống hiện đại. Typica cây cao, hạt tương đối lớn, nhạy bệnh gỉ sắt; Bourbon đi từ Yemen qua đảo Bourbon (nay là Réunion), năng suất tương đối thấp nhưng tiềm năng chất lượng tách rất tốt ở độ cao phù hợp. Không giống nào “ngon hơn” tuyệt đối.",
  "caturra-la-gi": "Caturra là đột biến tự nhiên của Bourbon, phát hiện ở Minas Gerais (Brazil) khoảng 1915–1918, làm cây thấp và gọn hơn nên trồng được dày hơn. Nó quan trọng vì giải một bài toán sản xuất và là “cha mẹ” của nhiều giống: Catuai (Mundo Novo × Caturra) và các dòng liên quan Catimor.",
  "mundo-novo": "Mundo Novo là giống hình thành từ lai tự nhiên giữa Bourbon và Typica, phát hiện ở Brazil năm 1943 rồi được chọn lọc, phát triển. Cây cao, sinh trưởng mạnh, năng suất tốt; nó còn là vật liệu lai tạo quan trọng — Mundo Novo × Caturra cho ra Catuai.",
  "cau-dat-trong-arabica": "Vì Arabica cần một tổ hợp điều kiện mát — nhiệt độ, lượng mưa, mùa khô, đất, ánh sáng và độ cao — và Cầu Đất (khu vực Đà Lạt, Lâm Đồng) hội đủ điều đó, cộng thêm lịch sử trồng Arabica từ thời Pháp. Không phải cả Lâm Đồng như nhau: chỉ một số vùng sinh thái hợp Arabica, và độ cao chỉ là một biến số.",
  "fine-robusta-la-gi": "Fine Robusta không phải tên giống mà là phân khúc chất lượng cao của cà phê Robusta (Canephora). Giống tốt như TR4, TR9 chỉ là nền nguyên liệu; một lô đạt Fine Robusta cần kiểm soát tốt quả chín, thu hái, phân loại, sơ chế, phơi, bảo quản và rang.",
  "pacamara-la-gi": "Pacamara là giống lai Pacas × Maragogipe, phát triển ở El Salvador: Pacas là đột biến cây thấp của Bourbon, Maragogipe nổi tiếng hạt rất lớn. Specialty chú ý Pacamara vì tiềm năng chất lượng tách đặc biệt, dù giống không đồng nhất và dễ bị gỉ sắt — hạt to không có nghĩa là ngon hơn.",
  "xanh-lun-tr4-tr9": "TR4 và TR9 là hai dòng Robusta do WASI chọn lọc và đưa vào sản xuất (TR9 chín trung bình đến hơi muộn); Xanh Lùn là tên chỉ vật liệu Robusta cây thấp, tán gọn. WASI từng cảnh báo họ không bán giống Xanh Lùn, nên cái tên trên bao bì không tự động là nguồn giống được xác thực.",
  "typica-la-gi": "Typica là một trong những dòng Arabica có ảnh hưởng lớn nhất, lan từ Yemen theo các tuyến thương mại sang châu Á rồi châu Mỹ. Nó có tiềm năng chất lượng cao nhưng cây cao, nhạy bệnh, năng suất không phải thế mạnh; ở Việt Nam, Typica gắn với lịch sử Arabica Cầu Đất và Lâm Đồng.",
  "sl28-la-gi": "SL28 là giống Arabica được chọn tại Scott Agricultural Laboratories (Kenya) năm 1935, từ quần thể Tanganyika Drought Resistant. Cây cao, hạt lớn, năng suất thấp nhưng tiềm năng chất lượng tách rất tốt và chịu hạn đáng chú ý — một phần làm nên danh tiếng cà phê Kenya.",
  "sl28-va-sl34": "Không phải một giống. Cả hai được chọn tại Scott Agricultural Laboratories (Kenya) cuối thập niên 1930, nhưng SL28 có nền Bourbon, chọn từ quần thể Tanganyika Drought Resistant, còn SL34 có nền Typica. Cả hai đều có tiềm năng chất lượng tách cao; không giống nào ngon hơn tuyệt đối.",
  "gesha-la-gi": "Gesha (hay Geisha) có nguồn gốc từ Ethiopia, qua các chương trình nghiên cứu rồi tới Panama. Năm 2005, gia đình Peterson ở Boquete đưa Gesha vào Best of Panama, đạt điểm rất cao và phá kỷ lục giá — từ đó thành biểu tượng specialty. Nhưng nhiều vật liệu khác nhau cùng mang tên Gesha, và tên giống không biến mọi lô thành xuất sắc.",
  "ombligon-la-gi": "Ombligon là vật liệu Arabica địa phương được biết đến ở Huila, Colombia; tên gắn với “ombligo” — tiếng Tây Ban Nha nghĩa là rốn — theo hình dạng quả/hạt. Specialty chú ý vì một số lô có profile rất khác biệt, nhưng không nên coi đó là “giống ngon nhất Colombia”.",
  "centroamericano-h1": "Centroamericano (H1) là một F1 hybrid thuộc Arabica, phát triển qua các chương trình hợp tác nghiên cứu cà phê Trung Mỹ, nhắm tới sức sinh trưởng, năng suất, khả năng chống chịu và tiềm năng chất lượng. Nó được tạo bằng lai truyền thống, không phải GMO — nhưng giống tốt vẫn cần trồng đúng nơi, chăm và sơ chế đúng cách.",
  "red-bourbon-la-gi": "Red Bourbon là tên phổ biến chỉ dòng Bourbon có quả chín màu đỏ. Bourbon có nguồn gốc từ Yemen, được đưa tới đảo Bourbon (nay là Réunion) rồi lan ra thế giới, tới cả vùng Arabica Lâm Đồng như Lạc Dương. Màu quả không phải toàn bộ câu chuyện di truyền, và giống chỉ tạo ra tiềm năng.",
  "tha-1-la-gi": "THA-1 là giống Arabica do WASI chọn tạo và đưa vào hệ thống giống cà phê chè Việt Nam, cùng TN1, TN2, TN6, TN7 và TN9. Nó cho thấy Việt Nam đã có chương trình chọn giống Arabica riêng cho điều kiện trong nước (bệnh gỉ sắt, khí hậu, độ cao) — không nên gọi là “Gesha Việt Nam”.",
  "catimor-da-lat": "Catimor là nhóm vật liệu Arabica có nền di truyền từ Caturra và Timor Hybrid, mang gene chống chịu bệnh gỉ sắt mà vẫn giữ đặc điểm sản xuất hữu ích. Đây là vật liệu rất phổ biến trong Arabica Lâm Đồng; không thể kết luận Catimor “không ngon” chỉ vì tên — lô được chăm tốt, đúng môi trường vẫn có thể đạt chất lượng đáng chú ý.",
  "mua-thu-hoach-ca-phe-lam-dong": "Vụ cà phê chính của Lâm Đồng tập trung khoảng tháng 11–12, có nơi kéo sang đầu tháng 1, sớm muộn tuỳ thời tiết từng năm. “New crop” là hạt nhân của vụ thu hoạch gần nhất đã sơ chế xong, khác với ngày rang in trên gói."
};

/* ---- Mua gì? — câu hỏi intent cao, nối thẳng tới sản phẩm/vùng thật ---- */
const MUA_GI = [
  { q: "Người mới nên bắt đầu với Arabica hay Robusta?",
    a: "Bắt đầu với <b>Arabica</b>: dịu, thơm, dễ uống và ít gắt. Robusta (kể cả Fine Robusta) mạnh và nhiều caffeine hơn — để dành khi bạn đã quen vị đậm.",
    label: "Vùng Arabica: Cầu Đất", href: "/vung-trong/cau-dat" },
  { q: "Dưới 200.000₫ nên mua gói nào?",
    a: "Dehavi — Yellow Bourbon Cầu Đất (175.000₫ · 70k/100g) là Arabica ngọt, dễ uống, dễ tiếp cận cho người mới.",
    label: "Xem Dehavi Yellow Bourbon", href: "/review/dehavi-yellow-bourbon-cau-dat" },
  { q: "Thích ít chua thì tránh loại nào?",
    a: "Tránh cà phê vùng cao <b>chua sáng</b> như Cầu Đất và các gói <b>rang sáng (Light)</b>. Chọn vùng thấp body dày như Nam Ban, rang Medium–Dark.",
    label: "Vùng ít chua: Nam Ban", href: "/vung-trong/nam-ban" },
  { q: "Pha phin nên chọn rang gì?",
    a: "Chọn <b>Medium đến Dark</b>. Rang sáng ngâm lâu trong phin dễ chua gắt; rang đậm cho body dày, vị chocolate hợp gu phin.",
    label: "Đọc: rang sáng hay rang đậm", href: "/kien-thuc/rang-sang-dam" },
  { q: "Pha V60 đầu tiên nên mua gói nào?",
    a: "Chọn gói <b>rang sáng, chua sáng</b>. Gói chúng tôi đã <b>chấm mù</b> và hợp V60 nhất là Sơn Pacamara — Lang Biang (9.3/10).",
    label: "Xem Sơn Pacamara — Lang Biang", href: "/review/son-pacamara-lang-biang" }
];

/* ---- TIN CẬP NHẬT — nhật ký tin tức cà phê đặc sản Việt Nam & thế giới.
   Nguyên tắc: chỉ đăng tin CÓ THẬT, có nguồn (URL), đã mở nguồn kiểm ngày + số liệu.
   Không bịa, không thổi phồng, không đăng lại tin cũ như tin mới.
   `id`    = địa chỉ riêng của tin (/tin-tuc#id) — chữ thường, không dấu, gạch nối, KHÔNG đổi sau khi đăng.
   `ngay`  = ngày nguồn công bố tin (YYYY-MM-DD) — dùng sắp xếp, hiển thị, schema, feed.
   `pham`  = "Việt Nam" | "Thế giới".   `nhan` = Cuộc thi | Khoa học | Thị trường | Khí hậu | Sự kiện | Chính sách.
   `tieuDe` = câu ngắn, nói thẳng chuyện gì.   `tomTat` = 2–3 câu đơn giản (cho phép <b>, <i>, link nội bộ).
   `yNghia` = 1 câu "vì sao đáng để ý" với người uống/người làm cà phê Việt Nam — văn thường, không HTML.
   `nguon`/`nguonTen` = link và tên nguồn. MỌI chi tiết trong tin phải đọc được ở nguồn đã dẫn;
   ghép thông tin từ nguồn thứ hai thì thêm `nguon2`/`nguonTen2`. Tin mới thêm lên ĐẦU mảng; GIỮ tin cũ (lưu trữ).
   Định kỳ: Routine hằng tuần tìm tin, kiểm chứng rồi thêm vào đây. ---- */
const TIN = [
  { id: "aeroco-fine-robusta-container-hoa-ky-2026", ngay: "2026-11-11", pham: "Việt Nam", nhan: "Thị trường",
    tieuDe: "Đắk Lắk: Aeroco Coffee xuất container cà phê đặc sản Fine Robusta sang Mỹ",
    tomTat: "Ngày 11/11/2026, Công ty Aeroco Coffee cùng UBND phường Ea Kao (Đắk Lắk) làm lễ xuất khẩu chính ngạch một container 20 feet chở khoảng <b>3,5 tấn cà phê đặc sản</b>, trị giá <b>gần 120.000 USD</b> — tính ra khoảng 34,6 USD/kg — sang Mỹ cho đối tác Aeroco USA. Phía đối tác Mỹ nói dòng <b>Fine Robusta</b> của Aeroco có tiềm năng lớn với nhiều nhóm khách. Doanh nghiệp có chứng nhận hữu cơ theo chuẩn châu Âu, Mỹ, Nhật và dự kiến xúc tiến thương mại ở Chicago, Florida, Texas, California. <a href='/kien-thuc/fine-robusta-la-gi'>Fine Robusta là gì →</a>",
    yNghia: "Giá khoảng 34,6 USD/kg cho thấy Robusta Việt bán theo chất lượng có thể vượt xa giá nhân xô — hướng đi thật cho nhà vườn Tây Nguyên.",
    nguon: "https://baotintuc.vn/dak-lak-xuat-khau-chinh-ngach-gan-35-tan-ca-phe-dac-san-sang-hoa-ky-post1401819.html", nguonTen: "Báo Tin tức (TTXVN)" },
  { id: "gia-ca-phe-tay-nguyen-10-11-2026", ngay: "2026-11-10", pham: "Việt Nam", nhan: "Thị trường",
    tieuDe: "Giá cà phê Tây Nguyên nhích lên khoảng 85.000 đồng/kg giữa cao điểm thu hoạch",
    tomTat: "Ngày 10/11/2026, giá cà phê nhân xô ở Tây Nguyên tăng 500–600 đồng/kg, lên <b>84.500–85.300 đồng/kg</b>; Lâm Đồng 84.500 đồng/kg, thấp nhất vùng. Giá đã xuống khoảng 83.000 đồng/kg đầu tháng 11 trước khi hồi lại. Trên sàn, Robusta London kỳ hạn tháng 11/2026 ở 3.285 USD/tấn, Arabica New York kỳ hạn tháng 12/2026 ở 280 cent/lb; báo lưu ý vụ thu hoạch vào cao điểm nên đà tăng chưa chắc bền. <a href='/gia-ca-phe'>Xem biểu đồ giá →</a>",
    yNghia: "Đây là giá cà phê nhân thông thường, không phải giá cà phê đặc sản bán theo lô; số liệu đổi hằng ngày, đây là mốc ghi nhận ngày 10/11.",
    nguon: "https://baolaocai.vn/gia-ca-phe-hom-nay-1011-trong-nuoc-tang-phien-thu-ba-lien-tiep-post914072.html", nguonTen: "Báo Lào Cai" },
  { id: "kenya-ban-do-huong-vi-ca-phe-2026", ngay: "2026-11-04", pham: "Thế giới", nhan: "Khoa học",
    tieuDe: "Kenya vẽ bản đồ hương vị cà phê toàn quốc, mở miễn phí năm 2027",
    tomTat: "Cục Cà phê Kenya, FAO tại Kenya và Kenya Coffee Platform tổ chức nếm thử <b>hơn 500 mẫu cà phê từ 34 hạt (county)</b>, dự kiến huy động 300 người thử nếm chuyên nghiệp trong và ngoài nước, phiên nếm ngày 15–16/11/2026 tại Nairobi. Kết quả sẽ thành <b>Kenya Coffee Flavor Atlas</b> — hồ sơ hương vị theo vùng, bản đồ và cơ sở dữ liệu cảm quan — cho tải miễn phí từ năm 2027. <a href='/kien-thuc/sl28-la-gi'>SL28, giống làm nên tên tuổi Kenya →</a>",
    yNghia: "Bản đồ hương vị theo vùng là cách một nước trồng cà phê tự kể câu chuyện chất lượng bằng dữ liệu — các vùng như Lâm Đồng, Sơn La hay Tây Nguyên cũng có thể làm theo.",
    nguon: "https://dailycoffeenews.com/2026/11/04/hundreds-of-cuppers-to-help-build-a-kenya-coffee-flavor-atlas/", nguonTen: "Daily Coffee News" },
  { id: "costa-rica-el-nino-giam-uoc-tinh-vu-2026", ngay: "2026-11-06", pham: "Thế giới", nhan: "Khí hậu",
    tieuDe: "El Niño khiến Costa Rica hạ ước tính vụ cà phê 10–15%",
    tomTat: "Theo Daily Coffee News, Viện Cà phê Costa Rica (ICAFE) ghi nhận các ước tính sản lượng vụ này bị hạ <b>10–15%</b> so với dự báo trước đó, do tác động của El Niño lên lượng mưa và nhiệt độ. Đây là mức giảm so với ước tính ban đầu, chưa phải con số sản lượng chính thức so với năm trước.",
    yNghia: "El Niño là rủi ro thời tiết chung của cả vành đai cà phê; khi một nước trồng Arabica phải hạ ước tính vụ, nhà vườn và nhà rang Việt Nam nên theo dõi tác động lên giá.",
    nguon: "https://dailycoffeenews.com/2026/11/06/weekly-coffee-news-costa-rica-harvest-concerns-restoring-iconic-coffee-sign/", nguonTen: "Daily Coffee News" },
  { id: "gia-ca-phe-tay-nguyen-29-10-2026", ngay: "2026-10-30", pham: "Việt Nam", nhan: "Thị trường",
    tieuDe: "Giá cà phê Tây Nguyên xuống khoảng 88.000 đồng/kg khi vụ mới vào",
    tomTat: "Theo Báo Văn hóa, giá cà phê nhân xô ngày 29/10/2026 giảm 500–800 đồng/kg, còn <b>88.000–88.500 đồng/kg</b>; Lâm Đồng thấp nhất, 88.000 đồng/kg. Phiên 28/10, Robusta London kỳ hạn tháng 1/2027 chốt 3.199 USD/tấn, Arabica New York kỳ hạn tháng 12/2026 giảm 2,38% còn 286,75 cent/lb. Nguyên nhân được nêu là vụ thu hoạch ở Việt Nam bắt đầu và nguồn cung quốc tế cải thiện.",
    yNghia: "Đây là giá cà phê nhân thông thường, không phải giá cà phê đặc sản bán theo lô; số liệu đổi hằng ngày, đây là mốc ghi nhận ngày 29/10.",
    nguon: "https://baovanhoa.vn/kinh-te/gia-ca-phe-hom-nay-30102026-ap-luc-vu-moi-va-dien-bien-san-dan-xen-280322.html", nguonTen: "Báo Văn hóa" },
  { id: "wcr-thu-nghiem-32-giong-arabica-17-nuoc", ngay: "2026-10-22", pham: "Thế giới", nhan: "Khoa học",
    tieuDe: "Thử nghiệm 32 giống Arabica ở 17 nước: giống lai F1 cho năng suất cao nhất",
    tomTat: "Phân tích mới trên tạp chí <i>Scientific Reports</i>, do CIAT và World Coffee Research (WCR) dẫn dắt, dùng dữ liệu đồng ruộng 2015–2023 của <b>32 giống Arabica tại 30 điểm ở 17 nước</b>. Hai giống lai F1 là <b>H1 Centroamericano</b> và EC16 (Mundo Maya) cho năng suất cao nhất, tiếp theo là Parainema và Ruiru 11, cả bốn đều kháng gỉ sắt tương đối tốt; các giống có lai gene từ loài khác vượt trội giống Arabica thuần cả về năng suất lẫn sức kháng gỉ sắt. H1 hợp khí hậu ấm và ổn định hơn, còn bệnh gỉ sắt thường nặng hơn ở nơi nóng ẩm; nghiên cứu không đánh giá chất lượng tách. <a href='/kien-thuc/centroamericano-h1'>Centroamericano H1 là gì →</a>",
    yNghia: "Với nhà vườn Arabica Việt Nam, dữ liệu so giống trên nhiều vùng khí hậu là cơ sở tham khảo khi tính chuyện thay giống — nhưng năng suất cao chưa nói gì về vị trong tách.",
    nguon: "https://dailycoffeenews.com/2026/10/22/massive-coffee-variety-trial-reveals-yield-and-leaf-rust-winners/", nguonTen: "Daily Coffee News" },
  { id: "wbc-2026-pan-wei-trung-quoc", ngay: "2026-10-25", pham: "Thế giới", nhan: "Cuộc thi",
    tieuDe: "Barista Trung Quốc Pan Wei vô địch World Barista Championship 2026",
    tomTat: "Ngày 25/10/2026, <b>Pan Wei</b> (Trung Quốc) đăng quang Giải vô địch Barista Thế giới (WBC) tại thành phố Panama, trong khuôn khổ World of Coffee Panamá 2026. Giải có đại diện từ <b>60 quốc gia</b>, thi pha espresso, đồ uống có sữa và đồ uống sáng tạo từ cà phê đặc sản. Đây là lần đầu sự kiện được tổ chức ở Mỹ Latinh và ở một nước trồng cà phê.",
    yNghia: "Ngôi vô địch thế giới vừa về tay một barista châu Á, cho thấy trình độ pha chế trong khu vực đã ngang tầm thế giới — mốc để barista Việt Nam so mình.",
    nguon: "https://www.prensa-latina.cu/2026/10/25/barista-chino-gana-campeonato-mundial-en-panama/", nguonTen: "Prensa Latina" },
  { id: "vicofa-nien-vu-2025-2026-ky-luc-8-5-ty-usd", ngay: "2026-10-19", pham: "Việt Nam", nhan: "Thị trường",
    tieuDe: "Niên vụ 2025–2026: cà phê Việt Nam xuất khẩu kỷ lục 8,5 tỷ USD",
    tomTat: "Tại hội nghị tổng kết ngày 19/10/2026, Hiệp hội Cà phê Ca cao Việt Nam (Vicofa) cho biết niên vụ 2025–2026 Việt Nam xuất khẩu khoảng <b>1,8 triệu tấn</b>, thu <b>8,5 tỷ USD</b> — cao nhất từ trước tới nay; lượng tăng khoảng 21% nhưng tiền chỉ tăng khoảng 1%. Cà phê nhân xanh đạt 1,65 triệu tấn, 7 tỷ USD (giá trị giảm 1,5%), trong khi cà phê chế biến đạt khoảng 142.600 tấn, <b>1,5 tỷ USD, tăng 14%</b>. Sản lượng niên vụ gần 1,9 triệu tấn, Robusta chiếm 90%.",
    yNghia: "Hàng nhân xanh bán nhiều hơn mà giá trị giảm, còn hàng chế biến tăng đều — phần tăng thêm nằm ở chất lượng và chế biến, không nằm ở sản lượng.",
    nguon: "https://vtv.vn/xuat-khau-ca-phe-lap-ky-luc-mang-ve-85-ty-usd-100261019181905409.htm", nguonTen: "VTV" },
  { id: "gia-ca-phe-tay-nguyen-21-10-2026", ngay: "2026-10-21", pham: "Việt Nam", nhan: "Thị trường",
    tieuDe: "Giá cà phê Tây Nguyên hồi lên khoảng 94.000 đồng/kg",
    tomTat: "Ngày 21/10/2026, giá cà phê nhân xô ở Tây Nguyên tăng 800–900 đồng/kg, lên <b>93.200–94.000 đồng/kg</b>, sau khi xuống 91.000–92.000 đồng/kg giữa tháng 10; Lâm Đồng 93.200 đồng/kg. Trên sàn, Robusta London kỳ hạn tháng 11/2026 giảm về 3.418 USD/tấn, Arabica New York kỳ hạn tháng 12/2026 giảm 5,60 cent về 310,10 cent/lb sau khi lên mức cao nhất khoảng một tháng.",
    yNghia: "Đây là giá cà phê nhân thông thường, không phải giá cà phê đặc sản bán theo lô; số liệu đổi hằng ngày, đây là mốc ghi nhận ngày 21/10.",
    nguon: "https://baolaocai.vn/gia-ca-phe-hom-nay-2110-tay-nguyen-tang-manh-the-gioi-quay-dau-giam-post912442.html", nguonTen: "Báo Lào Cai" },
  { id: "gia-ca-phe-tay-nguyen-17-10-2026", ngay: "2026-10-17", pham: "Việt Nam", nhan: "Thị trường",
    tieuDe: "Giá cà phê Tây Nguyên còn 91.100–92.000 đồng/kg khi vào vụ thu hoạch",
    tomTat: "Sáng 17/10/2026, giá cà phê nhân xô ở Tây Nguyên giảm 1.500 đồng/kg so với hôm trước, còn <b>91.100–92.000 đồng/kg</b>; Lâm Đồng thấp nhất vùng, 91.100 đồng/kg. Ngược chiều trong nước, trên sàn Robusta London kỳ hạn tháng 11/2026 tăng lên 3.414 USD/tấn, Arabica New York kỳ hạn tháng 12/2026 tăng 3,66% lên 305,60 cent/lb. Vụ thu hoạch ở Việt Nam đã bắt đầu, giới buôn dự báo sản lượng khá ổn định so với năm trước.",
    yNghia: "Đây là giá cà phê nhân thông thường, không phải giá cà phê đặc sản bán theo lô; số liệu đổi hằng ngày, đây là mốc ghi nhận sáng 17/10.",
    nguon: "https://doanhnghiephoinhap.vn/gia-ca-phe-hom-nay-17102026-gia-ca-phe-tay-nguyen-giam-sau-robusta-va-arabica-dong-loat-tang-151821.html", nguonTen: "Doanh nghiệp và Hội nhập" },
  { id: "my-lab-nghien-cuu-ca-phe-cacao-hawaii-2026", ngay: "2026-10-16", pham: "Thế giới", nhan: "Khoa học",
    tieuDe: "Mỹ lập chương trình nghiên cứu cà phê và cacao, có World Coffee Research tham gia",
    tomTat: "Bộ Ngoại giao Mỹ tài trợ <b>Feed the Future Innovation Lab for Coffee and Cacao</b> do Đại học Hawaiʻi tại Mānoa dẫn dắt, Đại học Clemson đồng điều hành, với <b>8 triệu USD cho năm đầu</b> và thỏa thuận có thể kéo dài tới 5 năm. Đối tác gồm World Coffee Research, Coffee Quality Institute và nhiều trường đại học Mỹ; trọng tâm là lai tạo giống cà phê, cacao kháng bệnh và chịu hạn, quản lý vườn và sơ chế sau thu hoạch, ở các vùng trồng tại Mỹ, Mỹ Latinh, châu Phi và châu Á. Chương trình lấp một phần khoảng trống tài trợ sau khi cơ quan USAID bị giải thể năm 2025. <a href='/kien-thuc/vi-sao-ca-phe-nhieu-giong'>Vì sao cà phê có nhiều giống →</a>",
    yNghia: "Giống chịu hạn, kháng bệnh là bài toán sống còn của cả Arabica Lâm Đồng lẫn Robusta Tây Nguyên; nghiên cứu được tài trợ ở châu Á là nguồn kết quả đáng theo dõi.",
    nguon: "https://dailycoffeenews.com/2026/10/16/university-of-hawaii-to-lead-new-federal-coffee-and-cacao-research-lab/", nguonTen: "Daily Coffee News" },
  { id: "xuat-khau-ca-phe-9-thang-2026", ngay: "2026-10-06", pham: "Việt Nam", nhan: "Thị trường",
    tieuDe: "9 tháng 2026: Việt Nam xuất khẩu nhiều cà phê hơn nhưng thu về ít tiền hơn",
    tomTat: "Chín tháng đầu năm 2026, Việt Nam xuất khẩu khoảng <b>1,4 triệu tấn</b> cà phê, tăng 15,4% về lượng, nhưng chỉ thu <b>6,54 tỷ USD</b>, giảm 7,3% so với cùng kỳ; giá xuất khẩu bình quân giảm 19,7%, còn 4.537,3 USD/tấn. Hiệp hội Cà phê Ca cao Việt Nam (Vicofa) cho rằng giá giảm chủ yếu do nhiều nước mở rộng diện tích sau ba năm giá cao, và đề xuất phát triển dòng cà phê đặc sản, hữu cơ cho phân khúc cao cấp ở châu Âu. Cà phê chế biến sâu chỉ dùng 8–10% nguyên liệu nhưng có thể chiếm 17–18% giá trị xuất khẩu.",
    yNghia: "Bán nhiều mà thu ít là lý do rõ nhất để cà phê Việt đi theo hướng chất lượng và chế biến sâu thay vì chạy theo sản lượng.",
    nguon: "https://en.vietnamplus.vn/vietnam-seeks-to-boost-value-expand-markets-for-coffee-sector-post353131.vnp", nguonTen: "VietnamPlus (TTXVN)" },
  { id: "robusta-toan-cau-2026-9-mau-viet-nam-top-20", ngay: "2026-10-09", pham: "Việt Nam", nhan: "Cuộc thi",
    tieuDe: "9 mẫu Robusta Việt Nam vào top 20 Cuộc thi Cà phê Robusta Toàn cầu lần 3",
    tomTat: "Theo VTV, Việt Nam có <b>9 mẫu</b> lọt top 20 Cuộc thi Cà phê Robusta Toàn cầu lần thứ 3, trong đó <b>6 mẫu</b> của các thành viên Hiệp hội Cà phê Buôn Ma Thuột. Mẫu dự thi lấy từ niên vụ 2025–2026, phải hái chín bằng tay, sơ chế phù hợp, nhân xanh đồng đều, không lỗi; sau vòng đánh giá cộng đồng, mẫu được chấm theo thang 100 điểm. Bài báo chưa nêu thứ hạng cụ thể của từng mẫu. <a href='/kien-thuc/fine-robusta-la-gi'>Fine Robusta là gì →</a>",
    yNghia: "Robusta Việt muốn được chấm điểm như hàng đặc sản thì phải hái chín và sơ chế kỹ — đúng những tiêu chí mà các mẫu lọt top 20 phải đạt.",
    nguon: "https://vtv.vn/9-mau-ca-phe-robusta-viet-nam-lot-top-20-toan-cau-100261009074556805.htm", nguonTen: "VTV" },
  { id: "iisd-eudr-nong-ho-nho-2026", ngay: "2026-10-07", pham: "Thế giới", nhan: "Chính sách",
    tieuDe: "Báo cáo IISD: nông hộ nhỏ vẫn khó đáp ứng luật chống phá rừng của EU",
    tomTat: "Viện Quốc tế về Phát triển Bền vững (IISD, Canada) khảo sát <b>333 nông dân và tổ chức sản xuất ở 16 nước</b>, trong đó có người trồng cà phê. Rào cản lớn nhất là giấy tờ đất, chi phí tuân thủ, truy xuất nguồn gốc và năng lực kỹ thuật; <b>79% người trả lời trồng cà phê</b> cho rằng yêu cầu khắt khe hơn có thể đẩy nông dân sang các thị trường ít quy định hơn. Luật EUDR áp dụng với doanh nghiệp lớn và vừa từ <b>30/12/2026</b>, với phần lớn doanh nghiệp siêu nhỏ và nhỏ từ 30/6/2027. Nhóm tác giả lưu ý mẫu khảo sát không đồng đều, không đại diện về thống kê.",
    yNghia: "Chưa đầy ba tháng nữa EUDR áp dụng: nhà vườn Việt Nam muốn bán sang châu Âu cần sớm có bản đồ vườn và hồ sơ truy xuất.",
    nguon: "https://dailycoffeenews.com/2026/10/07/eudr-compliance-gaps-persist-for-smallholders-new-report-finds/", nguonTen: "Daily Coffee News" },
  { id: "gia-ca-phe-tay-nguyen-10-10-2026", ngay: "2026-10-10", pham: "Việt Nam", nhan: "Thị trường",
    tieuDe: "Giá cà phê Tây Nguyên giảm về khoảng 92.000 đồng/kg khi vụ mới bắt đầu",
    tomTat: "Ngày 10/10/2026, giá cà phê nhân xô ở Tây Nguyên giảm 1.000 đồng/kg, còn <b>91.200–92.000 đồng/kg</b>; Lâm Đồng thấp nhất, 91.200 đồng/kg. Trên sàn, Robusta London kỳ hạn tháng 11/2026 giảm 62 USD xuống 3.423 USD/tấn, Arabica New York kỳ hạn tháng 12/2026 còn 289,05 cent/lb. Theo Báo Lâm Đồng (8/10), phần lớn cà phê trong tỉnh còn đang nuôi trái nhưng một số vườn phía Tây đã bắt đầu thu hoạch, hái lựa quả chín trước.",
    yNghia: "Đây là giá cà phê nhân thông thường, không phải giá cà phê đặc sản bán theo lô; số liệu đổi hằng ngày, đây là mốc ghi nhận ngày 10/10.",
    nguon: "https://baolaocai.vn/gia-ca-phe-hom-nay-10102026-gia-trong-nuoc-giam-sau-post911537.html", nguonTen: "Báo Lào Cai",
    nguon2: "https://baolamdong.vn/nong-dan-phia-tay-lam-dong-hao-huc-vao-vu-thu-hoach-ca-phe-468285.html", nguonTen2: "Báo Lâm Đồng" },
  { id: "ngay-ca-phe-quoc-te-lhq-lan-dau-2026", ngay: "2026-10-01", pham: "Thế giới", nhan: "Sự kiện",
    tieuDe: "1/10/2026: lần đầu Ngày Cà phê Quốc tế được Liên Hợp Quốc chính thức công nhận",
    tomTat: "Ngày 1/10 đã được Tổ chức Cà phê Quốc tế (ICO) chọn làm Ngày Cà phê Quốc tế từ năm 2015, nhưng đến 10/3/2026 Đại hội đồng Liên Hợp Quốc mới thông qua nghị quyết công nhận chính thức, với <b>150 phiếu thuận, 1 phiếu chống (Mỹ), 1 phiếu trắng (Canada)</b>. Nghị quyết do Brazil và nhóm nòng cốt 18 nước đề xuất, <b>trong đó có Việt Nam</b>. Năm 2026 là lần đầu ngày này diễn ra với tư cách ngày quốc tế của Liên Hợp Quốc.",
    yNghia: "Việt Nam đứng trong nhóm đề xuất nên có thêm một dịp chính thức mỗi năm để giới thiệu cà phê Việt ra thế giới, nhất là phân khúc chất lượng cao.",
    nguon: "https://dailycoffeenews.com/2026/10/01/today-is-the-first-official-un-international-coffee-day-guess-which-one-country-voted-against-it/", nguonTen: "Daily Coffee News",
    nguon2: "https://baochinhphu.vn/dai-hoi-dong-lhq-thong-qua-nghi-quyet-ve-ngay-quoc-te-ca-phe-do-viet-nam-dong-de-xuat-102260311142027593.htm", nguonTen2: "Báo Chính phủ" },
  { id: "best-of-panama-2026-dau-gia", ngay: "2026-09-24", pham: "Thế giới", nhan: "Cuộc thi",
    tieuDe: "Đấu giá Best of Panama 2026: lô Gesha đắt nhất bán 18.004 USD/kg",
    tomTat: "Phiên đấu giá Best of Panama ngày 24/9/2026 bán <b>50 lô</b> (mỗi lô 15 kg), nhận <b>24.544 lượt trả giá</b>, tổng thu khoảng <b>3,04 triệu USD</b>. Lô cao nhất là Elida Geisha Torre của gia đình Lamastus: 15 kg bán được 270.060 USD, tức <b>18.004 USD/kg</b>. Lô này sơ chế ướt, ủ lên men ở 14–17°C và phơi trong buồng lạnh. <a href='/kien-thuc/gesha-la-gi'>Gesha là gì và vì sao đắt →</a>",
    yNghia: "Mức giá này cho thấy thị trường trả tiền cho giống tốt cộng sơ chế kỹ, không chỉ cho cái tên Gesha — bài học cho các lô Arabica vùng cao Lâm Đồng.",
    nguon: "https://newsroompanama.com/2026/09/24/18000-per-kilo-generating-more-than-3-million-in-sales-at-the-best-of-panama-auction-not-gold-or-silver-it-is-panamanian-coffee/", nguonTen: "Newsroom Panama" },
  { id: "ico-nen-tang-du-lieu-ca-phe", ngay: "2026-09-30", pham: "Thế giới", nhan: "Thị trường",
    tieuDe: "ICO mở nền tảng dữ liệu cà phê thế giới, xem miễn phí",
    tomTat: "Ngày 30/9/2026, Tổ chức Cà phê Quốc tế (ICO) ra mắt <b>Coffee Market Intelligence Platform</b> (data.ico.org) tại phiên họp thứ 142 của Hội đồng Cà phê Quốc tế ở Geneva. Nền tảng gom về một chỗ: giá (chỉ số tổng hợp ICO, Arabica New York, Robusta London), xuất nhập khẩu theo từng nước, sản lượng, tiêu thụ và tồn kho. Dữ liệu <b>năm gần nhất xem miễn phí</b>; số liệu lịch sử dành cho thành viên và người đăng ký.",
    yNghia: "Nhà vườn, nhà rang nhỏ ở Việt Nam giờ tra được số liệu cà phê thế giới từ nguồn chính thức, thay vì nghe đồn.",
    nguon: "https://dailycoffeenews.com/2026/09/30/ico-puts-global-coffee-market-data-in-one-interactive-place/", nguonTen: "Daily Coffee News" },
  { id: "gia-ca-phe-tay-nguyen-30-9-2026", ngay: "2026-09-30", pham: "Việt Nam", nhan: "Thị trường",
    tieuDe: "Giá cà phê Tây Nguyên cuối tháng 9 về sát 94.000 đồng/kg",
    tomTat: "Ngày 30/9/2026, giá cà phê nhân xô ở Tây Nguyên tăng 200 đồng/kg, dao động <b>93.200–94.000 đồng/kg</b>; Lâm Đồng ở mức thấp nhất vùng, 93.200 đồng/kg. Trên sàn, Robusta London kỳ hạn tháng 11/2026 đạt 3.412 USD/tấn, Arabica New York kỳ hạn tháng 12/2026 lên 288,75 cent/lb. Người mua và người bán vẫn thận trọng khi vụ thu hoạch mới đến gần.",
    yNghia: "Đây là giá cà phê nhân thông thường, không phải giá cà phê đặc sản bán theo lô; số liệu đổi hằng ngày, đây là mốc ghi nhận ngày 30/9.",
    nguon: "https://baolaocai.vn/gia-ca-phe-hom-nay-309-robusta-arabica-cung-bat-tang-manh-post910701.html", nguonTen: "Báo Lào Cai" },
  { id: "my-ky-luc-uong-ca-phe-dac-san-2026", ngay: "2026-09-17", pham: "Thế giới", nhan: "Thị trường",
    tieuDe: "Mỹ: tỷ lệ người uống cà phê đặc sản lập kỷ lục mới",
    tomTat: "Báo cáo National Coffee Data Trends mùa thu 2026 của Hiệp hội Cà phê Quốc gia Mỹ (NCA) cho thấy <b>48% người trưởng thành ở Mỹ</b> đã uống cà phê đặc sản trong ngày hôm trước — mức cao nhất từng ghi nhận. Đồ uống espresso cũng lập kỷ lục: 47% đã uống trong tuần qua, tăng 17,5% so với năm 2022. Khảo sát thực hiện tháng 6/2026.",
    yNghia: "Nhu cầu cà phê đặc sản ở một trong những thị trường lớn nhất thế giới vẫn tăng — đầu ra rộng hơn cho cà phê đặc sản xuất khẩu, trong đó có Việt Nam.",
    nguon: "https://www.convenience.org/stay-current/news/2026/september/17/nca-specialty-coffee-consumption-hits-record-high", nguonTen: "NACS (theo NCA)" },
  { id: "kew-robusta-chiu-nong-khong-chiu-han", ngay: "2026-08-28", pham: "Thế giới", nhan: "Khí hậu",
    tieuDe: "Nghiên cứu Kew: Robusta chịu nóng nhưng không chịu hạn — Việt Nam được nêu tên",
    tomTat: "Nghiên cứu của nhóm Aaron Davis (Vườn Thực vật Hoàng gia Kew, Anh) đăng trên tạp chí <i>Sustainable Development</i> cho rằng quan niệm “Robusta chống chịu biến đổi khí hậu tốt hơn Arabica” là một “huyền thoại trên mạng”. Robusta chịu nóng tốt hơn Arabica nhưng <b>không chịu được hạn</b>; các nước trồng lớn như Brazil, <b>Việt Nam</b> và Ấn Độ phải dựa vào tưới nước để giữ năng suất. <a href='/kien-thuc/do-cao-khong-con-la-tat-ca'>Gu đã viết về khí hậu và tương lai cây cà phê →</a>",
    yNghia: "Robusta không phải “lá chắn khí hậu” tự nhiên: với các vùng Robusta như Tây Nguyên, nước tưới mùa khô là điểm yếu cần tính tới.",
    nguon: "https://kfgo.com/2026/08/28/robusta-coffee-climate-resilience-an-internet-myth-author-of-new-study-says/", nguonTen: "KFGO" },
  { id: "vietnam-amazing-cup-2026", ngay: "2026-09-03", pham: "Việt Nam", nhan: "Cuộc thi",
    tieuDe: "Vietnam Amazing Cup 2026: Lâm Đồng thắng lớn, Bui Coffee Supply có mẫu Robusta được ưa chuộng nhất",
    tomTat: "Cuộc thi cà phê đặc sản Việt Nam 2026 (tổ chức tại Buôn Ma Thuột, Đắk Lắk) thu hút <b>182 mẫu từ 81 nhà sản xuất</b> ở 7 vùng, tổng khoảng <b>348 tấn</b> (86 tấn Arabica, 262 tấn Robusta). Lâm Đồng thắng đậm: hai giải Nhất đều thuộc về nhà sản xuất ở Lâm Đồng (nổi bật với sơ chế lên men kép), và mẫu <b>Robusta được ưa chuộng nhất thuộc về Bui Coffee Supply</b> (Lâm Đồng) — nhà rang Gu có theo dõi. Dấu hiệu rõ của việc specialty Việt Nam đang chuyển từ quy mô nhỏ sang sản lượng thương mại.",
    nguon: "https://vovworld.vn/en-US/news/lam-dong-scores-big-at-vietnam-specialty-coffee-awards-2026-2430684.vov5", nguonTen: "VOV World",
    yNghia: "Hai giải Nhất về Lâm Đồng và 348 tấn đăng ký dự thi — tín hiệu cà phê đặc sản Việt Nam đã có sản lượng để bán thương mại, không còn là vài bao nhỏ lẻ." },
  { id: "ban-do-gene-liberica-3-loai", ngay: "2026-09-03", pham: "Thế giới", nhan: "Khoa học",
    tieuDe: "Bản đồ gene cây cà phê được vẽ lại: Liberica tách thành 3 loài, dòng lai Coffea × libex được đặt tên",
    tomTat: "Nghiên cứu của nhóm Royal Botanic Gardens, Kew trên <i>Nature Plants</i> (2025) tách “phức hợp Liberica” thành ba loài riêng biệt (<i>C. liberica</i>, <i>C. dewevrei</i>/Excelsa, <i>C. klainei</i>), nâng số loài cà phê được công nhận lên 133. Một nghiên cứu khác trên <i>Scientific Reports</i> (2026) chính thức đặt tên dòng lai <b>Coffea × libex</b> (Liberica × Excelsa) — hướng mở rộng “kho gene” chịu nóng, khô cho cà phê. <a href='/kien-thuc/do-cao-khong-con-la-tat-ca'>Gu đã viết bài phân tích chi tiết →</a>",
    nguon: "https://www.nature.com/articles/s41477-025-02073-y", nguonTen: "Nature Plants",
    yNghia: "Thêm loài và dòng lai mới là thêm “kho gene” chịu nóng, chịu khô — nguồn giống dự phòng khi khí hậu ép Arabica và Robusta." },
  { id: "gia-ca-phe-lam-dong-giua-2026", ngay: "2026-09-03", pham: "Việt Nam", nhan: "Thị trường",
    tieuDe: "Giá cà phê Lâm Đồng neo cao trong năm 2026",
    tomTat: "Theo báo Lâm Đồng, giữa tháng 7/2026 giá Robusta trên sàn London vượt <b>3.900 USD/tấn</b>; giá nhân nội địa tại Lâm Đồng (Bảo Lộc, Di Linh, Lâm Hà) dao động quanh <b>94–95 nghìn đồng/kg</b> vào cuối tháng 8/2026. Giá vẫn nhạy với thời tiết Tây Nguyên và tiến độ vụ 2025–2026. <i>(Số liệu thị trường thay đổi hằng ngày — đây là mốc ghi nhận tại thời điểm cập nhật.)</i>",
    nguon: "https://baolamdong.vn/gia-ca-phe-hom-nay-16-7-2026-noi-dia-dong-loat-tang-1-200-dong-kg-robusta-vuot-3-900-usd-tan-453742.html", nguonTen: "Báo Lâm Đồng",
    yNghia: "Đây là giá cà phê nhân thông thường, không phải giá cà phê đặc sản bán theo lô; số liệu đổi hằng ngày." }
];

/* ---- Vùng nguyên liệu — hub kiến thức cà phê Lâm Đồng.
   `diaDanh` để đối chiếu; sản phẩm nối vùng qua trường vungSlug của SP.
   Trường vi / than (mô tả CHỮ) là phần soạn nội dung riêng — để placeholder khi chưa có. ---- */
const VUNG = [
  {
    slug: "cau-dat", ten: "Cầu Đất",
    anh: "assets/img/regions/cau-dat.jpg",
    diaDanh: ["Cầu Đất"],
    tinh: "Xuân Trường, Đà Lạt, Lâm Đồng",
    doCao: "~1.400–1.650m",
    giong: "Bourbon, Typica, Catimor",
    hopPha: "V60 / Pour over",
    tagline: "Chua sáng, hương hoa, hậu vị sạch — Arabica vùng cao 1.400–1.650m.",
    viNgan: "Chua sáng như cam chanh, hương hoa.",
    tags: ["Arabica", "Chua sáng", "Pour over"],
    camQuan: { chua: 5, body: 2, hoa: 5, choco: 1 },
    hopPhaVi: "V60 / pour over giữ được độ chua sáng và hương hoa tốt hơn pha phin.",
    nen: ["Thích pour over / V60", "Thích hương hoa, vị trái cây", "Thích chua sáng, uống không đường"],
    khong: ["Thích body thật dày", "Thích vị chocolate đậm", "Chủ yếu pha phin truyền thống"],
    giongMoTa: [
      ["Bourbon", "ngọt, hậu vị dày"],
      ["Typica", "tinh tế, thanh"],
      ["Catimor", "khoẻ, ổn định năng suất"]
    ],
    huongChinh: "Hoa · cam chanh",
    khongHopNgan: "Người thích cà phê đậm kiểu truyền thống",
    diemDacBiet: { title: "Điểm đặc biệt của Cầu Đất", html: "<p>Người Pháp trồng Arabica ở đây từ đầu thế kỷ 20 — Cầu Đất là <b>cái nôi của Arabica đặc sản Việt Nam</b>, và tới nay vẫn là chuẩn tham chiếu cho vị chua sáng, hương hoa của cà phê Việt.</p>" },
    dinhNghia: "Cầu Đất là vùng Arabica cao và lâu đời bậc nhất Việt Nam, nổi bật với độ chua sáng, hương hoa và hậu vị sạch.",
    motCau: "Cầu Đất là vùng Arabica ở Đà Lạt, độ cao ~1.400–1.650m, nổi bật với vị chua sáng kiểu cam chanh, hương hoa và hợp pha V60 / pour over.",
    taiSao: [
      "<p><b>Độ cao lớn (1.400–1.650m)</b> khiến ngày nắng, đêm lạnh; quả cà phê <b>chín chậm</b> và tích được nhiều đường, nhiều tiền chất hương. Vì vậy ly cà phê Cầu Đất thường có <b>độ chua sáng như cam chanh, hương hoa, thân vừa và hậu vị sạch kéo dài</b> — đúng chất Arabica vùng cao.</p>",
      "<p>Chính độ chua sáng và hương hoa này khiến Cầu Đất <b>hợp pha V60 / pour over</b> hơn pha phin đậm: cách pha chậm bằng giấy lọc giữ được lớp hương tinh tế mà phin dễ làm mất.</p>"
    ],
    nhanXet: "Nếu bạn muốn trải nghiệm 'specialty' rõ nhất — chua trái cây, thơm hoa, khác hẳn cà phê truyền thống — Cầu Đất là nơi để bắt đầu. Nhưng nếu bạn quen gu đậm đắng, hãy làm quen từ từ.",
    themVao: [
      "<p>Người Pháp đã trồng <a href=\"/kien-thuc\">Arabica</a> ở Cầu Đất từ đầu thế kỷ 20, nên đây thường được xem là <b>cái nôi của Arabica đặc sản Việt Nam</b>. Khi mua, hãy để ý nhãn có ghi rõ giống và độ cao — đó là dấu hiệu của một gói được làm nghiêm túc.</p>"
    ],
    faq: [
      { q: "Cà phê Cầu Đất có gì đặc biệt?", a: "Cầu Đất là vùng Arabica cao và lâu đời bậc nhất Việt Nam. Độ cao lớn cho cà phê chua sáng, hương hoa, hậu vị sạch — chất vị đặc sản rõ rệt, khác cà phê truyền thống." },
      { q: "Cà phê Cầu Đất hợp pha gì?", a: "Hợp pha V60 / pour over nhất, để giữ độ chua sáng và hương hoa. Pha phin vẫn được nhưng dễ làm mất lớp hương tinh tế." },
      { q: "Cầu Đất trồng giống cà phê nào?", a: "Chủ yếu Arabica: Bourbon và Typica (dòng cổ, tinh tế) cùng Catimor (khoẻ, năng suất cao)." },
      { q: "Cà phê Cầu Đất có chua không?", a: "Có, và đó là điểm mạnh. Độ chua ở đây là chua trái cây sáng kiểu cam chanh, không phải chua hỏng — dấu hiệu của Arabica vùng cao chất lượng." }
    ],
    vi: "Chua sáng kiểu cam chanh, hương hoa, thân vừa, hậu vị sạch và dài.",
    diemNhan: ["Độ cao ~1.500m", "Arabica trồng từ thời Pháp", "Chua sáng, hương hoa", "Hợp V60 / pour over"],
    than: [
      "<p><b>Cầu Đất</b> nằm ở phía đông nam Đà Lạt, trên độ cao khoảng 1.400–1.650m — thuộc nhóm cao nhất cả nước cho cây cà phê. Người Pháp đã trồng Arabica ở đây từ đầu thế kỷ 20, nên đây thường được xem là <b>cái nôi của Arabica đặc sản Việt Nam</b>.</p>",
      "<p>Độ cao lớn khiến ngày nắng, đêm lạnh; quả cà phê chín chậm và tích được nhiều đường, nhiều tiền chất hương. Kết quả trong ly thường là <b>độ chua sáng như cam chanh, hương hoa, thân vừa phải và hậu vị sạch kéo dài</b> — đúng chất Arabica vùng cao. Vì chua sáng, cà phê Cầu Đất hợp <b>V60 / pour over</b> hơn là pha phin đậm.</p>",
      "<p>Các giống phổ biến gồm Bourbon, Typica (dòng cổ, tinh tế) và Catimor (khoẻ, năng suất cao). Khi mua, hãy để ý nhãn có ghi rõ giống và độ cao không — đó là dấu hiệu của một gói được làm nghiêm túc.</p>"
    ]
  },
  {
    slug: "nam-ban", ten: "Nam Ban",
    anh: "assets/img/regions/nam-ban.jpg",
    diaDanh: ["Nam Ban", "Lâm Hà"],
    tinh: "Lâm Hà, Lâm Đồng",
    doCao: "thấp hơn Cầu Đất (~800–1.000m)",
    giong: "Robusta và Arabica",
    hopPha: "Phin · Espresso",
    tagline: "Body dày, vị chocolate rõ, ít chua — vùng thấp hơn Cầu Đất.",
    viNgan: "Body dày, chocolate, ít chua.",
    tags: ["Robusta & Arabica", "Chocolate", "Pha phin"],
    camQuan: { chua: 2, body: 5, hoa: 1, choco: 5 },
    diemDacBiet: { title: "Điểm đặc biệt của Nam Ban", html: "<p>Nam Ban là nơi <b><a href=\"/kien-thuc\">Fine Robusta</a></b> của Lâm Đồng phát triển mạnh — dòng Robusta chất lượng cao, sơ chế kỹ, phá vỡ định kiến 'Robusta chỉ để pha đậm rẻ tiền'.</p>" },
    hopPhaVi: "Body dày, ít chua nên hợp pha phin và espresso đậm kiểu quen thuộc.",
    nen: ["Thích body dày, vị đậm", "Thích vị chocolate, hạt dẻ", "Chủ yếu pha phin / espresso"],
    khong: ["Thích chua sáng, hương hoa", "Thích vị trái cây nhẹ kiểu vùng cao"],
    giongMoTa: [
      ["Robusta", "đậm, mạnh, nhiều caffeine"],
      ["Arabica", "dịu và thơm hơn"]
    ],
    huongChinh: "Chocolate · hạt dẻ",
    khongHopNgan: "Người thích vị chua sáng, hương hoa",
    dinhNghia: "Nam Ban là vùng cà phê của Lâm Hà (Lâm Đồng) có body dày, độ chua dịu và là nơi Fine Robusta của Lâm Đồng phát triển mạnh.",
    motCau: "Nam Ban là vùng cà phê của Lâm Hà, độ cao ~800–1.000m, nổi bật với body dày, độ chua dịu và phù hợp pha phin hoặc espresso.",
    taiSao: [
      "<p>So với Cầu Đất, Nam Ban ở <b>độ cao thấp hơn</b> (khoảng 800–1.000m) nên khí hậu ấm hơn, quả cà phê <b>chín nhanh hơn</b>. Quả chín nhanh tích ít axit hơn — vì vậy ly cà phê Nam Ban thường có <b>body dày, độ chua thấp và vị nghiêng về chocolate, hạt dẻ</b> thay vì chua sáng như vùng cao.</p>",
      "<p>Chính chất vị đậm, ít chua này khiến Nam Ban <b>hợp pha phin và <a href=\"/kien-thuc\">espresso</a></b> — gần với gu cà phê truyền thống mà nhiều người Việt đã quen. Vùng trồng cả Robusta lẫn Arabica, và là nơi <b><a href=\"/kien-thuc\">Fine Robusta</a></b> của Lâm Đồng phát triển mạnh.</p>"
    ],
    nhanXet: "Nếu bạn đang uống cà phê truyền thống và muốn thử specialty, Nam Ban thường dễ tiếp cận hơn Cầu Đất: vẫn đậm, vẫn hợp phin, nhưng sạch và rõ vị hơn.",
    themVao: [
      "<p>Bạn có thể biết Nam Ban qua các trại <b>cà phê chồn</b> và du lịch cà phê. Tuy nhiên với cà phê đặc sản, điều đáng quan tâm hơn vẫn là giống, độ cao và cách sơ chế được ghi rõ — chồn là câu chuyện trải nghiệm, không phải thước đo chất lượng.</p>",
      "<p>Về địa danh: Nam Ban là thị trấn thuộc huyện <b>Lâm Hà</b> — tên ghép từ Lâm Đồng và Hà Nội, vùng kinh tế mới do người Hà Nội vào lập nghiệp từ cuối thập niên 1970.</p>"
    ],
    faq: [
      { q: "Cà phê Nam Ban có phải specialty không?", a: "Có những lô Nam Ban đạt chuẩn specialty, đặc biệt ở dòng Fine Robusta. Nhưng 'Nam Ban' là tên vùng, không phải chứng nhận — chất lượng vẫn tuỳ từng nhà rang và từng lô. Hãy xem nhãn có ghi rõ giống, độ cao và cách sơ chế không." },
      { q: "Nam Ban trồng Arabica hay Robusta?", a: "Cả hai. Nam Ban trồng cả Robusta và Arabica, và được biết đến nhiều với Fine Robusta — dòng Robusta chất lượng cao, sơ chế kỹ." },
      { q: "Cà phê Nam Ban hợp pha phin không?", a: "Rất hợp. Vì body dày và ít chua, Nam Ban là một trong những vùng hợp pha phin và espresso nhất trong nhóm — gần với gu cà phê truyền thống." },
      { q: "Nam Ban khác Cầu Đất thế nào?", a: "Cầu Đất cao hơn (1.400–1.650m), chua sáng, hương hoa, hợp pour over. Nam Ban thấp hơn (~800–1.000m), body dày, ít chua, hợp phin. Nói ngắn: Cầu Đất thanh và chua, Nam Ban đậm và dịu." }
    ],
    vi: "Đậm và đầy miệng hơn, độ chua dịu hơn vùng cao; dễ uống với người quen gu đậm.",
    diemNhan: ["Thuộc huyện Lâm Hà", "Độ cao thấp hơn Cầu Đất", "Đậm đà, ít chua", "Nổi tiếng cà phê chồn & du lịch"],
    than: [
      "<p><b>Nam Ban</b> là thị trấn thuộc huyện <b>Lâm Hà</b>, phía tây nam Đà Lạt. Tên ‘Lâm Hà’ ghép từ Lâm Đồng và Hà Nội — vùng kinh tế mới do người Hà Nội vào lập nghiệp từ cuối thập niên 1970.</p>",
      "<p>So với Cầu Đất, Nam Ban ở <b>độ cao thấp hơn</b> nên khí hậu ấm hơn. Cà phê ở đây thường <b>đậm và đầy miệng hơn, độ chua dịu hơn</b>, dễ uống với người quen gu đậm. Vùng trồng cả Robusta lẫn Arabica.</p>",
      "<p>Nam Ban cũng được biết đến với các trại <b>cà phê chồn</b> và du lịch cà phê — nhưng đó là câu chuyện trải nghiệm nhiều hơn là thước đo chất lượng specialty. Với cà phê đặc sản, điều đáng quan tâm vẫn là giống, độ cao và cách sơ chế được ghi rõ.</p>"
    ]
  },
  {
    slug: "lac-duong", ten: "Lạc Dương",
    anh: "assets/img/regions/lac-duong.jpg",
    diaDanh: ["Lạc Dương", "Lang Biang", "Đạ Sar"],
    tinh: "Lạc Dương, Lâm Đồng",
    doCao: "~1.400–1.500m",
    giong: "Arabica (Catimor, Bourbon)",
    hopPha: "V60 / Pour over",
    tagline: "Arabica dưới chân Lang Biang — cân bằng hơn Cầu Đất, sáng hơn Nam Ban.",
    viNgan: "Cân bằng, ngọt hậu, trái cây nhẹ.",
    tags: ["Arabica", "Cân bằng", "Pour over"],
    camQuan: { chua: 4, body: 3, hoa: 4, choco: 2 },
    diemDacBiet: { title: "Điểm đặc biệt của Lạc Dương", html: "<p>Nhiều nông hộ người <b>K'Ho</b> vẫn dùng phương pháp <b>phơi chậm trên gác mái</b>, giúp hạt khô đều và giảm phụ thuộc thời tiết — một nét sơ chế bản địa hiếm nơi nào có.</p>" },
    hopPhaVi: "Vị cân bằng nên linh hoạt — pour over để tôn hương, pha phin vẫn ngon.",
    nen: ["Muốn vị cân bằng, dễ uống", "Thích ngọt hậu, trái cây nhẹ", "Vừa pour over vừa phin"],
    khong: ["Thích vị cực mạnh, gắt", "Muốn chua thật sáng kiểu Cầu Đất"],
    giongMoTa: [
      ["Catimor", "khoẻ, ổn định, dễ trồng"],
      ["Bourbon", "ngọt, hậu vị dày"]
    ],
    huongChinh: "Trái cây nhẹ · ngọt hậu",
    khongHopNgan: "Người muốn vị cực mạnh, gắt",
    dinhNghia: "Lạc Dương là vùng Arabica dưới chân núi Lang Biang, nổi bật với vị cân bằng, ngọt hậu và nhiều nông hộ người K'Ho canh tác.",
    motCau: "Lạc Dương là vùng Arabica ở độ cao ~1.400–1.500m dưới chân Lang Biang, nổi bật với vị cân bằng, ngọt hậu, trái cây nhẹ và hợp cả pour over lẫn phin.",
    taiSao: [
      "<p><b>Khí hậu mát quanh năm</b> cùng độ cao lớn (1.400–1.500m) khiến quả cà phê <b>chín chậm</b>, cho hạt có <b>độ chua cân bằng, thân sạch và hậu vị ngọt dễ chịu</b> — không gắt như vùng cao cực đoan, cũng không đậm nặng như vùng thấp.</p>",
      "<p>Nhiều lô ở đây được sơ chế bằng phương pháp <b>phơi chậm gác mái</b> của người K'Ho, giúp hạt khô đều và ít phụ thuộc thời tiết. Vị cân bằng khiến Lạc Dương <b>linh hoạt</b>: pour over để tôn hương, pha phin vẫn ngon.</p>"
    ],
    nhanXet: "Lạc Dương là lựa chọn an toàn nhất nếu bạn chưa chắc gu của mình: đủ sạch và thơm để thấy khác cà phê thường, nhưng không chua gắt đến mức khó uống.",
    themVao: [
      "<p>Lạc Dương nằm dưới chân núi Lang Biang, phía bắc Đà Lạt, với nhiều nông hộ người <b>K'Ho</b> canh tác lâu đời — một trong những vùng <a href=\"/kien-thuc\">Arabica</a> đặc sản đáng chú ý nhất Lâm Đồng.</p>"
    ],
    faq: [
      { q: "Cà phê Lạc Dương vị thế nào?", a: "Cân bằng, ngọt hậu, có nét trái cây nhẹ. Không chua gắt như Cầu Đất, cũng không đậm nặng như vùng thấp — dễ uống và linh hoạt." },
      { q: "Lạc Dương hợp pha gì?", a: "Cả hai. Vị cân bằng nên pour over tôn được hương, mà pha phin vẫn ngon — linh hoạt hơn nhiều vùng khác." },
      { q: "Cà phê Lạc Dương trồng giống nào?", a: "Chủ yếu Arabica: Catimor (khoẻ, ổn định) và Bourbon (ngọt, hậu vị dày), phần lớn do các nông hộ K'Ho canh tác." },
      { q: "Lạc Dương khác Cầu Đất thế nào?", a: "Cùng là Arabica vùng cao, nhưng Cầu Đất chua sáng và hương hoa rõ hơn, còn Lạc Dương cân bằng và dịu hơn — dễ uống hơn với người mới." }
    ],
    vi: "Arabica dưới chân núi Lang Biang — sạch, cân bằng, nhiều nông hộ người K'Ho.",
    diemNhan: ["Dưới chân núi Lang Biang", "Arabica vùng cao", "Nhiều nông hộ K'Ho"],
    than: [
      "<p><b>Lạc Dương</b> nằm ngay dưới chân núi Lang Biang, phía bắc Đà Lạt, ở độ cao khoảng 1.400–1.500m. Đây là một trong những vùng Arabica đặc sản đáng chú ý nhất Lâm Đồng, với nhiều nông hộ người <b>K'Ho</b> canh tác lâu đời.</p>",
      "<p>Khí hậu mát quanh năm cùng độ cao lớn khiến quả cà phê chín chậm, cho hạt có <b>độ chua cân bằng, thân sạch và hậu vị dễ chịu</b>. Các giống phổ biến là Catimor và Bourbon. Nhiều lô ở đây được sơ chế bằng phương pháp phơi chậm gác mái của người K'Ho, giúp hạt khô đều và ít phụ thuộc thời tiết. Cà phê Lạc Dương hợp pha V60 hoặc pour over để tôn vị.</p>"
    ]
  },
  {
    slug: "da-lat", ten: "Đà Lạt",
    anh: "assets/img/regions/da-lat.jpg",
    diaDanh: ["Đà Lạt", "Cầu Đất", "Trạm Hành", "Xuân Trường"],
    tinh: "TP. Đà Lạt, Lâm Đồng",
    doCao: "~1.400–1.600m",
    giong: "Arabica (Bourbon, Typica, Catimor)",
    hopPha: "V60 / Pour over · Phin",
    tagline: "Thủ phủ Arabica cao nguyên — cân bằng, sạch, ngọt hậu; tên vùng rộng bao trùm nhiều tiểu vùng.",
    viNgan: "Cân bằng, sạch, ngọt hậu.",
    tags: ["Arabica vùng cao", "Cân bằng", "Pour over & phin"],
    camQuan: { chua: 3, body: 3, hoa: 3, choco: 3 },
    diemDacBiet: { title: "Điểm đặc biệt của Đà Lạt", html: "<p>‘Đà Lạt’ là <b>tên vùng rộng</b>: bên trong nó có những tiểu vùng nổi tiếng hơn như <b><a href=\"/vung-trong/cau-dat\">Cầu Đất</a></b>, Trạm Hành, Xuân Trường. Nhiều nhà rang đặt xưởng ngay tại thành phố nên gói ghi ‘Đà Lạt’ thường là blend hoặc lô gom từ các tiểu vùng quanh đó.</p>" },
    hopPhaVi: "Vị cân bằng nên linh hoạt — pour over để tôn hương, pha phin vẫn ngon.",
    nen: ["Muốn vị cân bằng, dễ uống", "Thích Arabica vùng cao sạch, ngọt hậu", "Vừa pour over vừa phin"],
    khong: ["Muốn truy xuất một tiểu vùng thật cụ thể", "Thích vị cực mạnh, gắt kiểu Robusta"],
    giongMoTa: [
      ["Bourbon", "ngọt, hậu vị dày"],
      ["Typica", "dòng cổ, tinh tế"],
      ["Catimor", "khoẻ, ổn định, dễ trồng"]
    ],
    huongChinh: "Cân bằng · ngọt hậu",
    khongHopNgan: "Người cần truy xuất tiểu vùng thật cụ thể",
    dinhNghia: "Đà Lạt là tên vùng cà phê Arabica cao nguyên ở Lâm Đồng (~1.400–1.600m), bao trùm nhiều tiểu vùng như Cầu Đất, Trạm Hành, Xuân Trường, nổi bật với vị cân bằng, sạch và ngọt hậu.",
    motCau: "Đà Lạt là tên vùng Arabica cao nguyên Lâm Đồng ở độ cao ~1.400–1.600m, bao trùm nhiều tiểu vùng, cho vị cân bằng, sạch, ngọt hậu và hợp cả pour over lẫn phin.",
    taiSao: [
      "<p><b>Khí hậu ôn đới mát quanh năm</b> cùng độ cao lớn khiến quả cà phê <b>chín chậm</b>, cho hạt có <b>độ chua cân bằng, thân sạch và hậu vị ngọt dễ chịu</b> — đây là chất chung của Arabica cao nguyên Đà Lạt. Người Pháp đã đưa Arabica lên trồng ở đây từ đầu thế kỷ 20.</p>",
      "<p>Cần lưu ý: ‘Đà Lạt’ là <b>tên vùng rộng</b>. Bên trong nó có các tiểu vùng cụ thể hơn như <a href=\"/vung-trong/cau-dat\">Cầu Đất</a> (cao và chua sáng hơn) hay <a href=\"/vung-trong/lac-duong\">Lạc Dương</a>/Lang Biang. Gói ghi ‘Đà Lạt’ thường cân bằng và an toàn; nếu muốn một hương vị đặc trưng rõ, hãy tìm nhãn ghi thẳng tiểu vùng.</p>"
    ],
    nhanXet: "Nếu bạn chưa chắc gu của mình, một gói ‘Đà Lạt’ cân bằng là điểm khởi đầu an toàn: đủ sạch và ngọt để thấy khác cà phê thường, không chua gắt đến mức khó uống.",
    themVao: [
      "<p>Là thành phố cao nguyên, Đà Lạt vừa là vùng trồng vừa là nơi đặt xưởng của nhiều nhà rang đặc sản. Vì vậy nhiều gói ‘Đà Lạt’ là blend gom từ các tiểu vùng quanh thành phố — điều đáng quan tâm vẫn là giống, độ cao và cách sơ chế được ghi rõ trên nhãn.</p>"
    ],
    faq: [
      { q: "Cà phê Đà Lạt vị thế nào?", a: "Nhìn chung cân bằng, sạch, ngọt hậu, độ chua vừa — đúng chất Arabica cao nguyên. Đây là ‘mẫu số chung’ của vùng; từng tiểu vùng như Cầu Đất sẽ chua sáng hơn." },
      { q: "‘Đà Lạt’ có phải một vùng cụ thể không?", a: "Đà Lạt là tên vùng rộng, bên trong có các tiểu vùng cụ thể hơn như Cầu Đất, Trạm Hành, Xuân Trường và lân cận là Lạc Dương/Lang Biang. Gói ghi ‘Đà Lạt’ thường là blend hoặc lô gom quanh thành phố." },
      { q: "Cà phê Đà Lạt hợp pha gì?", a: "Cả hai. Vị cân bằng nên pour over tôn được hương, mà pha phin vẫn ngon — linh hoạt hơn nhiều vùng khác." },
      { q: "Đà Lạt khác Cầu Đất thế nào?", a: "Cầu Đất là một tiểu vùng nằm trong Đà Lạt, cao hơn (1.400–1.650m) nên chua sáng và hương hoa rõ hơn. ‘Đà Lạt’ nói chung thì cân bằng và dịu hơn." }
    ],
    vi: "Arabica cao nguyên cân bằng, sạch, ngọt hậu — tên vùng rộng bao trùm nhiều tiểu vùng.",
    diemNhan: ["Thủ phủ Arabica cao nguyên", "Bao trùm nhiều tiểu vùng", "Cân bằng, sạch, ngọt hậu", "Nhiều nhà rang đặt xưởng tại đây"],
    than: [
      "<p><b>Đà Lạt</b> là thành phố cao nguyên của Lâm Đồng, ở độ cao khoảng 1.400–1.600m với khí hậu ôn đới mát quanh năm. Người Pháp đã đưa Arabica lên trồng từ đầu thế kỷ 20, nên đây thường được xem là <b>thủ phủ của Arabica đặc sản Việt Nam</b>.</p>",
      "<p>Cần hiểu ‘Đà Lạt’ là <b>tên vùng rộng</b>: bên trong nó có những tiểu vùng cụ thể hơn như <b><a href=\"/vung-trong/cau-dat\">Cầu Đất</a></b>, Trạm Hành, Xuân Trường, và lân cận là <a href=\"/vung-trong/lac-duong\">Lạc Dương</a>/Lang Biang. Một gói ghi ‘Đà Lạt’ thường là blend hoặc lô gom từ các tiểu vùng này.</p>",
      "<p>Chất vị chung là <b>cân bằng, sạch, ngọt hậu, độ chua vừa</b> — an toàn và dễ uống. Nếu muốn một hương vị đặc trưng thật rõ (chẳng hạn chua sáng cam chanh của vùng cao), hãy tìm nhãn ghi thẳng tiểu vùng thay vì chỉ ghi ‘Đà Lạt’.</p>"
    ]
  }
];

/* ---- Nhà rang — hồ sơ 6 nhà. Kiến trúc: Vùng → Nhà rang → Sản phẩm → Review.
   `sanPham` liệt kê id sản phẩm của nhà trên Gu (để nối review + tính điểm TB).
   `vungSlug` trỏ vùng nguyên liệu chính. gioiThieu/lichSu (chữ) để soạn thêm sau. ---- */
const ROASTER = [
  {
    slug: "bui-coffee-supply", ten: "Bui Coffee Supply",
    vungChinh: "Nam Ban", vungSlug: "nam-ban", web: "https://buicoffeesupply.com",
    gioiThieu: "Nhà rang chuyên nghiệp và có thành tích quốc tế cao nhất trong nhóm chúng tôi theo dõi ở Lâm Đồng. Muốn thử một hạt Fine Robusta được thế giới công nhận thì đây là nơi bắt đầu.",
    lichSu: "<p>Bui Coffee Supply ra đời năm 2021 với phương châm <b>“Work for better coffee”</b>, đặt nông trại Bui Origin tại Mê Linh, Lâm Hà. Cột mốc lớn nhất: dòng <b>Fine Robusta Nam Ban</b> đạt <b>Top 14 Thế giới năm 2024</b> theo cuộc thi của CQI, cùng nhiều giải Vietnam Amazing Cup 2024–2026.</p><p>Về năng lực, xưởng rang công suất hơn <b>5 tấn mỗi ngày</b>, đạt các chứng nhận FDA, HACCP, ISO 22000 và xuất khẩu tới hơn 12 quốc gia. Điểm khác biệt của Bùi nằm ở mảng sơ chế sáng tạo — lên men muối, decaf, yếm khí kéo dài — cho ra những hạt có hương vị rất riêng. Chúng tôi xếp Bùi vào nhóm cà phê đặc sản đấu giải, không phải cà phê phổ thông.</p>",
    sanPham: ["nb-bui"], diemTB: null, chungNhan: "Top 14 Thế giới · CQI 2024",
    theManh: "Fine Robusta đạt giải", hopAi: "Muốn trải nghiệm đỉnh cao", doiTuong: "Fine Robusta",
    nhuCau: "Thử Fine Robusta đạt giải thế giới",
    motCau: "Bui Coffee Supply là nhà rang Fine Robusta nổi bật nhất trong nhóm Gu theo dõi tại Lâm Đồng, phù hợp cho người muốn trải nghiệm dòng Robusta chất lượng cao.",
    verdict: "Nếu chỉ muốn thử một Fine Robusta Việt Nam có thành tích quốc tế, Bui là nơi chúng tôi gợi ý bắt đầu.",
    hopNhat: ["Fine Robusta chất lượng cao", "Pha phin & espresso", "Thích body dày, vị chocolate"],
    khongHop: ["Thích Arabica chua sáng, hương hoa", "Người mới có thể thấy dòng lên men hơi lạ"],
    diemManh: ["Fine Robusta đạt Top 14 Thế giới (CQI 2024)", "Thành tích quốc tế kiểm chứng được", "Minh bạch vùng nguyên liệu Nam Ban", "Mạnh sơ chế sáng tạo (lên men muối, yếm khí)"],
    diemCanBiet: ["Không phải lựa chọn đầu nếu bạn thích Arabica hương hoa", "Một số dòng lên men đặc biệt, người mới có thể thấy lạ"],
    faq: [
      { q: "Bui Coffee Supply có tốt không?", a: "Có. Đây là nhà rang có thành tích quốc tế cao nhất nhóm Gu theo dõi — Fine Robusta Nam Ban đạt Top 14 Thế giới (CQI 2024), xưởng đạt FDA/HACCP/ISO 22000. Chúng tôi đã mua và uống thật, thấy ngon; điểm chấm mù sẽ cập nhật sau." },
      { q: "Bui mạnh nhất về gì?", a: "Fine Robusta — dòng Robusta chất lượng cao, sơ chế kỹ (lên men muối, yếm khí). Đây là thế mạnh khác biệt của Bui so với các nhà Arabica trong nhóm." },
      { q: "Bui có hợp người mới không?", a: "Hợp nếu bạn thích vị đậm, body dày, chocolate và pha phin/espresso. Nếu quen gu chua sáng nhẹ nhàng thì nên bắt đầu từ một nhà Arabica." },
      { q: "Fine Robusta của Bui có đáng tiền không?", a: "Với người muốn trải nghiệm Robusta đỉnh cao và đã quen vị đậm, đáng thử. Chúng tôi tính giá/100g ở trang sản phẩm để bạn so sòng phẳng." }
    ]
  },
  {
    slug: "dehavi", ten: "Dehavi (Hân Vinh)",
    vungChinh: "Nam Ban", vungSlug: "nam-ban", web: "https://dehavi.com",
    gioiThieu: "Nhà rang gốc Nam Ban, mạnh dòng Arabica rang mộc dễ uống. Dòng chủ lực Yellow Bourbon Cầu Đất hợp người mới bước vào cà phê đặc sản.",
    lichSu: "<p>Dehavi là thương hiệu rang xay của <b>Công ty TNHH Cà Phê Hân Vinh</b>, đặt tại thôn Đông Anh, xã Nam Ban, Lâm Hà — hơn <b>20 năm</b> làm nguyên liệu cà phê, đóng vai cầu nối giữa nông hộ với doanh nghiệp trong và ngoài nước.</p><p>Dehavi đạt chứng nhận <b>OCOP 4 sao</b>, ISO 22000, FDA, có nhà máy rang xay công suất lớn và vùng nguyên liệu trải nhiều tỉnh. Dòng đặc sản rang mộc nguyên chất của họ có giá tốt, hợp người uống phổ thông muốn thử hàng đặc sản mà không phải trả nhiều. Định vị của Dehavi là cà phê sạch, giá phải chăng, dễ tiếp cận.</p>",
    sanPham: ["nb-dehavi", "dh-arabica", "dh-blend"], diemTB: null, chungNhan: "OCOP 4 sao · ISO 22000",
    theManh: "Yellow Bourbon dễ uống", hopAi: "Người mới specialty", doiTuong: "Người mới",
    nhuCau: "Mới uống specialty, Arabica dễ uống",
    motCau: "Dehavi là nhà rang giá mềm, dễ tiếp cận nhất trong nhóm Gu theo dõi, phù hợp người mới bắt đầu uống cà phê đặc sản.",
    verdict: "Nếu bạn mới chuyển sang specialty và muốn một Arabica ngọt, dễ uống, Dehavi Yellow Bourbon là điểm vào dễ chịu.",
    hopNhat: ["Người mới specialty", "Ngân sách dưới 200.000₫", "Pha phin, uống hằng ngày"],
    khongHop: ["Muốn trải nghiệm micro-lot, lô hiếm", "Muốn hương vị thật phức tạp"],
    diemManh: ["Dòng chủ lực Yellow Bourbon Cầu Đất — ngọt, dễ uống", "Chứng nhận OCOP 4 sao, ISO 22000, FDA", "Hơn 20 năm làm nguyên liệu, nguồn ổn định", "Nhiều mức giá, có cả dòng 130k dễ tiếp cận"],
    diemCanBiet: ["Không nhắm phân khúc lô hiếm / đấu giá", "Hương vị an toàn, ít 'gây bất ngờ'"],
    faq: [
      { q: "Dehavi có đáng mua không?", a: "Đáng, nếu bạn muốn một Arabica ngọt, sạch, dễ uống. Dòng chủ lực Yellow Bourbon Cầu Đất (175k) rang mộc, hợp người mới; Dehavi cũng có dòng 130k dễ tiếp cận hơn. Gu đã mua và uống thật." },
      { q: "Dehavi có hợp người mới không?", a: "Rất hợp. Định vị cà phê sạch, dễ uống, nhiều mức giá dễ tiếp cận — điểm vào lý tưởng cho người mới specialty." },
      { q: "Dehavi mạnh nhất về gì?", a: "Arabica giá tốt và độ phủ ổn định. Dehavi hơn 20 năm làm nguyên liệu, đạt OCOP 4 sao và ISO 22000." },
      { q: "Cà phê Dehavi có phải đặc sản không?", a: "Dòng rang mộc nguyên chất của họ hướng tới đặc sản phổ thông — minh bạch, có chứng nhận, nhưng không phải lô đấu giá." }
    ]
  },
  {
    slug: "tam-trinh", ten: "Tám Trình Coffee",
    vungChinh: "Nam Ban", vungSlug: "nam-ban", web: "https://tamtrinhcoffee.com",
    gioiThieu: "Thương hiệu lâu đời nhất trong nhóm, mạnh về sản xuất, xuất khẩu và du lịch trải nghiệm cà phê. Hợp người mở quán, mua sỉ hoặc muốn tham quan tour cà phê.",
    lichSu: "<p>Tám Trình là công ty cà phê <b>30 năm tuổi</b> đặt tại Gia Lâm, Lâm Hà — trên cung đường du lịch ngoại thành nổi tiếng của Đà Lạt, gần Thác Voi. Họ có nhà máy xuất khẩu riêng, khu du lịch trải nghiệm với các tour cà phê nhiều độ dài, phục vụ cả tiếng Việt, tiếng Anh và tiếng Hàn.</p><p>Trên kệ bán lẻ, thế mạnh của Tám Trình là mảng <b>nhân xanh</b> và cà phê sỉ với nhiều loại Robusta chế biến kỹ. Vì là nhà sản xuất lâu năm quy mô lớn, họ hợp với người cần nguồn ổn định để mở quán. Với người mua lẻ về pha, chúng tôi ưu tiên các gói Arabica của họ hơn là dòng blend thương mại.</p>",
    sanPham: ["tt-sanhdieu"], diemTB: null, chungNhan: "30 năm · nhà máy xuất khẩu",
    theManh: "Quy mô · nhân xanh & sỉ", hopAi: "Mở quán, mua sỉ", doiTuong: "Quán / sỉ",
    nhuCau: "Mở quán hoặc mua sỉ",
    motCau: "Tám Trình là nhà cà phê lâu đời quy mô lớn, mạnh về sản xuất, nhân xanh và bán sỉ, phù hợp người mở quán hoặc mua số lượng.",
    verdict: "Nếu bạn cần nguồn ổn định để mở quán hoặc mua sỉ, Tám Trình là lựa chọn hợp lý nhất trong nhóm.",
    hopNhat: ["Mở quán, mua sỉ", "Cần nguồn cung ổn định", "Quan tâm nhân xanh"],
    khongHop: ["Người mua lẻ tìm lô specialty tinh", "Ưu tiên micro-lot hiếm"],
    diemManh: ["30 năm kinh nghiệm, nhà máy xuất khẩu riêng", "Mạnh nhân xanh và bán sỉ", "Khu du lịch trải nghiệm cà phê", "Nguồn cung ổn định, quy mô lớn"],
    diemCanBiet: ["Dòng blend thương mại không phải thế mạnh vị", "Mua lẻ về pha nên ưu tiên các gói Arabica"],
    faq: [
      { q: "Tám Trình bán gì mạnh?", a: "Mạnh nhất là nhân xanh và cà phê sỉ, cùng du lịch trải nghiệm. Là nhà sản xuất 30 năm quy mô lớn, họ hợp người cần nguồn ổn định để mở quán." },
      { q: "Tám Trình có hợp mua lẻ không?", a: "Có, nhưng với mua lẻ về pha chúng tôi ưu tiên các gói Arabica của họ hơn dòng blend thương mại." },
      { q: "Tám Trình hợp mở quán không?", a: "Rất hợp. Nhà máy xuất khẩu riêng, mạnh nhân xanh và sỉ, nguồn cung ổn định — đúng nhu cầu của quán." }
    ]
  },
  {
    slug: "son-pacamara", ten: "Sơn Pacamara",
    vungChinh: "Lạc Dương", vungSlug: "lac-duong", web: "",
    gioiThieu: "Farm kiêm roastery nhỏ của ông Sơn tại Đà Lạt, làm Arabica vùng cao theo kiểu thủ công, minh bạch. Đây là nhà làm ra gói cà phê chúng tôi chấm cao nhất tới giờ.",
    lichSu: "<p>Sơn Pacamara là câu chuyện của <b>ông Sơn</b> — người mua đất ở Đà Lạt hơn hai mươi năm trước để trồng rau và hoa, tình cờ có sẵn vài cây Catimor trên đất, rồi bén duyên với cà phê đặc sản. Phương châm của ông ghi thẳng trên bao bì: <b>“No secrets, just passion”</b> (không giấu nghề, chỉ có đam mê).</p><p>Farm và roastery nằm ngay tại Đà Lạt, dưới chân vùng Lang Biang, chuyên các dòng Arabica như <b>Lang Biang</b> và <b>Heirloom</b>. Ông Sơn còn rang thuê cho các nông hộ khác, mỗi gói cà phê gửi kèm ghi chú về người trồng và cách pha. Sơn Pacamara mở cửa farm cho bất kỳ ai muốn tìm hiểu — đúng tinh thần cởi mở mà chúng tôi đánh giá cao.</p>",
    sanPham: ["lb1", "sp-pacamara", "sp-heirloom", "sp-fruitmood"], diemTB: "9.3/10 · 1 gói đã nếm mù", chungNhan: "Farm minh bạch · Lạc Dương",
    theManh: "Farm Arabica vùng cao", hopAi: "Thích pour over, farm minh bạch", doiTuong: "Pour over",
    chuoi: ["Trồng", "Rang", "Pha"], chuoiNote: "Farm kiêm roastery — tự trồng và rang",
    nhuCau: "Thích Arabica vùng cao, pour over",
    motCau: "Sơn Pacamara là farm kiêm roastery nhỏ làm Arabica vùng cao thủ công, minh bạch — nơi làm ra gói cà phê Gu chấm cao nhất tới nay.",
    verdict: "Nếu bạn thích Arabica vùng cao, pha pour over và trân trọng sự minh bạch, đây là nhà chúng tôi gợi ý trước tiên.",
    hopNhat: ["Thích Arabica vùng cao, chua sáng", "Pha V60 / pour over", "Trân trọng farm minh bạch"],
    khongHop: ["Chủ yếu uống phin sữa, gu đậm", "Không thích vị chua sáng"],
    viSaoDiem: ["Hương hoa rõ, sạch", "Chua sáng kiểu cam chanh, cân bằng", "Thân vừa, mượt", "Hậu vị ngọt kéo dài"],
    diemManh: ["Gói Gu chấm cao nhất tới nay: 9.3/10", "Farm & roastery minh bạch — 'No secrets, just passion'", "Arabica vùng cao Lang Biang", "Mỗi gói kèm ghi chú người trồng & cách pha"],
    diemCanBiet: ["Quy mô nhỏ, dòng hàng có thể giới hạn", "Không nhắm tới gu Robusta đậm"],
    faq: [
      { q: "Sơn Pacamara có tốt không?", a: "Rất tốt theo trải nghiệm của Gu — gói Lang Biang của họ là gói chúng tôi chấm mù cao nhất tới nay (9.3/10). Farm minh bạch, làm Arabica vùng cao thủ công." },
      { q: "Sơn Pacamara hợp pha gì?", a: "Hợp V60 / pour over để tôn độ chua sáng và hương hoa của Arabica vùng cao Lang Biang." },
      { q: "Sơn Pacamara khác Bui thế nào?", a: "Sơn mạnh Arabica vùng cao, chua sáng, hợp pour over. Bui mạnh Fine Robusta, body dày, hợp phin/espresso — hai gu gần như đối lập." }
    ]
  },
  {
    slug: "the-married-beans", ten: "The Married Beans",
    vungChinh: "Cầu Đất", vungSlug: "cau-dat", web: "https://www.themarriedbeans.com",
    gioiThieu: "Nhà làm cà phê đặc sản nghiêm túc bậc nhất ở Cầu Đất, ghi rõ độ cao, giống, sơ chế và hương vị cho từng lô. Chúng tôi đã uống và thấy ngon — điểm chấm mù sẽ cập nhật sau.",
    lichSu: "<p>The Married Beans thành lập năm 2015 tại Đà Lạt (số ĐKKD do Sở KHĐT Lâm Đồng cấp 08/07/2015), cửa hàng ở 06 Nguyễn Văn Trỗi. Họ đồng hành với bà con nông dân các vùng <b>Cầu Đất, Đạ Sar, Lang Biang</b>, hiện liên kết hơn <b>60 nông hộ</b> canh tác khoảng <b>120 hecta</b> cà phê đặc sản.</p><p>Điểm khiến chúng tôi chú ý: mỗi lô cà phê của họ đều ghi minh bạch giống, độ cao, phương pháp sơ chế và tasting note — đúng kiểu dữ liệu mà Gu Cà Phê trân trọng. Họ đạt chứng nhận quốc tế <b>SGS</b> và có mảng xuất khẩu nhân xanh. Lưu ý: phần lớn hàng bán trên web của họ là nhân xanh (cà phê sống, cần rang trước khi pha), không phải hạt rang uống ngay.</p>",
    sanPham: ["mb-redbourbon"], diemTB: null, chungNhan: "Chứng nhận SGS · Cầu Đất",
    theManh: "Micro-lot, truy xuất kỹ", hopAi: "Dân specialty thích micro-lot", doiTuong: "Specialty",
    nhuCau: "Thích micro-lot, truy xuất rõ",
    motCau: "The Married Beans là nhà làm cà phê đặc sản nghiêm túc ở Cầu Đất, ghi rõ giống, độ cao và sơ chế cho từng lô — mạnh về truy xuất và micro-lot.",
    verdict: "Nếu bạn là dân specialty thích dữ liệu minh bạch từng lô, đây là nhà đáng theo dõi nhất ở Cầu Đất.",
    hopNhat: ["Dân specialty thích micro-lot", "Muốn truy xuất giống / độ cao / sơ chế", "Sẵn sàng tự rang nhân xanh"],
    khongHop: ["Muốn mua hạt rang uống ngay", "Người mới chưa có máy rang"],
    diemManh: ["Ghi minh bạch giống, độ cao, sơ chế, tasting note từng lô", "Liên kết 60+ nông hộ, ~120 ha Cầu Đất", "Chứng nhận quốc tế SGS", "Đúng kiểu dữ liệu Gu trân trọng"],
    diemCanBiet: ["Phần lớn hàng trên web là nhân xanh — cần tự rang trước khi pha", "Không hợp người muốn mua hạt rang sẵn tiện lợi"],
    faq: [
      { q: "The Married Beans có tốt không?", a: "Tốt cho dân specialty — họ ghi minh bạch giống, độ cao, sơ chế và tasting note từng lô, đạt chứng nhận SGS. Gu đã uống và thấy ngon; điểm chấm mù sẽ cập nhật sau." },
      { q: "The Married Beans bán hạt rang hay nhân xanh?", a: "Phần lớn hàng trên web của họ là nhân xanh (cà phê sống, cần tự rang trước khi pha), không phải hạt rang uống ngay. Hãy đọc kỹ nhãn." },
      { q: "The Married Beans khác Là Việt ở điểm nào?", a: "Married Beans mạnh về truy xuất và micro-lot Cầu Đất, thiên nhân xanh. Là Việt là roastery kiêm quán specialty ở Đà Lạt, bán hạt rang sẵn, mạnh về trải nghiệm." }
    ]
  },
  {
    slug: "la-viet", ten: "Là Việt Coffee",
    vungChinh: "Đà Lạt", vungSlug: "da-lat", web: "https://laviet.coffee",
    gioiThieu: "Roastery kiêm quán specialty biểu tượng của thành phố Đà Lạt, tự trồng, sơ chế, rang và pha. Chúng tôi đã uống và thấy ngon — điểm chấm mù sẽ cập nhật sau.",
    lichSu: "<p>Là Việt thành lập năm 2015 bởi Trần Nhật Quang, theo triết lý <b>“plant, process, roast and brew”</b> (trồng, sơ chế, rang và pha) — làm chủ toàn bộ chuỗi từ hạt tới ly. Không gian rang mở ngay trong quán để khách nhìn thấy cả quy trình.</p><p>Đây là một trong những cái tên specialty được biết đến nhiều nhất Đà Lạt, từng lọt danh sách <b>Asia’s Top 80</b> quán cà phê, cộng đồng theo dõi lớn trên mạng xã hội. Họ tập trung vào Arabica Đà Lạt vùng cao, có dòng hạt rang bán lẻ theo ba mức rang, đóng túi có van và ghi ngày rang — thuận tiện để mua về pha tại nhà. Nếu Sơn Pacamara đại diện cho farm thủ công thì Là Việt đại diện cho văn hóa và trải nghiệm cà phê đô thị.</p>",
    sanPham: ["lv-rich"], diemTB: null, chungNhan: "Asia Top 80 · Đà Lạt",
    theManh: "Specialty & trải nghiệm Đà Lạt", hopAi: "Yêu văn hoá cà phê Đà Lạt", doiTuong: "Home brewer",
    chuoi: ["Trồng", "Sơ chế", "Rang", "Pha"], chuoiNote: "Làm chủ toàn bộ chuỗi — từ hạt tới ly",
    nhuCau: "Trải nghiệm cà phê Đà Lạt",
    motCau: "Là Việt là roastery kiêm quán specialty biểu tượng của Đà Lạt, làm chủ chuỗi từ trồng đến pha, mạnh về Arabica Đà Lạt và trải nghiệm cà phê.",
    verdict: "Nếu bạn yêu văn hoá cà phê Đà Lạt và muốn hạt rang sẵn tiện pha tại nhà, Là Việt là lựa chọn dễ chịu.",
    hopNhat: ["Yêu văn hoá cà phê Đà Lạt", "Muốn hạt rang sẵn, tiện pha", "Thích Arabica cân bằng, dễ uống"],
    khongHop: ["Người săn lô hiếm, đấu giá", "Muốn giá rẻ nhất nhóm"],
    diemManh: ["Làm chủ chuỗi: trồng, sơ chế, rang, pha", "Từng lọt Asia's Top 80 quán cà phê", "Hạt rang đóng túi có van, ghi ngày rang", "Ba mức rang, tiện mua về pha tại nhà"],
    diemCanBiet: ["Định vị thiên trải nghiệm & thương hiệu hơn lô hiếm", "Giá không phải rẻ nhất nhóm"],
    faq: [
      { q: "Là Việt có tốt không?", a: "Là một trong những cái tên specialty được biết đến nhiều nhất Đà Lạt, làm chủ chuỗi từ trồng đến pha, từng lọt Asia's Top 80. Gu đã uống và thấy ngon; điểm chấm mù sẽ cập nhật sau." },
      { q: "Là Việt hợp ai?", a: "Người yêu văn hoá cà phê Đà Lạt, muốn hạt rang sẵn tiện pha tại nhà, thích Arabica cân bằng dễ uống." },
      { q: "Cà phê Là Việt pha tại nhà được không?", a: "Được và tiện. Họ đóng túi có van, ghi ngày rang, có ba mức rang để chọn theo cách pha." }
    ]
  }
];

/* ---- Gợi ý theo nhu cầu — "Mua cho ai". Mỗi nhóm khách trỏ tới 1 gói (spId).
   Dùng ở hub /ca-phe để khách quyết định nhanh rồi bấm mua. ---- */
const NHUCAU = [
  { label: "Mới uống specialty", vi: "Arabica Yellow Bourbon ngọt, dễ uống cho người nhập môn.", spId: "nb-dehavi" },
  { label: "Đạt giải quốc tế", vi: "Fine Robusta Nam Ban — Top 14 Thế giới 2024.", spId: "nb-bui" },
  { label: "Chua sáng · pha V60", vi: "Arabica vùng cao, gói điểm nếm mù cao nhất.", spId: "lb1" },
  { label: "Phin Việt hằng ngày", vi: "Golden Birds Sành Điệu — blend rang mộc, dễ uống, giá mềm.", spId: "tt-sanhdieu" },
  { label: "Uống hằng ngày", vi: "Là Việt RICH — đậm, chocolate, giá mềm, pha ngay.", spId: "lv-rich" },
  { label: "Cold brew · pour over", vi: "Red Bourbon rang sáng — cam chanh, caramel, hợp pour over & cold brew.", spId: "mb-redbourbon" }
];
