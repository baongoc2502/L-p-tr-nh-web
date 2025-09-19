import React, { useState, useEffect } from "react";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hh = String(time.getHours()).padStart(2, '0');
  const mm = String(time.getMinutes()).padStart(2, '0');
  const ss = String(time.getSeconds()).padStart(2, '0');

  return <div className="clock">{hh}:{mm}:{ss}</div>;
}

export default function App() {
  return (
    <div style={{ padding: 24, fontFamily: 'Arial, sans-serif' }}>
      <h2>Bài 5: Đồng hồ</h2>
      <p>Tạo thành phần hiển thị hiện tại. Cập nhật mỗi giây (sử dụng setInterval). Tách phần hiển thị con thành thành phần thời gian.</p>
      <Clock />
    </div>
  );
}
