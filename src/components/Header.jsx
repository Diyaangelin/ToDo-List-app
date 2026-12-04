function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <span className="logo-icon" aria-hidden="true">✓</span>
          <span className="logo-copy">
            <strong>Todo App</strong>
            <small>YOUR DAILY PLANNER</small>
          </span>
        </div>
        <span className="header-text">Make today count</span>
      </div>
    </header>
  );
}

export default Header;
