;import { NavLink } from 'react-router-dom';

export default function Layout({ children }) {
  return (
    <div className="appShell">
      <header className="header">
        <h2 className="brand">RoutingTask</h2>
        <nav className="nav">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : undefined)} end>
            Homepage
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Contact Us
          </NavLink>
        </nav>
      </header>

      <main className="main">{children}</main>
    </div>
  );
}

