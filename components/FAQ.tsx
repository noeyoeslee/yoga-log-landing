"use client";
import { useState } from "react";

const faqs = [
  {
    q: "이 앱은 어떤 앱인가요?",
    a: "요가 수련 기록을 남기고 성장 과정을 확인할 수 있는 앱입니다.",
  },
  {
    q: "현재 출시된 서비스인가요?",
    a: "아직 개발 전 단계이며 사용자 의견을 수집하고 있습니다.",
  },
  {
    q: "기록은 어떻게 관리되나요?",
    a: "수련 시간, 동작, 난이도, 컨디션, 메모 등을 기록할 수 있도록 준비 중입니다.",
  },
  {
    q: "누가 사용하면 좋나요?",
    a: "요가를 꾸준히 하면서 자신의 변화를 기록하고 성장 과정을 관리하고 싶은 분들에게 적합합니다.",
  },
  {
    q: "명상이나 힐링 콘텐츠도 있나요?",
    a: "호흡과 마음 안정에 도움이 되는 명상 영상과 콘텐츠를 제공합니다.",
  },
  {
    q: "요가 음악도 추천해주나요?",
    a: "요가와 명상에 어울리는 음악과 집중/휴식 플레이리스트를 제공합니다.",
  },
  {
    q: "요가의 유래나 철학도 볼 수 있나요?",
    a: "요가의 역사와 철학을 쉽게 이해할 수 있는 콘텐츠를 제공합니다.",
  },
  {
    q: "요가원도 찾을 수 있나요?",
    a: "위치 기반으로 주변 요가 스튜디오를 찾을 수 있습니다.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index: any) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <div className="section-title">
          <span>FAQ</span>
          <h2>자주 묻는 질문</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div
              key={faq.q}
              className={`faq-item ${openIndex === index ? "open" : ""}`}
              onClick={() => toggle(index)}
            >
              <div className="faq-question">
                <h3>{faq.q}</h3>
                <span className="icon">{openIndex === index ? "−" : "+"}</span>
              </div>

              <div className="faq-answer">
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
