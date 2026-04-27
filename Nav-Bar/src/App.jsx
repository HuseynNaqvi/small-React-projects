
function NavBar() {

  return (
    <nav className="navBar">
      <ul>
        <li className="navItem"><a href="#">Dashboard</a></li>
        <li className="navItem"><a href="#">Widgets</a></li>
        <li className="navItem">
          <button aria-expanded="false">Apps</button>
          <ul className="sub-menu" aria-label="Apps">
            <li><a href="#">Calendar</a></li>
            <li><a href="#">Chat</a></li>
            <li><a href="#">Email</a></li>
          </ul>  
        </li>
      </ul>

    </nav>
  )
}

export default NavBar
