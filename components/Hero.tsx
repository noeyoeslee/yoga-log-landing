"use client";

import { useState } from "react";
import { event } from "@/lib/gtag";

export default function Hero() {
  const [toast, setToast] = useState(false);
  const [showSurvey, setShowSurvey] = useState(false);

  const handleInterestClick = () => {
    // GA4 이벤트
    event({
      action: "click_interest",
      category: "engagement",
      label: "hero_interest_button",
    });

    setToast(true);
    setShowSurvey(true);

    setTimeout(() => {
      setToast(false);
    }, 2000);
  };

  const handleOptionClick = (option: any) => {
    // GA4 추가 질문 이벤트
    event({
      action: "select_interest_option",
      category: "survey",
      label: option,
    });

    alert(`감사합니다! "${option}" 의견 잘 받았어요 🙏`);
    setShowSurvey(false);
  };

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <span className="badge">요가를 기록하는 가장 쉬운 방법</span>

          <h1>
            내 요가 여정을
            <br />
            기록하고 성장해요
          </h1>

          <p>
            수련 기록부터 루틴 관리, 성장 분석까지. 흩어진 요가 기록을 한 곳에
            모아보세요.
          </p>

          <button className="primary-btn" onClick={handleInterestClick}>
            이 앱에 관심이 있어요!
          </button>

          {/* 토스트 */}
          {toast && <div className="toast">관심 감사합니다 🙏</div>}

          {/* 추가 질문 */}
          {showSurvey && (
            <div className="survey-box">
              <p>어떤 기능이 가장 기대되시나요?</p>

              <div className="survey-options">
                <button onClick={() => handleOptionClick("기록 기능")}>
                  기록 기능
                </button>
                <button onClick={() => handleOptionClick("명상 콘텐츠")}>
                  명상 콘텐츠
                </button>
                <button onClick={() => handleOptionClick("요가 음악")}>
                  요가 음악
                </button>
                <button onClick={() => handleOptionClick("커뮤니티")}>
                  커뮤니티
                </button>
                <button onClick={() => handleOptionClick("요가원 찾기")}>
                  요가원 찾기
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="phone">
          <div className="phone-screen">
            <h3>오늘의 수련</h3>
            <p>빈야사 플로우</p>

            <div className="progress">
              <div />
            </div>

            <h4>이번 달</h4>
            <strong>12회 수련</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
