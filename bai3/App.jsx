import React, { useState } from "react";

function Box({ color }) {
  const style = {
    backgroundColor: color,
    width: 220,
    height: 140,
    border: '1px solid #999',
    marginTop: 12
  };
  return <div style={style} />;
}

export default function App() {
  const colors = [
    { name: 'màu đỏ', value: 'red' },
    { name: 'màu xanh lá', value: 'green' },
    { name: 'màu xanh da trời', value: 'skyblue' },
    { name: 'màu vàng', value: 'yellow' }
  ];
  const [color, setColor] = useState('white');

  return (
    <div style={{ padding: 24, fontFamily: 'Arial, sans-serif' }}>
      <h2>Bài 3: Ứng dụng đổi màu nền</h2>
      <p>Có danh sách màu (đỏ, lục, lam, vàng). Khi nhấn nút đổi màu nền của hộp. Box là thành phần con, nhận màu từ props.</p>

      <div>
        {colors.map(c => (
          <button key={c.value} onClick={() => setColor(c.value)} style={{ marginRight: 8 }}>{c.name}</button>
        ))}
      </div>

      <Box color={color} />
    </div>
  );
}
