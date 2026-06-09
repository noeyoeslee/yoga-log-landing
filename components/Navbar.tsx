export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container">
        <div className="logo">🧘 YOGA LOG</div>

        <nav className="nav-menu">
          <a href="#feature">기능</a>
          <a href="#survey">수요조사</a>
          <a href="#faq">FAQ</a>
        </nav>

        <button className="join-btn">참여하기 →</button>
      </div>
    </header>
  );
}
