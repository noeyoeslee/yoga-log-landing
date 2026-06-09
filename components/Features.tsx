const features = ["수련 기록", "루틴 관리", "성장 리포트", "개인화 추천"];

export default function Features() {
  return (
    <section id="feature" className="section light">
      <div className="container">
        <h2>YOGA LOG 주요 기능</h2>

        <div className="grid-4">
          {features.map((item) => (
            <div className="feature-card" key={item}>
              <span>✨</span>
              <h3>{item}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
