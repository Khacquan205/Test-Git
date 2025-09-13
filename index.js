// index này sẽ demo tạo sever bằng express js

const express = require("express");
// Dòng này dùng để import thư viện Express vào file. node_module
// express là một framework phát triển dựa trên http module của Node.js, giúp dễ dàng quản lý và xây dựng server.

// Dùng express tạo sever
const app = express();
// express() trả về một object đại diện cho ứng dụng server.
//Object app này được dùng để:
//Định nghĩa các route (GET, POST,...)
//Áp dụng middleware
//Cấu hình server
//Bắt đầu lắng nghe port

//* Định nghĩa Route /user
app.get("/user", (req, res) => {
  //app.get("/user", ...) định nghĩa một route với phương thức GET tại đường dẫn /user.
  res.send("Chỉ có 1 user duy nhất là LeHoDiep");
  // Khi người dùng truy cập vào http://localhost:4000/user, server sẽ trả về câu trả lời "Chỉ có 1 user duy nhất là LeHoDiep".
});

//* Định nghĩa Route gốc /
//Route này phản hồi khi người dùng truy cập vào trang chủ: http://localhost:4000.
//Nó gửi về đoạn text "Ahihi xin chào".
app.get("/", (req, res) => {
  res.send("Ahihi xin chào");
});

// Khai báo PORT
// Cổng (port) là nơi server sẽ lắng nghe và chờ yêu cầu từ client.
const PORT = 4000;

app.listen(PORT, () => {
  console.log("Sever express đc mở ở port" + PORT);
});

//app.listen() giúp khởi động server và bắt đầu lắng nghe yêu cầu từ client tại PORT.
//Callback bên trong chỉ chạy khi server được bật thành công.
//Log ra console để thông báo bạn đã bật server thành côn

//* Express ngon hơn http
