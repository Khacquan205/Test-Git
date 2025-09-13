// File này mình sẽ tạo 1 sever bằng
// Http module
// module này chứa các method cũng như các biến liên quan cho việc tạo sever
// http module là 1 module core

// Liên kết với http
const http = require("http");
// console.log(http); in ra coi thử

// Tạo một cái Port(cổng)
const PORT = 4000;
// PORT là một số nguyên đại diện cho cổng mà server sẽ lắng nghe các yêu cầu.
// Ở đây, cổng được đặt là 4000. Mỗi server cần lắng nghe tại một cổng cụ thể để hoạt động.

// Tạo server với các method trong http module
const server = http.createServer((req, res) => {
  // sever nhận vào một call back nhận vào request và trả ra response
  //req (request) đại diện cho yêu cầu từ client (những thông tin như URL, phương thức GET/POST, header, v.v.)
  //res (response) đại diện cho phản hồi mà server sẽ gửi lại cho client.
  res.setHeader("Content-Type", "application/json"); // Đặt tiêu đề phản hồi với loại nội dung là JSON .
  res.end(`{"message": "ahihi json nè"}`); //Dữ liệu lưu trên sever là object json
  // Ai kết nối vs sever sẽ dc dòng này
});

// Cho sever với cổng
server.listen(PORT, () => {
  // Callback được gọi khi server bắt đầu hoạt động thành công
  // Hàm này bắt đầu cho server lắng nghe tại cổng đã chỉ định (ở đây là 4000) và sau đó in ra
  console.log("Sever đã kết nối thành công ở port " + PORT);
});
