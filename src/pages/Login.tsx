import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login: React.FC = () => {
  const [nickname, setNickname] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch("https://insure-pocket-back-1.onrender.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nickname, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.detail || "로그인 실패");
        return;
      }

      // ✅ 로그인 성공 시
      alert(`${data.nickname}님 환영합니다!`);
      localStorage.setItem("user_id", data.id);
      localStorage.setItem("user", JSON.stringify(data)); // 로그인 정보 저장
      navigate(`/${data.id}`); // 예: 홈 페이지로 이동 (user_id 포함)
    } catch (error) {
      alert("서버와 연결에 실패했습니다.");
      console.error(error);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        gap: "12px",
      }}
    >
      <h2>로그인</h2>
      <input
        type="text"
        placeholder="닉네임"
        value={nickname}
        onChange={(e) => setNickname(e.target.value)}
      />
      <input
        type="password"
        placeholder="비밀번호"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>로그인</button>
    </div>
  );
};

export default Login;
