const express = require("express");
const app = express();
const port = 3000;
const Books = require("./Books.js");
app.use(express.urlencoded());

// ชุดคำสั่ง ลบข้อมูล (delete)
app.delete("/listBooks/:id", (req, res) => {
  const deleteId = req.params.id;
  const deleteBook = Books.deleteBook(deleteId);
  res.send(deleteBook);
});

// ชุดคำสั่ง Update (Put)
app.put("/listBooks/:id", (req, res) => {
  const updateId = req.params.id;
  const updatename = req.body.name;
  const updateauthor = req.body.author;
  const updatesnBook = req.body.snBook;
  const updateBook = Books.updateBook(
    updateId,
    updatename,
    updateauthor,
    updatesnBook
  );
  res.send(updateBook);
});

// ชุดคำสั่ง เพิ่มข้อมูล (Post)
app.post("/listBooks", (req, res) => {
  const newBook = Books.addBook(
    req.body.name,
    req.body.author,
    req.body.snBook
  );

  res.send(newBook);

  console.log(req.body);
});

// ชุดคำสั่ง อ่านข้อมูล (Get)
// แสดงผลข้อมูล "Hello N'Nut" ผ่านหน้าเว็ป
app.get("/", (req, res) => {
  res.send("Hello My Book");
});

// แสดงผลข้อมูลใน listProduct ทั้งหมดผ่านหน้าเว็ปช่องทาง /listProduct
app.get("/listBooks", (req, res) => {
  res.send(Books.listBooks);
});

// ชุดคำสั่ง อ่านข้อมูล (Get) โดยค้นหาค่าเฉพาะ parameter id ที่ user ร้องขอ
app.get("/listBooks/:id", (req, res) => {
  const userReqid = req.params.id;
  console.log(userReqid);
  const x = Books.listBooks.find(({ id }) => {
    return id == userReqid;
  });
  res.send(x);
});

// คำสั่งให้แสดงผลลงบน server ผ่าน port ที่กำหนด
app.listen(port, () => {
  console.log("sever is running on port", port);
});
