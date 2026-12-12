import type { SituationId } from '../types/domain';

export interface GuideArticle {
  id: string;
  slug: string;
  situation: SituationId;
  situationLabel: string;
  title: string;
  readTime: string;
  summary: string;
  keyTakeaways: string[];
  checklistItems: string[];
}

export const GUIDES: GuideArticle[] = [
  {
    id: 'guide-checklist-mo-shop',
    slug: 'checklist-mo-shop-lan-dau-tu-a-den-z',
    situation: 'mo-lan-dau',
    situationLabel: 'Mở lần đầu',
    title: 'Checklist 15 điểm kiểm tra mặt bằng & dự toán trước khi mở shop đầu tiên',
    readTime: '6 phút đọc',
    summary:
      'Tổng hợp các khoản dễ bị bỏ sót khi mới mở cửa hàng: tiền cọc, thời gian miễn phí fit-out, công suất điện, thoát nước và thứ tự phân bổ vốn.',
    keyTakeaways: [
      'Thương lượng ít nhất 15–20 ngày miễn phí tiền thuê (fit-out) trước khi ký hợp đồng thuê nhà.',
      'Kiểm tra đồng hồ điện (1 pha hay 3 pha) và hệ thống thoát nước sàn trước khi chọn ngành F&B hay làm đẹp.',
      'Dành tối đa 35–45% vốn khởi đầu cho xây sửa – nội thất, phần còn lại giữ cho hàng hóa và vốn lưu động 3 tháng đầu.',
    ],
    checklistItems: [
      'Đo kích thước mặt tiền, chiều cao thông thủy trần và vị trí cột giữa nhà.',
      'Kiểm tra tường có dấu hiệu thấm nước, mốc chân tường hay nứt kết cấu không.',
      'Chụp ảnh toàn bộ hiện trạng để làm căn cứ hoàn trả mặt bằng sau này.',
      'Chốt danh sách thiết bị tiêu thụ điện lớn (máy pha, tủ mát, điều hòa, bình nóng lạnh).',
      'Xác nhận giờ được phép chở vật tư và thi công gây tiếng ồn tại khu vực.',
    ],
  },
  {
    id: 'guide-du-toan-vat-lieu',
    slug: 'lua-chon-vat-lieu-dep-ben-vua-tui-tien',
    situation: 'cai-tao',
    situationLabel: 'Cải tạo',
    title: 'Chọn vật liệu & ánh sáng cải tạo shop: Nên đầu tư chỗ nào, tiết kiệm chỗ nào?',
    readTime: '5 phút đọc',
    summary:
      'So sánh chi phí thực tế giữa các vật liệu phổ biến (MDF lõi xanh, Plywood, gạch giả bê tông, sơn hiệu ứng, đèn rọi CRI 90) để không tốn tiền oan.',
    keyTakeaways: [
      'Đừng tiết kiệm tiền đèn: đèn rọi ray CRI > 90 đắt hơn đèn thường vài trăm nghìn nhưng giúp sản phẩm bán chạy hơn rõ rệt.',
      'Không cần làm trần thạch cao giật cấp nếu trần bê tông cũ phẳng, chỉ cần sơn đồng màu với hệ ống đi gọn.',
      'Khu vực tiếp xúc nước (bồn rửa, quầy pha chế) bắt buộc dùng khung inox/nhựa PVC hoặc đá nhân tạo, tránh gỗ ép thường.',
    ],
    checklistItems: [
      'Kiểm tra khung quầy kệ cũ còn chắc chắn để chỉ bọc mặt ngoài hoặc sơn lại.',
      'Chọn nhiệt độ màu 4000K cho shop bán lẻ/thời trang và 3000K–3500K cho cafe/spa.',
      'Ưu tiên gạch lát nền hoặc sàn nhựa hèm khóa SPC dễ lau chùi thay vì gỗ tự nhiên đắt tiền.',
      'Dán chỉ cạnh PVC dày cho toàn bộ kệ hay chạm tay để tránh bong tróc sau 6 tháng.',
    ],
  },
  {
    id: 'guide-chuyen-mat-bang',
    slug: 'checklist-chuyen-mat-bang-tai-su-dung-noi-that',
    situation: 'chuyen-mat-bang',
    situationLabel: 'Chuyển mặt bằng',
    title: 'Kế hoạch chuyển mặt bằng 14 ngày: Cách giữ lại 50% nội thất cũ không bị chắp vá',
    readTime: '5 phút đọc',
    summary:
      'Hướng dẫn kiểm kê, đo đạc cắt ghép module cũ sang mặt bằng mới và phối hợp lịch trả nhà cũ để không mất tiền cọc.',
    keyTakeaways: [
      'Luôn vẽ mặt bằng 2D của điểm mới trước khi thuê xe chuyển bất kỳ món đồ nào.',
      'Các kệ sắt sơn tĩnh điện, bàn ghế rời và tủ gỗ cam chốt có tỷ lệ tái sử dụng cao nhất (80–95%).',
      'Hoàn thiện xong sơn tường và điện nước ở địa điểm mới rồi mới tháo đồ tại địa điểm cũ.',
    ],
    checklistItems: [
      'Đánh số thứ tự từng kệ, tủ và đo chính xác chiều dài × sâu × cao.',
      'Kiểm tra cửa ra vào hoặc cầu thang tại điểm mới có vừa kích thước quầy thu ngân nguyên khối không.',
      'Giữ lại mẫu màu sơn/gỗ cũ để đặt đóng bổ sung phần thiếu không bị lệch tông.',
      'Lên lịch gỡ biển hiệu cũ và lắp biển hiệu mới ngay trong ngày khai trương lại.',
    ],
  },
  {
    id: 'guide-nhan-rong-chi-nhanh',
    slug: 'chuan-hoa-layout-vat-lieu-khi-mo-chi-nhanh-2',
    situation: 'mo-them-diem-ban',
    situationLabel: 'Mở thêm điểm bán',
    title: 'Đóng gói tiêu chuẩn thiết kế từ điểm bán đầu tiên để mở chi nhánh 2 nhanh và rẻ hơn',
    readTime: '4 phút đọc',
    summary:
      'Cách tạo bộ quy chuẩn layout, mã vật liệu và kích thước module kệ giúp giảm 10–15% chi phí thi công khi nhân rộng chi nhánh.',
    keyTakeaways: [
      'Ghi lại chính xác mã ván gỗ, mã màu sơn, công suất và góc chiếu đèn từ cửa hàng đầu tiên.',
      'Thiết kế kệ theo bước module chuẩn (ví dụ rộng 80cm hoặc 100cm) để ghép vừa mọi mặt bằng 25–60m².',
      'Loại bỏ các chi tiết uốn lượn khó thi công ở điểm đầu trước khi nhân bản sang điểm thứ 2.',
    ],
    checklistItems: [
      'Tổng hợp các điểm nhân viên phàn nàn bất tiện ở chi nhánh 1 để sửa ngay trong bản mẫu chi nhánh 2.',
      'Lưu bộ bản vẽ kỹ thuật Revit/CAD làm tài sản chuẩn của thương hiệu.',
      'Đặt dự phòng vật tư đèn và phụ kiện cùng lô cho cả hệ thống.',
    ],
  },
];
