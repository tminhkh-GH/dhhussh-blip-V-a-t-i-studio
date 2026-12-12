import type { SituationId } from '../types/domain';

export interface SituationContent {
  id: SituationId;
  indexLabel: string;
  path: string;
  shortTitle: string;
  cardSummary: string;
  ruleTag: string;
  ctaLabel: string;
  heroTitle: string;
  heroPromise: string;
  heroSubhead: string;
  painPoints: {
    title: string;
    detail: string;
  }[];
  solutions: {
    title: string;
    deliverable: string;
    impact: string;
  }[];
  budgetOrder: {
    priority: string;
    item: string;
    rationale: string;
    shareHint: string;
  }[];
  referenceCostNote: string;
  antiOverrunRules: string[];
  processResponsibilities: {
    step: string;
    studioDuty: string;
    clientDuty: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const SITUATIONS: SituationContent[] = [
  {
    id: 'mo-lan-dau',
    indexLabel: '01',
    path: '/mo-cua-hang-dau-tien',
    shortTitle: 'Mở cửa hàng đầu tiên',
    cardSummary: 'Chủ shop mới khởi nghiệp hoặc bán online mở điểm vật lý đầu tiên cần lộ trình từ ý tưởng đến khai trương.',
    ruleTag: 'Người bán online mở điểm bán vật lý đầu tiên',
    ctaLabel: 'Tư vấn mở shop từ A–Z',
    heroTitle: 'Mở cửa hàng đầu tiên không mơ hồ ngân sách',
    heroPromise: 'Có người đồng hành từ ý tưởng, phân bổ vốn đến ngày khai trương.',
    heroSubhead:
      'Chúng tôi giúp bạn hình dung rõ từng khoản chi trước khi đặt cọc mặt bằng, bố trí công năng bán hàng hợp lý và thi công gọn gàng đúng vốn dự kiến.',
    painPoints: [
      {
        title: 'Chưa biết bắt đầu từ đâu sau khi thuê mặt bằng',
        detail: 'Thuê được nhà rồi mới phát hiện trần thấp, điện yếu hoặc khu vực thử đồ/pha chế chật chội, sửa đi sửa lại tốn thêm tiền.',
      },
      {
        title: 'Khó ước lượng tổng vốn thiết kế – thi công – nội thất',
        detail: 'Báo giá mỗi nơi một kiểu, dễ dồn quá nhiều tiền vào trang trí mặt tiền mà thiếu hụt ngân sách quầy kệ và hàng hóa.',
      },
      {
        title: 'Lo ngại chi phí phát sinh vượt quá khả năng tài chính',
        detail: 'Thiếu bản vẽ bóc tách khối lượng rõ ràng dẫn đến phát sinh 20–35% trong lúc thợ đang làm.',
      },
      {
        title: 'Sợ làm xong nhìn đẹp nhưng bất tiện khi bán hàng thật',
        detail: 'Thiếu kho chứa hàng gọn, lối đi hẹp hoặc quầy thu ngân đặt sai vị trí quan sát.',
      },
    ],
    solutions: [
      {
        title: 'Khảo sát & phân bổ ngân sách theo mục tiêu doanh thu',
        deliverable: 'Bảng phân bổ vốn theo 5 nhóm hạng mục + đánh giá hiện trạng mặt bằng trước khi ký hoặc trước khi đập phá.',
        impact: 'Giúp bạn biết chính xác khoản nào nên đầu tư mạnh, khoản nào có thể tinh giản.',
      },
      {
        title: 'Bố trí mặt bằng công năng 2D & phối cảnh 3D vừa tầm',
        deliverable: 'Layout luồng di chuyển khách – nhân viên, vị trí quầy, kệ, ánh sáng và điểm nhấn thương hiệu.',
        impact: 'Trực quan hóa toàn bộ cửa hàng trước khi sản xuất bất kỳ món đồ nào.',
      },
      {
        title: 'Sản xuất nội thất module & thi công trọn gói minh bạch',
        deliverable: 'Hợp đồng liệt kê rõ vật liệu, kích thước, đơn giá và tiến độ từng ngày đến lúc nhận chìa khóa.',
        impact: 'Đóng mở gọn trong 16–22 ngày, quầy kệ tháo lắp được để bảo toàn tài sản về sau.',
      },
      {
        title: 'Checklist chuẩn bị ngày khai trương',
        deliverable: 'Danh mục kiểm tra điện, nước, wifi, POS, ánh sáng, biển hiệu và nghiệm thu hoàn công.',
        impact: 'Giảm áp lực vận hành tuần đầu tiên cho chủ shop mới.',
      },
    ],
    budgetOrder: [
      {
        priority: 'Ưu tiên 1',
        item: 'Hạ tầng điện, nước, thông gió & mặt bằng công năng',
        rationale: 'Làm đúng ngay từ đầu để tránh đục phá lại sau khi đã đóng đồ gỗ.',
        shareHint: '25–30% vốn',
      },
      {
        priority: 'Ưu tiên 2',
        item: 'Quầy thu ngân, kệ trưng bày chính & khu lưu trữ',
        rationale: 'Trực tiếp chứa hàng hóa, phục vụ thao tác bán hàng và giữ shop luôn gọn.',
        shareHint: '38–42% vốn',
      },
      {
        priority: 'Ưu tiên 3',
        item: 'Ánh sáng bán hàng & biển hiệu mặt tiền',
        rationale: 'Quyết định sức hút từ ngoài đường và độ trung thực màu sắc sản phẩm.',
        shareHint: '15–18% vốn',
      },
      {
        priority: 'Ưu tiên 4',
        item: 'Trang trí bề mặt & dự phòng phát sinh',
        rationale: 'Chỉ dùng sơn hiệu ứng, lam gỗ hay decor khi hạ tầng và kệ chính đã đủ.',
        shareHint: '12–15% vốn',
      },
    ],
    referenceCostNote:
      'Tham khảo thực tế: Shop bán lẻ 25–40m² thường hoàn thiện ở mức 95–155 triệu; quán cafe/trà nhỏ 30–45m² ở mức 130–210 triệu tùy hiện trạng mặt bằng thô hay đã có sẵn nền trần.',
    antiOverrunRules: [
      'Khóa bản vẽ 2D/3D và bảng vật liệu mẫu trước khi báo giá thi công cuối cùng.',
      'Tách riêng danh mục thiết bị chủ shop tự mua (máy POS, máy pha, máy lạnh) để không bị tính phí trung gian.',
      'Giữ sẵn quỹ dự phòng 8% nhưng không gộp vào giá hợp đồng nếu không phát sinh hiện trạng ẩn.',
    ],
    processResponsibilities: [
      {
        step: '01. Tiếp nhận & định khung ngân sách',
        studioDuty: 'Phân tích mô hình bán hàng, diện tích và tư vấn ngưỡng vốn hợp lý.',
        clientDuty: 'Chia sẻ mặt hàng kinh doanh, vốn dự kiến và ảnh/video mặt bằng.',
      },
      {
        step: '02. Khảo sát hiện trạng & tư vấn giữ/bỏ',
        studioDuty: 'Đo đạc laser, kiểm tra điện nước, độ ẩm tường và đề xuất phần tận dụng.',
        clientDuty: 'Cung cấp thông tin chủ nhà cho phép cải tạo và thời gian miễn phí thuê (fit-out).',
      },
      {
        step: '03. Thiết kế 2D công năng & 3D không gian',
        studioDuty: 'Lên 2 phương án mặt bằng tối ưu lối đi, phối cảnh 3D đúng vật liệu thật.',
        clientDuty: 'Phản hồi thói quen bán hàng, số lượng mẫu trưng bày cần chứa.',
      },
      {
        step: '04. Dự toán bóc tách & ký hợp đồng thi công',
        studioDuty: 'Xuất bảng khối lượng chi tiết từng mét vuông, từng mét dài tủ kệ.',
        clientDuty: 'Duyệt vật liệu mẫu thực tế và chốt lịch bàn giao.',
      },
      {
        step: '05. Sản xuất xưởng & lắp đặt tại shop',
        studioDuty: 'Gia công tại xưởng, lắp ráp cuốn chiếu và cập nhật ảnh tiến độ mỗi 2 ngày.',
        clientDuty: 'Nghiệm thu phần thô điện nước trước khi đóng kín trần/vách.',
      },
      {
        step: '06. Bàn giao & bảo hành 12 tháng',
        studioDuty: 'Vệ sinh công nghiệp, hướng dẫn vận hành hệ điện và kích hoạt bảo hành.',
        clientDuty: 'Kiểm tra theo checklist khai trương và nghiệm thu hoàn tất.',
      },
    ],
    faqs: [
      {
        question: 'Ngân sách dưới 100 triệu có mở được cửa hàng chỉn chu không?',
        answer:
          'Có, với diện tích 15–30m² và hiện trạng mặt bằng tương đối sẵn (nền gạch, tường phẳng, có cửa kính). Chúng tôi sẽ tập trung vốn vào sơn sửa sạch sẽ, hệ đèn rọi ray chuẩn màu và quầy kệ module gọn thay vì làm trần cầu kỳ.',
      },
      {
        question: 'Nếu chưa chốt thuê mặt bằng có nên tư vấn trước không?',
        answer:
          'Rất nên. Nhiều chủ shop gửi chúng tôi xem 2–3 mặt bằng dự kiến để đánh giá trước chi phí cải tạo ẩn (điện 3 pha, thoát nước, độ cao trần), tránh thuê nhầm mặt bằng rẻ tiền thuê nhưng tốn tiền sửa.',
      },
      {
        question: 'Thời gian từ lúc khảo sát đến lúc khai trương mất bao lâu?',
        answer:
          'Thông thường thiết kế và bóc tách mất 5–7 ngày, sản xuất và thi công tại công trình mất 12–18 ngày tùy diện tích. Tổng cộng khoảng 3–4 tuần để kịp thời gian miễn phí thuê mặt bằng.',
      },
    ],
  },
  {
    id: 'cai-tao',
    indexLabel: '02',
    path: '/cai-tao-cua-hang',
    shortTitle: 'Cải tạo cửa hàng',
    cardSummary: 'Cửa hàng đang kinh doanh nhưng xuống cấp, bố trí bất tiện hoặc cần làm mới đúng chỗ mà không gián đoạn bán hàng.',
    ruleTag: 'Giữ địa điểm cũ và nâng cấp không gian',
    ctaLabel: 'Tư vấn cải tạo shop',
    heroTitle: 'Cải tạo đúng chỗ, hạn chế tối đa gián đoạn bán hàng',
    heroPromise: 'Làm mới diện mạo và công năng ngay trên mặt bằng hiện hữu, giữ lại mọi hạng mục còn tốt.',
    heroSubhead:
      'Không cần đập đi làm lại toàn bộ. Chúng tôi khảo sát kỹ phần nào giữ được, phần nào cần nâng cấp để tăng trải nghiệm khách và rút ngắn thời gian đóng cửa.',
    painPoints: [
      {
        title: 'Sợ đóng cửa lâu làm mất khách quen và hụt doanh thu tháng',
        detail: 'Mỗi ngày đóng cửa vẫn phải trả tiền thuê nhà và lương nhân viên, nên cần phương án thi công cực gọn.',
      },
      {
        title: 'Không gian cũ bí bách, ánh sáng tối, trưng bày thiếu nổi bật',
        detail: 'Hàng hóa nhiều lên theo thời gian khiến cửa hàng lộn xộn, khách đứng ngoài nhìn vào không thấy điểm nhấn.',
      },
      {
        title: 'Lo tốn tiền thay cả những đồ nội thất hoặc hệ điện vẫn dùng tốt',
        detail: 'Nhiều đơn vị báo giá theo kiểu làm mới 100%, bỏ đi quầy kệ cũ dù khung sườn vẫn chắc chắn.',
      },
    ],
    solutions: [
      {
        title: 'Kiểm định hạng mục giữ lại & tái hoàn thiện (Before / After)',
        deliverable: 'Bảng phân loại rõ: Giữ nguyên – Bọc/sơn lại – Thay mới để tiết kiệm 25–40% chi phí so với làm từ đầu.',
        impact: 'Không lãng phí những phần nền, trần, điều hòa hay khung kệ còn bền.',
      },
      {
        title: 'Phương án thi công cuốn chiếu hoặc làm đêm',
        deliverable: 'Gia công sẵn 85% quầy kệ mới tại xưởng; chỉ đóng shop 3–5 ngày hoặc thi công ngoài giờ mở cửa.',
        impact: 'Giữ nhịp bán hàng và đơn online gần như liên tục.',
      },
      {
        title: 'Nâng cấp ánh sáng, mặt tiền và luồng trưng bày',
        deliverable: 'Thay hệ đèn CRI cao, sắp xếp lại điểm dừng 3 giây từ cửa và xử lý kho chứa gọn sau quầy.',
        impact: 'Cảm nhận không gian khác biệt rõ rệt ngay từ góc nhìn vỉa hè.',
      },
    ],
    budgetOrder: [
      {
        priority: 'Ưu tiên 1',
        item: 'Ánh sáng & mặt tiền nhận diện',
        rationale: 'Tạo thay đổi thị giác lớn nhất với chi phí thấp nhất khi cải tạo shop cũ.',
        shareHint: '22–28% vốn',
      },
      {
        priority: 'Ưu tiên 2',
        item: 'Xử lý điểm nghẽn công năng & bổ sung kệ mới',
        rationale: 'Giải phóng lối đi, tăng sức chứa hàng hoặc tối ưu thao tác pha chế/chăm sóc khách.',
        shareHint: '35–40% vốn',
      },
      {
        priority: 'Ưu tiên 3',
        item: 'Sơn sửa bề mặt, xử lý thấm ố & bọc lại quầy cũ',
        rationale: 'Dùng decal kiến trúc, tấm ốp hoặc sơn phủ thay vì phá bỏ kết cấu.',
        shareHint: '25–30% vốn',
      },
      {
        priority: 'Ưu tiên 4',
        item: 'Dự phòng xử lý hiện trạng cũ ẩn sau tường/trần',
        rationale: 'Kiểm soát rủi ro khi mở lại đường dây điện hoặc ống nước cũ.',
        shareHint: '8% vốn',
      },
    ],
    referenceCostNote:
      'Tham khảo thực tế: Gói cải tạo làm mới diện mạo & công năng cho shop 25–45m² thường dao động 55–115 triệu nhờ tận dụng khung nền và gia công sẵn tại xưởng.',
    antiOverrunRules: [
      'Đo đạc trực tiếp quầy kệ cũ còn giữ lại để đảm bảo khớp màu và khớp kích thước khi ghép đồ mới.',
      'Chốt lịch dọn hàng gọn theo từng khu vực (Zone A trước, Zone B sau) nếu shop vẫn mở bán một phần.',
      'Kiểm tra tải điện hiện hữu trước khi bổ sung thêm đèn rọi hoặc thiết bị công suất lớn.',
    ],
    processResponsibilities: [
      {
        step: '01. Khảo sát & lập bảng giữ/bỏ tại shop',
        studioDuty: 'Đánh giá đồ cũ tận dụng được, đo kích thước chính xác từng góc khuất.',
        clientDuty: 'Chỉ rõ các điểm bất tiện khi bán hàng hằng ngày và khung giờ ít khách.',
      },
      {
        step: '02. Thiết kế Before/After & lịch thi công cuốn chiếu',
        studioDuty: 'Đề xuất phương án cải tạo ít đụng chạm kết cấu nhất và timeline theo từng ngày.',
        clientDuty: 'Chốt ngày đóng cửa ngắn (nếu cần) hoặc giờ làm đêm với ban quản lý/chủ nhà.',
      },
      {
        step: '03. Gia công sẵn tại xưởng',
        studioDuty: 'Sản xuất hoàn thiện toàn bộ kệ, bảng hiệu, vách ốp trước khi mang tới shop.',
        clientDuty: 'Vẫn kinh doanh bình thường trong 7–10 ngày xưởng sản xuất.',
      },
      {
        step: '04. Lắp đặt nhanh & bàn giao lại mặt bằng',
        studioDuty: 'Lắp đặt cuốn chiếu 3–6 ngày, dọn dẹp sạch bụi để shop mở bán ngay.',
        clientDuty: 'Thu gọn hàng hóa vào thùng theo khu vực đã đánh dấu.',
      },
    ],
    faqs: [
      {
        question: 'Cải tạo shop đang bán có cần đóng cửa cả tuần không?',
        answer:
          'Phần lớn các dự án cải tạo dưới 45m² chỉ cần đóng cửa 3–5 ngày hoặc thi công từ 21h đến 6h sáng hôm sau, vì 85% nội thất mới đã được sản xuất hoàn chỉnh ở xưởng.',
      },
      {
        question: 'Quầy thu ngân cũ vẫn chắc nhưng màu không hợp phong cách mới thì sao?',
        answer:
          'Chúng tôi giữ nguyên khung thùng gỗ bên trong nếu chưa ẩm mốc, chỉ thay mặt bàn hoặc ốp lại lam gỗ/Melamine đồng bộ màu mới, tiết kiệm đến 50% so với đóng quầy mới.',
      },
      {
        question: 'Chi phí cải tạo có hay bị phát sinh vì hiện trạng cũ không?',
        answer:
          'Rủi ro lớn nhất ở shop cũ là đường điện và đường nước âm tường. Chúng tôi kiểm tra tải điện và test áp lực nước ngay buổi khảo sát để đưa vào dự toán từ đầu.',
      },
    ],
  },
  {
    id: 'chuyen-mat-bang',
    indexLabel: '03',
    path: '/chuyen-mat-bang',
    shortTitle: 'Chuyển mặt bằng',
    cardSummary: 'Cần ngưng địa điểm cũ để sang mặt bằng mới tối ưu hơn; cần tái sử dụng đồ tốt và lập kế hoạch di dời gọn.',
    ruleTag: 'Thay cửa hàng cũ bằng địa điểm mới',
    ctaLabel: 'Tư vấn setup mặt bằng mới',
    heroTitle: 'Chuyển mặt bằng mới: Tận dụng cái còn tốt, hạn chế đầu tư lại',
    heroPromise: 'Đừng vứt bỏ nội thất cũ còn dùng được. Chúng tôi thiết kế mặt bằng mới xoay quanh tài sản sẵn có của bạn.',
    heroSubhead:
      'Chuyển địa điểm luôn tốn kém tiền cọc và chi phí vận chuyển. Giải pháp của chúng tôi giúp bạn giữ lại tối đa quầy kệ cũ, chỉnh sửa vừa khít mặt bằng mới và di dời đúng lịch trả nhà.',
    painPoints: [
      {
        title: 'Mặt bằng mới khác hoàn toàn kích thước và hình dáng mặt bằng cũ',
        detail: 'Kệ cũ quá dài hoặc quá cao so với mặt bằng mới, dễ rơi vào cảnh bỏ đi hết hoặc kê ghép chắp vá mất thẩm mỹ.',
      },
      {
        title: 'Áp lực kép: Vừa kịp ngày trả nhà cũ, vừa kịp mở bán ở chỗ mới',
        detail: 'Trễ 1 tuần là tốn thêm tiền thuê hai mặt bằng song song và mất khách hàng khu vực.',
      },
      {
        title: 'Ngân sách bị chia đôi giữa tiền cọc nhà mới và chi phí setup',
        detail: 'Cần cắt giảm tối đa việc mua mới những món đồ thực chất vẫn còn dùng tốt.',
      },
    ],
    solutions: [
      {
        title: 'Kiểm kê tài sản cũ song song khảo sát mặt bằng mới',
        deliverable: 'Bản vẽ 2D đánh dấu rõ vị trí đặt từng chiếc kệ, quầy, máy lạnh, đèn cũ tại mặt bằng mới.',
        impact: 'Tái sử dụng trung bình 45–65% giá trị nội thất cũ mà không bị cảm giác chắp vá.',
      },
      {
        title: 'Cắt ghép, cải biến module nội thất & bổ sung phần thiếu',
        deliverable: 'Thợ xưởng tháo dỡ, cắt chỉnh kích thước quầy/kệ cũ cho vừa khít hốc tường mới và đóng thêm phần đồng màu.',
        impact: 'Giảm 30–40% chi phí nội thất so với đóng mới hoàn toàn.',
      },
      {
        title: 'Kế hoạch thi công song song & di dời 48 giờ',
        deliverable: 'Làm xong hạ tầng điện nước, sơn trần ở điểm mới trước, sau đó mới tháo chuyển đồ từ điểm cũ sang lắp đặt.',
        impact: 'Không bị cảnh dỡ nhà cũ xong mà nhà mới chưa có chỗ đặt đồ.',
      },
    ],
    budgetOrder: [
      {
        priority: 'Ưu tiên 1',
        item: 'Hạ tầng mặt bằng mới (điện, nước, sơn sửa nền trần)',
        rationale: 'Phải hoàn thiện xong 100% trước ngày chuyển đồ sang.',
        shareHint: '32–38% vốn',
      },
      {
        priority: 'Ưu tiên 2',
        item: 'Tháo dỡ, vận chuyển, cắt chỉnh đồ cũ & đóng bổ sung',
        rationale: 'Biến đồ cũ thành vừa khít mặt bằng mới, giữ tính đồng bộ.',
        shareHint: '30–35% vốn',
      },
      {
        priority: 'Ưu tiên 3',
        item: 'Biển hiệu mặt tiền mới & chỉnh hướng chiếu sáng',
        rationale: 'Mặt tiền mới cần biển hiệu vừa kích thước mới để khách cũ dễ nhận ra địa chỉ mới.',
        shareHint: '18–22% vốn',
      },
      {
        priority: 'Ưu tiên 4',
        item: 'Dự phòng hoàn trả mặt bằng cũ & phát sinh vận chuyển',
        rationale: 'Tránh bị giữ tiền cọc nhà cũ khi tháo dỡ.',
        shareHint: '8–10% vốn',
      },
    ],
    referenceCostNote:
      'Tham khảo thực tế: Setup lại cửa hàng 30–50m² khi chuyển mặt bằng và tái sử dụng 50% nội thất cũ thường chỉ tốn 65–130 triệu thay vì 180+ triệu làm mới.',
    antiOverrunRules: [
      'Đo kích thước cửa ra vào, cầu thang (nếu có lầu) ở cả hai nơi trước khi tháo quầy lớn.',
      'Chụp ảnh hiện trạng mặt bằng cũ và kiểm tra điều khoản hoàn trả trước khi tháo dỡ.',
      'Chỉ tháo đồ từ chỗ cũ khi điểm mới đã sơn xong và có điện nước hoạt động.',
    ],
    processResponsibilities: [
      {
        step: '01. Khảo sát kép: Mặt bằng mới + Đồ ở mặt bằng cũ',
        studioDuty: 'Đo cả hai nơi trong cùng 1–2 ngày, lập danh mục đồ tái sử dụng được.',
        clientDuty: 'Xác nhận ngày phải bàn giao lại mặt bằng cũ.',
      },
      {
        step: '02. Lên layout tái bố trí & danh mục đóng mới bổ sung',
        studioDuty: 'Vẽ rõ món nào giữ nguyên, món nào cắt sửa, món nào đóng mới.',
        clientDuty: 'Duyệt phương án bố trí và các hạng mục mua thêm.',
      },
      {
        step: '03. Hoàn thiện hạ tầng điểm mới & sản xuất đồ bổ sung',
        studioDuty: 'Thi công điện nước, trần sàn tại điểm mới trong 7–10 ngày đầu.',
        clientDuty: 'Tiếp tục bán thanh lý/xả hàng hoặc giữ khách ở điểm cũ.',
      },
      {
        step: '04. Tháo dỡ – Chuyển sang – Lắp hoàn thiện trong 48–72h',
        studioDuty: 'Điều phối thợ tháo, xe vận chuyển và lắp đặt hoàn chỉnh tại shop mới.',
        clientDuty: 'Kiểm đếm hàng hóa và hoàn tất bàn giao nhà cũ.',
      },
    ],
    faqs: [
      {
        question: 'Đồ gỗ công nghiệp cũ tháo ra chuyển đi có bị hỏng hóc không?',
        answer:
          'Nếu tủ kệ đóng bằng MDF lõi xanh/Plywood kết cấu cam chốt tốt, tỷ lệ giữ nguyên cấu trúc khi tháo lắp đạt 80–90%. Những phần dán keo cố định sẽ được đội kỹ thuật khảo sát trước để báo rõ có nên chuyển hay bỏ.',
      },
      {
        question: 'Biển hiệu cũ có mang sang mặt bằng mới được không?',
        answer:
          'Bộ chữ nổi Mica/Inox và khung đèn thường tái sử dụng tốt nếu kích thước mặt tiền mới tương đương hoặc nhỏ hơn một chút; chỉ cần thay mới phần nền tấm Alu hoặc khung sắt mặt tiền.',
      },
      {
        question: 'Có hỗ trợ hoàn trả mặt bằng cũ luôn không?',
        answer:
          'Có. Chúng tôi có hạng mục tháo dỡ, trám vá sơn trắng cơ bản để bạn dễ dàng nghiệm thu lấy lại tiền cọc từ chủ nhà cũ.',
      },
    ],
  },
  {
    id: 'mo-them-diem-ban',
    indexLabel: '04',
    path: '/mo-them-diem-ban',
    shortTitle: 'Mở thêm điểm bán',
    cardSummary: 'Chủ shop đã vận hành ổn định, muốn nhân rộng thêm chi nhánh hoặc kiosk chuẩn nhận diện và kiểm soát chi phí.',
    ruleTag: 'Giữ điểm bán cũ, bổ sung chi nhánh/kiosk mới',
    ctaLabel: 'Tư vấn mở thêm chi nhánh',
    heroTitle: 'Mở thêm điểm bán: Chuẩn nhận diện, kiểm soát vốn nhân rộng',
    heroPromise: 'Đóng gói tiêu chuẩn layout và vật liệu từ cửa hàng đầu tiên để mở điểm thứ 2, thứ 3 nhanh và rẻ hơn.',
    heroSubhead:
      'Khi mở chi nhánh mới, điều quan trọng không phải là sáng tạo lại từ đầu mà là chuẩn hóa bộ quy chuẩn thiết kế – thi công để giữ đúng chất thương hiệu, giảm giá thành sản xuất và rút ngắn thời gian hoàn vốn.',
    painPoints: [
      {
        title: 'Mỗi chi nhánh thuê một đội khác nhau dẫn đến lệch màu, lệch chất lượng',
        detail: 'Khách hàng bước vào chi nhánh 2 không nhận ra cùng một hệ thống với chi nhánh 1.',
      },
      {
        title: 'Chi phí mở điểm thứ 2 không giảm được so với điểm đầu tiên',
        detail: 'Vẫn phải trả tiền thiết kế ý tưởng lại từ đầu và đóng đồ lẻ tẻ giá cao.',
      },
      {
        title: 'Mặt bằng chi nhánh mới có diện tích/hình dáng khác điểm đầu',
        detail: 'Cần người biết điều chỉnh module tiêu chuẩn vào mặt bằng hẹp hơn hoặc góc ngã tư một cách linh hoạt.',
      },
    ],
    solutions: [
      {
        title: 'Chuẩn hóa Bộ quy chuẩn thiết kế & vật liệu chuỗi nhỏ',
        deliverable: 'Bảng mã vật liệu chuẩn (gỗ, sơn, màu ánh sáng, font biển hiệu) và bộ module quầy kệ cố định kích thước.',
        impact: 'Tiết kiệm 50% thời gian thiết kế và giảm 10–15% giá gia công xưởng nhờ chuẩn hóa phôi vật liệu.',
      },
      {
        title: 'Tùy biến layout nhanh theo mặt bằng mới',
        deliverable: 'Áp bộ module chuẩn vào mặt bằng chi nhánh 2/3 trong 3–4 ngày làm việc.',
        impact: 'Giữ nguyên hiệu suất bán hàng và thói quen thao tác của nhân viên giữa các chi nhánh.',
      },
      {
        title: 'Kiểm soát tiến độ & chi phí đồng nhất giữa các điểm',
        deliverable: 'Dự toán chuẩn theo m² và quy trình giám sát nghiệm thu đồng bộ.',
        impact: 'Chủ shop không phải tự đi canh thợ khi đang bận quản lý cửa hàng cũ.',
      },
    ],
    budgetOrder: [
      {
        priority: 'Ưu tiên 1',
        item: 'Module quầy kệ & nhận diện thương hiệu cốt lõi',
        rationale: 'Phải giữ đúng tỷ lệ, màu sắc và mã vật liệu như điểm đầu tiên.',
        shareHint: '40–45% vốn',
      },
      {
        priority: 'Ưu tiên 2',
        item: 'Cải tạo mặt bằng theo điều kiện thuê thực tế',
        rationale: 'Xử lý trần, sàn, điện lạnh theo đúng tiêu chuẩn vận hành của chuỗi.',
        shareHint: '26–30% vốn',
      },
      {
        priority: 'Ưu tiên 3',
        item: 'Ánh sáng đồng bộ nhiệt độ màu & mặt tiền chi nhánh',
        rationale: 'Nhìn từ xa vẫn nhận ra ngay hệ thống cửa hàng.',
        shareHint: '16–18% vốn',
      },
      {
        priority: 'Ưu tiên 4',
        item: 'Chi phí chuẩn hóa bản vẽ dùng chung cho các điểm sau',
        rationale: 'Đầu tư 1 lần bộ thư viện BIM/Revit chuẩn để áp dụng cho điểm 3, điểm 4 gần như 0đ phí concept.',
        shareHint: '5–8% vốn',
      },
    ],
    referenceCostNote:
      'Tham khảo thực tế: Khi đã chuẩn hóa module từ điểm 1, chi nhánh 2–3 (30–50m²) hoặc kiosk trung tâm thương mại giảm được 15–22% tổng thời gian và 10–14% chi phí sản xuất.',
    antiOverrunRules: [
      'Lưu trữ hồ sơ mã vật liệu và bản vẽ chi tiết trên Revit/BIM để bất kỳ lúc nào mở thêm chi nhánh đều xuất khối lượng chính xác ngay.',
      'Đặt dự phòng phôi vật liệu (gạch, tấm ốp, đèn rọi cùng lô) để bảo trì đồng bộ cả hệ thống.',
      'Tách rõ chi phí thiết kế chuẩn hóa 1 lần và chi phí áp dụng cho từng điểm bán.',
    ],
    processResponsibilities: [
      {
        step: '01. Kiểm toán điểm bán hiện hữu',
        studioDuty: 'Khảo sát cửa hàng đang chạy tốt nhất để trích xuất kích thước kệ, ánh sáng và điểm cần cải thiện.',
        clientDuty: 'Chia sẻ phản hồi vận hành từ nhân viên ở cửa hàng đầu tiên.',
      },
      {
        step: '02. Đóng gói bộ quy chuẩn & áp vào mặt bằng mới',
        studioDuty: 'Lập bộ tiêu chuẩn vật liệu + layout 2D/3D cho chi nhánh mới.',
        clientDuty: 'Duyệt chỉnh sửa những điểm đặc thù của khu vực khách hàng mới.',
      },
      {
        step: '03. Sản xuất hàng loạt tại xưởng & thi công gọn',
        studioDuty: 'Chế tạo theo khuôn chuẩn, thi công bàn giao trong 14–16 ngày.',
        clientDuty: 'Tuyển dụng và đào tạo nhân sự song song thời gian thi công.',
      },
      {
        step: '04. Bàn giao đồng bộ & lưu hồ sơ nhân rộng',
        studioDuty: 'Cập nhật hồ sơ hoàn công để làm mẫu chuẩn cho điểm bán tiếp theo.',
        clientDuty: 'Nghiệm thu theo bảng tiêu chuẩn chuỗi.',
      },
    ],
    faqs: [
      {
        question: 'Nếu chi nhánh 2 diện tích nhỏ hơn hoặc kiểu kiosk thì có giữ được nhận diện không?',
        answer:
          'Được. Chúng tôi giữ 3 yếu tố nhận diện không đổi (bảng màu, nhiệt độ ánh sáng và chi tiết quầy thu ngân), chỉ thu gọn số lượng module kệ trưng bày cho vừa vặn lối đi.',
      },
      {
        question: 'Mở chi nhánh thứ 2 trở đi phí thiết kế tính thế nào?',
        answer:
          'Từ điểm bán thứ 2 áp dụng bộ quy chuẩn đã dựng, phí thiết kế giảm 35–50% so với thiết kế mới vì chỉ cần chỉnh layout mặt bằng và xuất lại hồ sơ kỹ thuật.',
      },
      {
        question: 'Có thi công ở các tỉnh lân cận TP.HCM và Hà Nội không?',
        answer:
          'Chúng tôi trực tiếp thiết kế và sản xuất nội thất tại xưởng, đội lắp đặt cơ động thi công tại TP.HCM, Hà Nội, Đà Nẵng và các tỉnh bán kính 150km.',
      },
    ],
  },
];

export function getSituationById(id: SituationId): SituationContent {
  return SITUATIONS.find((s) => s.id === id) ?? SITUATIONS[0];
}

export function getSituationByPath(path: string): SituationContent | undefined {
  return SITUATIONS.find((s) => s.path === path);
}
