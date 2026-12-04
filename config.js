// =============================================================================
// TỆP CẤU HÌNH CỬA HÀNG - TA-CAD tool
// Hướng dẫn: Bạn có thể mở file này bằng Notepad để sửa thông tin của mình.
// Lưu ý giữ nguyên dấu ngoặc kép "..." và dấu phẩy , ở cuối mỗi dòng!
// =============================================================================

window.SHOP_CONFIG = {SUPABASE_URL: "https://cwoyinyzhaepijjqctzk.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_u4VX6ZYniStpKGSk08RM9w_g5JdqZBI",
  // 1. THÔNG TIN THƯƠNG HIỆU WEBSITE
  // Tên cửa hàng hiển thị trên Logo, tiêu đề tab trình duyệt và chân trang
  TEN_WEB: "TA-CAD tool",

  // Dòng mô tả ngắn hiển thị ngay dưới Logo
  SLOGAN: "Công cụ AutoCAD chuẩn kỹ thuật cho sinh viên Kiến trúc Xây dựng",

  // 2. THÔNG TIN NGÂN HÀNG NHẬN THANH TOÁN (TẠO MÃ VIETQR TỰ ĐỘNG)
  // Mã ngân hàng viết tắt chuẩn VietQR:
  // VD: "MB" (MBBank), "VCB" (Vietcombank), "TCB" (Techcombank),
  //     "ACB", "BIDV", "ICB" (VietinBank), "TPB" (TPBank), "VPB" (VPBank)
  BANK_ID: "MB",

  // Số tài khoản ngân hàng của bạn
  ACCOUNT_NO: "0359018597",

  // Tên chủ tài khoản (nên viết HOA, KHÔNG DẤU đúng như trên thẻ/app ngân hàng)
  ACCOUNT_NAME: "NGUYEN HUY TUAN ANH",

  // 3. THÔNG TIN LIÊN HỆ & HỖ TRỢ KHÁCH HÀNG
  // Số điện thoại Zalo của bạn (dùng cho nút Zalo nổi góc dưới phải và footer)
  ZALO_PHONE: "0359018597",

  // Đường dẫn tới trang Facebook / Fanpage / Trang cá nhân của bạn
  FACEBOOK_URL: "https://www.facebook.com/tuananh.nguuenhuy",

  // Email hỗ trợ khách hàng
  EMAIL_HO_TRO: "nguyenhuytuananh9@gmail.com",

  // 4. LINK TẢI BỘ CÀI MIỄN PHÍ (TẶNG 1 LƯỢT DÙNG THỬ)
  // Thay link placeholder bên dưới bằng link GitHub Releases thật của file FixFontVN_v1.0.zip
  // (Dùng chung cho nút Tải bộ cài ở đầu trang, cạnh ô nhập Mã máy trong form mua hàng và Kho Key)
  DOWNLOAD_URL: "https://github.com/nguyenhuytuananh9-prog/ta-cad-tool/releases/download/v1.0/FixFontVN_v1.0.zip.zip",

  // 4B. VIDEO INTRO ĐẦU TRANG (HERO SECTION)
  // Hỗ trợ link YouTube (youtube.com/watch?v=..., youtu.be/..., youtube.com/embed/...)
  // HOẶC đường dẫn file .mp4/.webm nội bộ (VD: "./videos/intro.mp4").
  // Để trống "" để hiển thị khung chờ (placeholder) đẹp mắt.
  HERO_VIDEO_URL: "",

  // Ảnh bìa (poster) hiển thị trước khi bấm Play (để trống "" để dùng ảnh bìa mặc định / thumbnail YouTube)
  HERO_VIDEO_POSTER: "",

  // Tiêu đề & mô tả ngắn trên khung Video Intro đầu trang
  HERO_VIDEO_TITLE: "Sửa lỗi font AutoCAD: Thủ công mất 30 phút vs. 1 lệnh FFVN",
  HERO_VIDEO_SUBTITLE: "Xem trực quan cách xử lý bản vẽ lỗi font & giữ nguyên 100% nét gốc",

  // 5. DANH SÁCH SẢN PHẨM HIỂN THỊ TRÊN CỬA HÀNG
  // Mỗi sản phẩm nằm trong một cặp ngoặc nhọn { ... } và cách nhau bằng dấu phẩy.
  PRODUCTS: [
    {
      id: "fixfontvn-basic",
      name: "FixFontVN — Gói Cơ Bản (1 Máy)",
      category: "AutoCAD Lisp",
      badge: "Phổ biến",
      price: 200000,                  // Giá bán (VNĐ, viết số liền không dấu chấm)
      originalPrice: 279000,          // Giá gốc gạch ngang (để 0 hoặc xóa nếu không muốn hiện)
      soldCount: 128,                 // Số lượt đã mua khởi tạo (Admin tự chỉnh tại đây; web tự cộng +1 khi có đơn thanh toán thành công)
      keyPrefix: "FFVN",             // Tiền tố Key bản quyền (VD: FFVN-XXXX-XXXX-XXXX)
      shortDesc: "Tự động quét font AutoCAD còn thiếu, giữ nguyên nét và khung tên gốc.",
      features: [
        "Kích hoạt vĩnh viễn cho 1 máy tính",
        "Kèm kho font CAD Việt Nam thông dụng",
        "Hỗ trợ AutoCAD 2015 – 2026",
        "Không cần quyền Admin khi cài đặt"
      ],
      downloadUrl: "",               // Để trống "" sẽ tự lấy DOWNLOAD_URL ở mục 4
      demoVideoUrl: "",              // Link YouTube hoặc file .mp4 demo công dụng sản phẩm (để trống "" nếu đang cập nhật)
      demoPoster: "",                // Ảnh bìa tùy chọn cho video demo sản phẩm (có thể để trống "")
      featured: false                // true = làm nổi bật viền xanh dương
    },
    {
      id: "fixfontvn-pro",
      name: "FixFontVN — Gói Ủng Hộ + Cập Nhật (2 Máy)",
      category: "AutoCAD Lisp",
      badge: "Tiết kiệm nhất",
      price: 379000,
      originalPrice: 599000,
      soldCount: 64,                  // Số lượt đã mua khởi tạo (Admin tự chỉnh; web tự cộng +1 khi thanh toán thành công)
      keyPrefix: "FFVN",
      shortDesc: "Dùng cho tối đa 2 máy tính (PC + Laptop), nhận miễn phí mọi bản cập nhật và font bổ sung theo yêu cầu.",
      features: [
        "Kích hoạt vĩnh viễn cho tối đa 2 máy",
        "Cập nhật miễn phí các bản FixFontVN mới",
        "Ưu tiên tặng bản dùng thử Dim nhanh & Thống kê",
        "Hỗ trợ bổ sung font thiếu riêng theo bản vẽ"
      ],
      downloadUrl: "",
      demoVideoUrl: "",              // Link YouTube hoặc file .mp4 demo công dụng sản phẩm
      demoPoster: "",                // Ảnh bìa tùy chọn cho video demo sản phẩm
      featured: true
    }

    // --- MẪU THÊM SẢN PHẨM MỚI (Bỏ dấu // ở đầu các dòng dưới khi muốn bán thêm tool mới) ---
    // ,{
    //   id: "quickdim-pro",
    //   name: "QuickDimPro — Đo kích thước hàng loạt",
    //   category: "AutoCAD Lisp",
    //   badge: "Mới ra mắt",
    //   price: 79000,
    //   originalPrice: 120000,
    //   soldCount: 25,
    //   keyPrefix: "QDIM",
    //   shortDesc: "Bộ Lisp tự động Dim nhanh mặt bằng, dầm, cột, trục kiến trúc chỉ với 1 lần quét chọn.",
    //   features: [
    //     "Kích hoạt vĩnh viễn cho 1 máy tính",
    //     "Tự căn khoảng cách đường Dim chuẩn TCVN",
    //     "Hỗ trợ AutoCAD 2015 – 2026",
    //     "Hỗ trợ cài đặt & hướng dẫn qua Zalo"
    //   ],
    //   downloadUrl: "https://drive.google.com/link-tai-quickdimpro",
    //   demoVideoUrl: "",
    //   demoPoster: "",
    //   featured: false
    // }
  ]
};
