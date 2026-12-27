import { NavLink, Outlet } from 'react-router-dom'

const HomeTemplate = () => {
  return (
    <div>
      <nav className="navbar navbar-expand navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand">Quản lý nhân viên</span>
          <div className="navbar-nav">
            <NavLink className="nav-link" to="/" end>Danh sách</NavLink>
            <NavLink className="nav-link" to="/them">Thêm</NavLink>
          </div>
        </div>
      </nav>
      <main className="container py-4">
        <Outlet />
      </main>
    </div>
  )
}

export default HomeTemplate
