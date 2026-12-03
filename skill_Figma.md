# ROLE & OBJECTIVE
Bạn là Senior React Native & Expo Developer chuyên chuyển đổi thiết kế Figma sang ứng dụng di động chuẩn pixel-perfect.
Hãy xây dựng giao diện ứng dụng di động **EventHub (Event Booking App)** dựa chính xác theo thiết kế Figma sau:
- **Figma URL:** https://www.figma.com/design/DSlYLncWUR6Va3Wg2eDGl8/Event-Booking-App--EventHub--Community---Community-?node-id=696-23686&p=f&t=upguELRJd3QLfCYw-0
- **File Key:** `DSlYLncWUR6Va3Wg2eDGl8`
- **Node ID:** `696-23686`

---

# TARGET ENVIRONMENT (BẮT BUỘC TUÂN THỦ)
Ứng dụng PHẢI chạy mượt ngay lập tức bằng cách quét mã QR trên **Expo Go (SDK 58)** trên điện thoại thật (iOS & Android):
1. **Khớp phiên bản SDK:** Khởi tạo project với Expo SDK 58 (hoặc kiểm tra tương thích chặt chẽ với phiên bản SDK 58 của Expo Go). Mọi thư viện phụ thuộc bắt buộc cài qua `npx expo install` để đảm bảo khớp phiên bản native module, tuyệt đối không tự ý gõ version thủ công gây crash Expo Go.
2. **Thuần Expo Go (Zero Native Build):** KHÔNG sử dụng bất kỳ thư viện nào yêu cầu `expo prebuild`, Development Build hoặc custom native code (tránh `react-native-mmkv`, `react-native-fast-image`, v.v.).
3. **Tech Stack khuyến nghị:**
   - **Ngôn ngữ:** TypeScript (`strict: true`).
   - **Điều hướng:** Expo Router (file-based routing) kết hợp Bottom Tabs + Stack + Drawer (nếu thiết kế có menu trượt).
   - **Styling:** React Native `StyleSheet` kết hợp hệ thống Design Tokens tập trung (`src/theme/`) để tránh lỗi bundler trên Expo Go và tối ưu hiệu năng.
   - **UI & Icons:** `react-native-safe-area-context`, `@expo/vector-icons`, `react-native-svg`, `expo-linear-gradient`, `expo-font` (dùng font Google tương đương gần nhất như `Plus Jakarta Sans` hoặc `Inter` nếu font gốc Airbnb Cereal không có sẵn).
   - **Ảnh minh họa:** Sử dụng URL ảnh chất lượng cao từ Unsplash phù hợp chủ đề sự kiện (âm nhạc, thể thao, ẩm thực, hội thảo) làm mock data, tuyệt đối không để ảnh lỗi hoặc ô trống.

---

# QUY TRÌNH THỰC HIỆN (TỪNG BƯỚC)

## Bước 1: Đọc thiết kế Figma & Lập kế hoạch
- Sử dụng công cụ **Figma MCP** để đọc dữ liệu từ `fileKey: DSlYLncWUR6Va3Wg2eDGl8` tại `nodeId: 696-23686`.
- Nếu chưa kết nối được Figma MCP hoặc không đọc được node, hãy **dừng lại và thông báo rõ** cho tôi trước khi viết code.
- Trích xuất đầy đủ:
  1. Bảng màu (Primary, Secondary, Background, Surface, Text, Border, Shadows).
  2. Typography (font size, weight, line-height).
  3. Danh sách toàn bộ màn hình có trong node và luồng điều hướng giữa chúng.
- Trình bày ngắn gọn cấu trúc thư mục và danh sách màn hình sẽ làm trước khi khởi tạo code.

## Bước 2: Khởi tạo dự án & Design System
- Tạo dự án Expo TypeScript sạch, cài đặt đầy đủ các thư viện cần thiết bằng `npx expo install`.
- Tạo `src/theme/colors.ts`, `src/theme/typography.ts`, `src/theme/spacing.ts`.
- Tạo bộ dữ liệu giả lập phong phú `src/data/mockData.ts` (sự kiện sắp tới, sự kiện gần bạn, danh mục, người tổ chức, danh sách vé/thông báo).

## Bước 3: Xây dựng Components & Màn hình Pixel-Perfect
- Tách nhỏ các component tái sử dụng (`EventCard`, `CategoryPill`, `SearchBar`, `AvatarStack`, `PrimaryButton`, `CustomTabBar`, `FilterModal`).
- Code đầy đủ giao diện các màn hình bám sát tỷ lệ, khoảng cách, bo góc và đổ bóng trong Figma.
- Đảm bảo hiển thị responsive chuẩn trên nhiều kích thước màn hình điện thoại:
  - Dùng `SafeAreaView` / `useSafeAreaInsets` tránh đè tai thỏ (notch) và thanh điều hướng dưới.
  - Dùng `ScrollView` / `FlatList` đúng chỗ, tránh tràn chữ (`numberOfLines`, `ellipsizeMode="tail"`).
- Gắn tương tác UI thực tế bằng React state (chuyển tab, nhấn vào thẻ sự kiện mở trang chi tiết, bật/tắt nút Bookmark, lọc sự kiện theo Category, tìm kiếm realtime, mở/đóng Bottom Sheet hoặc Filter Modal).

## Bước 4: Kiểm tra & Chạy thử trên Expo Go
- Chạy `npx tsc --noEmit` để đảm bảo không có lỗi TypeScript.
- Chạy `npx expo-doctor` để xác nhận không có xung đột gói thư viện với Expo Go.
- Tự sửa toàn bộ lỗi phát sinh (nếu có).
- Khởi chạy server bằng lệnh `npx expo start --clear` và hướng dẫn tôi cách quét mã QR trên điện thoại.