const items = [
  {
    title: "기록이 남지 않아요",
    desc: "어떤 수련을 했는지 기억하기 어려워요.",
  },
  {
    title: "성장이 안 보여요",
    desc: "꾸준히 해도 발전이 체감되지 않아요.",
  },
  {
    title: "루틴 유지가 어려워요",
    desc: "중간에 흐름이 끊기곤 해요.",
  },
  {
    title: "추천이 부족해요",
    desc: "현재 수준에 맞는 수련을 찾기 힘들어요.",
  },
];

export default function Problems() {
  return (
    <section className="section">
      <div className="container">
        <h2>이런 고민 있지 않나요?</h2>

        <div className="grid-4">
          {items.map((item) => (
            <div key={item.title} className="card">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
