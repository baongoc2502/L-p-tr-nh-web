import React, { useState } from "react";

function StudentCard({ student }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="student-card">
      <h3>{student.name}</h3>
      <button onClick={() => setOpen(o => !o)}>{open ? 'Ẩn chi tiết' : 'Xem chi tiết'}</button>
      {open && (
        <div className="details">
          <p>Tuổi: {student.age}</p>
          <p>Lớp: {student.class}</p>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const students = [
    { name: 'Nguyễn Văn A', age: 20, class: 'D24C' },
    { name: 'Trần Thị B', age: 21, class: 'D24C' },
    { name: 'Lê Văn C', age: 19, class: 'D24C' }
  ];

  return (
    <div style={{ padding: 24, fontFamily: 'Arial, sans-serif' }}>
      <h2>Bài 4: Thẻ thông tin sinh viên</h2>
      <p>Có thành phần Thẻ sinh viên nhận dữ liệu qua props: tên, tuổi, lớp. Hiển thị nhiều thẻ sinh viên từ một mảng dữ liệu. Có thể ẩn/hiện chi tiết của sinh viên khi nhấn nút.</p>

      {students.map((s, i) => (
        <StudentCard key={i} student={s} />
      ))}
    </div>
  );
}
