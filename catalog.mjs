// Nội và ngoại quái dùng cùng thứ tự bit: hào dưới cùng có trọng số 1.
export const trigrams = ['Khôn','Chấn','Khảm','Đoài','Cấn','Ly','Tốn','Càn']
export const wen = [
  [2,24,7,19,15,36,46,11],
  [16,51,40,54,62,55,32,34],
  [8,3,29,60,39,63,48,5],
  [45,17,47,58,31,49,28,43],
  [23,27,4,41,52,22,18,26],
  [35,21,64,38,56,30,50,14],
  [20,42,59,61,53,37,57,9],
  [12,25,6,10,33,13,44,1]
] // hàng = ngoại quái, cột = nội quái
export const entries = `Càn|Khởi xướng việc gì, và sức mình có đủ để theo đến cùng?
Khôn|Điều kiện nào giúp một ý tưởng bén rễ?
Truân|Trong buổi đầu khó khăn, việc nhỏ nào cần làm trước?
Mông|Câu hỏi nào nên đặt ra trước khi tìm người chỉ dẫn?
Nhu|Trong thời gian chờ đợi, ta có thể chuẩn bị gì?
Tụng|Hai bên đang bất đồng về sự việc hay cách hiểu?
Sư|Một tập thể cần kỷ luật và trách nhiệm nào?
Tỷ|Ta muốn kết giao dựa trên điều gì?
Tiểu Súc|Một khoản tích lũy nhỏ có thể giúp ích ở đâu?
Lý|Bước đi nào đòi hỏi cân nhắc cách ứng xử?
Thái|Khi các bên thông hiểu nhau, điều gì đáng vun bồi?
Bĩ|Kênh trao đổi nào đang bị bế tắc?
Đồng Nhân|Mục đích nào đủ chung để mọi người cộng tác?
Đại Hữu|Có nhiều nguồn lực rồi, ta sẽ phân bổ thế nào?
Khiêm|Ta có thể lắng nghe ai đang ít được lên tiếng?
Dự|Sự hào hứng cần đi cùng chuẩn bị gì?
Tùy|Khi thuận theo hoàn cảnh, nguyên tắc nào cần giữ?
Cổ|Việc tồn đọng nào cần sửa từ gốc?
Lâm|Khi đến gần để dẫn dắt, ta hiểu nhu cầu của ai?
Quán|Đổi điểm nhìn sẽ giúp thấy thêm điều gì?
Phệ Hạp|Trở ngại cụ thể nào cần tháo gỡ?
Bí|Hình thức có làm sáng tỏ nội dung?
Bác|Phần nền tảng nào cần giữ khi sự việc suy giảm?
Phục|Dấu hiệu nhỏ nào cho thấy có thể bắt đầu lại?
Vô Vọng|Điều gì xuất phát từ sự thành thật?
Đại Súc|Năng lực tích lũy cần được dùng vào lúc nào?
Di|Ta đang nuôi dưỡng thân tâm bằng điều gì?
Đại Quá|Gánh nặng nào đã vượt sức chịu đựng?
Khảm|Khi khó khăn lặp lại, ta học được quy luật nào?
Ly|Ta cần bám vào điều gì để nhìn sáng hơn?
Hàm|Ảnh hưởng giữa hai phía có tương hỗ?
Hằng|Thói quen nào đáng duy trì lâu dài?
Độn|Lùi một bước sẽ bảo toàn điều gì?
Đại Tráng|Khi có sức mạnh, giới hạn nào cần giữ?
Tấn|Bước tiến nào đã có điều kiện chín muồi?
Minh Di|Giữa nghịch cảnh, ta gìn giữ sự sáng suốt ra sao?
Gia Nhân|Trong gia đình, trách nhiệm nào cần thống nhất?
Khuê|Dù khác biệt, đôi bên vẫn cùng làm được gì?
Kiển|Trước chướng ngại, ai có thể giúp ta đổi hướng?
Giải|Nút thắt nào đã đến lúc tháo bỏ?
Tổn|Bớt điều gì để giữ điều quan trọng?
Ích|Phần dư có thể giúp ai phát triển?
Quải|Quyết định nào cần được nói rõ?
Cấu|Cuộc gặp bất ngờ đem đến ảnh hưởng gì?
Tụy|Điều gì khiến một nhóm thực sự gắn kết?
Thăng|Bước nhỏ kế tiếp trên đường đi lên là gì?
Khốn|Khi nguồn lực cạn, ta còn giữ được điều gì?
Tỉnh|Nguồn lực chung nào cần được chăm sóc?
Cách|Điều kiện nào khiến thay đổi trở nên cần thiết?
Đỉnh|Làm sao biến nguyên liệu sẵn có thành giá trị chung?
Chấn|Sau một biến động, điều gì cần ổn định trước?
Cấn|Đâu là lúc dừng lại đúng chỗ?
Tiệm|Việc gì cần tiến từng bước theo thứ tự?
Quy Muội|Quan hệ mới đặt ra kỳ vọng và ràng buộc nào?
Phong|Ở lúc thịnh vượng, ta cần lưu tâm điều gì?
Lữ|Khi ở nơi lạ, điều gì giúp ta thích nghi?
Tốn|Một tác động nhẹ nhưng đều có thể thay đổi gì?
Đoài|Niềm vui nào giúp đôi bên trao đổi chân thành?
Hoán|Điều gì có thể giải tỏa sự chia cách?
Tiết|Giới hạn nào vừa sức và có thể duy trì?
Trung Phu|Lời nói và việc làm có nhất quán?
Tiểu Quá|Chi tiết nhỏ nào cần được chú ý thêm?
Ký Tế|Khi việc đã xong, khâu nào cần tiếp tục chăm nom?
Vị Tế|Trước khi hoàn tất, điều kiện nào còn thiếu?`.split('\n').map(row => row.split('|'))
