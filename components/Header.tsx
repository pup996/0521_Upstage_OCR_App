import React from "react";

const Header: React.FC = () => {
  return (
    <header
      style={{
        backgroundColor: "#F8FAFC",   // 밝은 슬레이트 화이트
        borderBottom: "1px solid #E2E8F0",
        padding: "16px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{ fontSize: "24px" }}>🧾</span>
        <h1
          style={{
            margin: 0,
            fontSize: "20px",
            fontWeight: 700,
            color: "#1E293B",   // 진한 슬레이트 - 가독성 우수
            letterSpacing: "-0.3px",
          }}
        >
          영수증 지출 관리
        </h1>
      </div>

      <nav style={{ display: "flex", gap: "20px" }}>
        {["업로드", "내역", "대시보드"].map((label) => (
          <a
            key={label}
            href="#"
            style={{
              color: "#475569",       // 미디엄 슬레이트 - 눈에 잘 띔
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 500,
            }}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
};

export default Header;
