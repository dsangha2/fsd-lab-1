export default function NavBar() {
  return (
    <nav aria-label="Primary" className="nav">
      <div className="brand">
        <img src="/logo.png" alt="Pixell River Financial logo" width={36} height={36} />
      </div>
      <ul className="nav-links">
        <li><a href="#">Employees</a></li>
        <li><a href="#">Organization</a></li>
      </ul>
    </nav>
  );
}