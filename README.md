# Việt Dịch Huyền Giải · Cửu Huyền 81 quẻ

[Truy cập bàn quẻ](https://xulytiengviet.github.io/KinhDich/). Chọn một trong 64 quẻ theo thứ tự Văn Vương, gieo sáu hào bằng ba đồng xu, hoặc nhập mã hai ký hiệu để khảo sát các quẻ tương thích. Câu hỏi chiêm nghiệm là lời biên soạn cho trang.

## Quy ước có thể kiểm tra

- Đọc hào từ dưới lên. Ba hào đầu tạo nội quái, ba hào sau tạo ngoại quái. Trong bảng Văn Vương, hàng là ngoại quái, cột là nội quái. Mỗi hào cổ điển nhận −1 (âm) hoặc +1 (dương).
- Mô hình mở rộng thêm 0 cho trạng thái trung gian. Một bộ ba có 27 trạng thái, trong đó 8 trạng thái thuần âm/dương là bát quái. Với k hào trung gian, có đúng 2^k quẻ cổ điển tương thích.
- Với ba trit a,b,c từ dưới lên, chỉ số bằng 9(a+1)+3(b+1)+(c+1). Bảng chữ gồm a…z rồi đến dấu cách (hiện là ␠). Mã hai ký hiệu ghi nội rồi ngoại, gồm 729 khả năng. Số Văn Vương được tra bảng độc lập với chỉ số Base27.
- Ví dụ quẻ Thái (11) có Càn dưới và Khôn trên. Ba hào dương cho chỉ số 26, ba hào âm cho 0, mã ␠a. Đảo hai ký hiệu được a␠, quẻ Bĩ (12).
- Khi gieo, mỗi đồng xu nhận 2 hoặc 3 điểm với xác suất bằng nhau. Tổng 6 là âm động, 7 dương tĩnh, 8 âm tĩnh, 9 dương động. Quẻ biến đảo đúng các hào động. Biến số “động” giữ riêng chiều âm/dương ban đầu. Khi người dùng sửa hào, kết quả gieo cũ được xóa.
- Hà Đồ được trình bày bằng năm cặp lẻ/chẵn. Lạc Thư dùng phương Nam ở trên. Quy ước thực nghiệm riêng của trang đặt trit đầu vào hàng, trit thứ hai vào cột, trit cuối vào tầng (mỗi tọa độ cộng 1 cho chỉ số mảng hoặc cộng 2 để hiển thị tầng 1–3). Thí dụ bộ ba âm, âm, âm ở ô 4 tầng 1. Hà Đồ và Lạc Thư cung cấp hai cách nhìn biểu tượng. Phép gán tọa độ là thiết kế hiện đại của dự án.
- Nhãn CVNSS4.0 là tên quẻ tiếng Việt viết thường đã chuyển mã theo từng tiếng. Trường verified ghi kết quả giải mã ngược và đối chiếu chính tả. Nhãn này độc lập với mã hai ký hiệu biểu diễn sáu hào.

## Chạy và tái tạo

Yêu cầu Node.js 18+ để kiểm thử. Chạy `node test.mjs`. Để mở giao diện, chạy `python -m http.server 8000` từ thư mục kho và vào http://localhost:8000. Trang tĩnh dùng ES modules, không cần cài thư viện.

Tái tạo labels.mjs từ [B27 tại commit f2aa247](https://github.com/xulytiengviet/B27/tree/f2aa2474dfdd962ccc8841c488ec2a643bc20398) bằng `node scripts/labels.cjs ../B27/cvnss.cjs`. Bảng chữ và thứ tự trit theo b27.cjs của commit này. CVNSS4.0 do Trần Tư Bình và Kiều Trường Lâm phát kiến.

## Tài liệu đối chiếu

- [64 quẻ, hào và nội/ngoại quái](https://toea.com/i-ching-hexagrams).
- [S.-C. Chiou và R. Krishnamurti, Unraveling Feng Shui](https://www.andrew.cmu.edu/course/48-747/subFrames/readings/Chiou%26Krishnamurti.UnravelingFengShui.pdf), mục 2.2.1, hình Hà Đồ và Lạc Thư.
- [dendrite, mleku](https://git.nostrdev.com/mleku/dendrite) là đầu mối cho ý tưởng trit trung gian theo mô tả người dùng cung cấp. Máy chủ từ chối truy cập lúc triển khai. Lõi trong kho này được viết độc lập.

## VTTC v0.2 — Lý thuyết Dịch học tam phân Việt

[Phòng thực nghiệm VTTC](https://xulytiengviet.github.io/KinhDich/#vttc) triển khai một mô hình hiện đại lấy cảm hứng Tam Tài và mỹ thuật Đông Sơn, không khẳng định đã phục dựng thuật toán cổ. Giả thuyết người Việt cổ đóng góp vào tiền Dịch cần được đối chứng với văn bản, niên đại và tuyến truyền bá.

- Lõi `vttc.mjs`: T={−1,0,+1}; M(x,y)=(bal(x+y),bal(y−x)); M⁸=I trong F₃². Phép biến đổi mở rộng giữ nguyên trit tầng z. M và M⁻¹ khả nghịch.
- Hàm loShu(x,y)=5+3a+b với (a,b)=M(x,y), x tăng sang phải và y tăng lên trên. Khác với quy ước hàng/cột trực tiếp của bàn quẻ, đây là ánh xạ đại số riêng của VTTC.
- encode/decode tương thích thứ tự chỉ số Base27 hiện có; 27 bộ ba, 729 bộ sáu; 8/64 trạng thái cổ điển. CRT108 bảo toàn cả hai phần dư modulo 4 và 27.
- `node test.mjs` kiểm tra cả mô hình cũ và bảy nhóm kiểm chứng VTTC, bao gồm toàn bộ 729 trạng thái và 108 mã CRT. Không cần thư viện.
- Giao diện: SVG mặt trời 14 tia, chim và vành đồng tâm cách điệu; không phải bản sao trống Ngọc Lũ. Bảng màu đồng cổ/sơn son, lưới thích ứng, điều hướng bàn phím, mục tiêu chạm từ 44px, hỗ trợ giảm chuyển động và in chuyên đề.

Nguồn đối chiếu: [Ng (2003), Dịch học cuối đời Nguyễn](https://research.cuhk.edu.hk/en/publications/yijing-scholarship-in-late-nguyen-vietnam-a-study-of-le-van-ngus--2/); [Bảo tàng Lịch sử Quốc gia, trống Ngọc Lũ](https://vnmh.com.vn/en/Articles/1004/13749/the-ngoc-lu-drum-lsb-5722.html); [Hon, Chinese Philosophy of Change](https://plato.stanford.edu/entries/chinese-change/). Danh mục APA và giới hạn chứng cứ nằm trong chuyên đề.

## Cửu Huyền v1.0 — hệ 81 quẻ

Giao diện chính: [Ma trận Cửu Huyền](https://xulytiengviet.github.io/KinhDich/#cuu-huyen). Kho 64 quẻ sáu hào được giữ trong mục đối chiếu cổ điển.

- T = {−1, 0, +1}; một cung là cặp trit; hai cung là bốn trit. Có 3⁴ = 9² = 81 trạng thái. Đây là mô hình mới, không phải 64 quẻ cộng 17 quẻ hay văn bản cổ được phát hiện.
- H(a,b) = 5+3a+b. Q(o,i) = 9(o−1)+i. Q−41 = 27a+9b+3c+d. Tâm CH-41; đối tâm 82−Q; đổi nội/ngoại hoán vị hai cặp trit.
- Ma phương ghép: A[3r+u][3c+v]=9(L[r][c]−1)+L[u][v]. L=[[4,9,2],[3,5,7],[8,1,6]]. Mọi hàng, cột và hai đường chéo có tổng 369, đối tâm tổng 82. Bố cục thứ tự chỉ là bảng tra, không phải ma phương.
- `cuuhuyen.mjs` chứa bộ mã hóa/giải mã, ma trận, thông tin cung và 7 nhóm kiểm thử; `node test.mjs` chạy đồng thời các kiểm thử cũ và mới.
- Các tên phương/quái mượn phối vị Hậu thiên để đối chiếu. Trung cung bổ sung là quy ước của dự án. Mã CH không phải số quẻ Văn Vương hoặc số thứ tự Thái Huyền kinh.
- Tham khảo: Viên Như (2019, October 28). [Nguồn gốc Dịch học: Trung hay Việt](https://nghiencuulichsu.com/2019/10/28/nguon-goc-dich-hoc-trung-hay-viet/). Nghiên cứu Lịch sử. Đây là giả thuyết diễn giải, không phải bằng chứng độc lập về nguồn gốc. Đối chứng lịch sử: [Yang Xiong, Internet Encyclopedia of Philosophy](https://iep.utm.edu/yangxion/) và Yang (1993), *The Canon of Supreme Mystery* (M. Nylan, Trans.), SUNY Press; Thái Huyền kinh có 81 hình bốn vạch tam phân.

## Kiểu chữ và Unicode

Giao diện sử dụng Google Noto Sans cho nội dung và điều khiển, Noto Serif cho tiêu đề, với font dự phòng hệ thống. HTML UTF-8, lang=vi; nguồn văn bản được chuẩn hóa NFC, không xóa dấu. Mã Base27 vẫn kiểm tra đúng bảng chữ ASCII sau chuẩn hóa. CI kiểm tra NFC và tương đương NFC/NFD cho tiếng Việt. Google Fonts dùng CDN; nếu không có mạng, dùng font hệ thống, do đó hình thức có thể khác. Không dùng giãn chữ âm cho tiêu đề.

## Việt Dịch Huyền Giải — 越易玄解 · Không gian tín ngưỡng cá nhân

Trang chủ có tôn chỉ, huyền sử 12 thiên, huyền kệ, chín tầng tu dưỡng, Tam Sinh mỗi ngày và Cửu Huyền 81 quẻ để chiêm nghiệm. Huyền văn là sáng tác hiện đại, không phải tư liệu cổ, không tự nhận là tôn giáo được công nhận. Việc thực hành tự nguyện; tôn trọng các truyền thống khác; không thu thập dữ liệu tín ngưỡng hoặc dự báo số phận. Lõi đại số VTTC và Cửu Huyền vẫn được bảo toàn, tách biệt với huyền văn. `faith.mjs` chỉ cung cấp điều khiển đọc và câu hỏi tự suy ngẫm tại trình duyệt.

## Mạch Việt — DNA văn hiến

Bản biên tập mới đặt dòng mạch huyền sử, Đông Sơn, Hà Lạc, Tam giáo, Dịch học Việt và đại số tam phân trong một chuyên đề thống nhất. DNA văn hiến là ẩn dụ tiếp nối văn hóa, không phải khẳng định di truyền hay nguồn gốc toán học cổ. Quy ước biên soạn đặt tại #hoc-thuat. Ảnh người dùng cung cấp được tối ưu WebP 320 × 320 làm ảnh mở đầu, biểu tượng Đông Sơn giữ trong chuyên đề Mạch Việt. Các kiểm thử lõi và UTF-8 NFC vẫn được duy trì.
