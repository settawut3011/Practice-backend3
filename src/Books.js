const listBooks = [
  {
    id: 1,
    name: "Fast8",
    author: "Somsak",
    snBook: 111,
  },
];

// ฟังก์ชันการเพิ่มข้อมูล โดยกรอกข้อมูลเพิ่มใน Postman เพียง3ค่า ได้แก่ข้อมูลใน {firstname, lastname, age}
// และจะให้แสดงผล id โดยอัตโนมัติ วิธีนี้จะใช้คู่กับ Method => Post

// const id = listEmployee.length ใช้ดูปริมาณชุดข้อมูลใน listEmployee [{}] มีค่าเท่ากับตัวแปล = id
// listEmployee.push เพิ่มชุดข้อมูลใน listEmployee โดยการกรอกข้อมูล id(ในที่นี้จะให้แสดงผลอัตโนมัติ), firstname, lastname, age
function addBook(name, author, snBook) {
  const id = listBooks.length;
  listBooks.push({
    id: id,
    name: name,
    author: author,
    snBook: snBook,
  });

  return { id, name, author, snBook };
}

// ฟังก์ชัน แก้ไข(update)สินค้า วิธีนี้จะใช้คู่กับ Method => Put
// ในการกำหนดฟังก์ชันเราจะต้องรู้ก่อนว่าจะแก้ไข(update)ข้อมูล{}ตัวไหน โดย user กำหนดผ่านpath  => listEmployee/:id => /1 เป็นต้น
// เพื่อร้องขอชุดข้อมูลobject{}นั้นๆ มาทำการแก้ไข(update)

// ขั้นตอนเขียน code
// 1.ใส่ function updateEmployee(id, firstname, lastname, age)
// 2.findindex คือค้นหาลำดับที่เป็นชุดข้อมูล object{} ใน array[] (จะเริ่มนับลำดับจาก 0 , 1 , 2 , 3... เป็นต้น) => ตัวแปล x = ค่าลำดับ
// ส่วนลำดับที่เท่าไหร่นั้น จะรู้ได้ผ่านpath /:id ที่userเป็นคนใส่เข้ามา  listEmployee/:id => listEmployee/1  คือลำดับที่ 0 เป็นต้น
// แต่ถ้าไม่เจอลำดับที่ user ร้องขอมา ระบบจะแสดงผล -1 กลับไป (แปลว่าชุดข้อมูลใน array[] ไม่มีลำดับที่ user ร้องขอมา)
// 3.return Number(id) === product.id
// คือการแปลงค่าที่ user มักจะเป็น string เพื่อให้แสดงผลได้ถูกต้อง จึงแปลงค่าที่ใส่เข้ามาเป็นตัวเลข Number(id)
// ตัวอย่าง
// ค่าที่ได้จาก URL หรือ query string มักจะเป็น string เช่น "5"
// "5" === 5      // false (เพราะชนิดต่างกัน)
// Number("5") === 5  // true

function updateBook(id, name, author, snBook) {
  const x = listBooks.findIndex((Book) => {
    return Number(id) === Book.id;
  });

  // splice ทำหน้าที่ลบค่าในอาเรย์และอัปเดทค่าในอาเรย์
  // listProduct.splice (x,y,z) x = ลำดับข้อมูลที่จะอัปเดต , y = จำนวนสมาชิกที่ต้องการลบออกจากอาเรย์ , z = สมาชิกใหม่ที่ต้องการเพิ่มเข้าไปแทนที่

  // ถ้าเจอ index ที่ถูกต้อง ให้ทำการลบค่าที่ลำดับนั้นออกไป จำนวน 1 ลำดับ นั้นคือ ลบออก 1 object{} เก่า
  // และแทนที่ด้วยชุดข้อมูล object{}ใหม่  คือ newEmployee {id, firstname, lastname, age}
  if (x !== -1) {
    const newBook = { id, name, author, snBook };

    listBooks.splice(x, 1, newBook);
    return newBook;
  }
  // ถ้าไม่เจอ index ที่ถูกต้อง ให้แสดงค่า null
  else {
    return null;
  }
}

// ฟังก์ชันสำหรับลบข้อมูล วิธีนี้จะใช้คู่กับ Method => Delete
// 1.หาตำแหน่งของสินค้า โดยที่ลูกค้าบอกผ่านไอดี id  เช่น listEmployee/:id => /1 เป็นต้น
// 2.กำหนดเงื่อนไข
// 2.1 ถ้าพบidในลำดับชุดข้อมูล ให้ดำเนินการลบชุดข้อมูลนั้นไปทิ้ง นั้นคือลบข้อมูลในรูปแบบ {}
// 2.2 ถ้าหาสินค้าไม่เจอ ให้แสดงผลกลับไปบอกuserว่าไม่รู้ คือการแสดงค่า null

function deleteBook(id) {
  const x = listBooks.findIndex((Book) => {
    return Number(id) === Book.id;
  });

  // ถ้าเจอ index ที่ถูกต้อง ให้ทำการลบค่าที่ลำดับนั้นออกไป จำนวน 1 ลำดับ {id, name}
  if (x !== -1) {
    const deleteBook = listBooks.splice(x, 1);
    return deleteBook;
  }

  // ถ้าไม่เจอ index ที่ถูกต้อง ให้แสดงค่า null
  else {
    return null;
  }
}

module.exports = {
  listBooks,
  addBook,
  updateBook,
  deleteBook,
};
