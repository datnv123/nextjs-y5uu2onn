'use client';
import { useState } from 'react';
import questions from '../data/questions.json';

export default function Home() {
  const [keyword, setKeyword] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    const res = await fetch(`/api/search?keyword=${keyword}`);
    const data = await res.json();
    setResults(data);
  };

  const displayList = keyword.trim() ? results : questions;

  return (
    <div style={{ maxWidth: '760px', margin: '40px auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>
        Tìm kiếm câu hỏi
      </h1>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Nhập từ khoá..."
          style={{
            flex: 1,
            padding: '16px 20px',
            fontSize: '18px',
            borderRadius: '10px',
            border: '1px solid #ccc',
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            padding: '16px 24px',
            fontSize: '18px',
            borderRadius: '10px',
            background: '#0070f3',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Tìm
        </button>
      </div>

      <div>
        {displayList.length === 0 ? (
          <p>Không có dữ liệu.</p>
        ) : (
          displayList.map((q, i) => (
            <div
              key={i}
              style={{
                padding: '18px 20px',
                border: '1px solid #eee',
                marginBottom: '14px',
                borderRadius: '10px',
                background: 'white',
                boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
              }}
            >
              <div
                style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  marginBottom: '12px',
                }}
              >
                {i + 1}. {q.question}
              </div>

              {/* HIỂN THỊ CÁC OPTION */}
              <ul style={{ listStyle: 'none', paddingLeft: '0' }}>
                {Object.entries(q.options).map(([key, value]) => (
                  <li
                    key={key}
                    style={{
                      padding: '8px 0',
                      fontSize: '16px',
                      display: 'flex',
                      gap: '8px',
                    }}
                  >
                    <b>{key}.</b> {value}
                  </li>
                ))}
              </ul>

              {/* HIỂN THỊ ĐÁP ÁN */}
              <div
                style={{
                  marginTop: '10px',
                  fontSize: '16px',
                  color: '#0070f3',
                  fontWeight: '600',
                }}
              >
                👉 Đáp án đúng: {q.answer}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
