import { Link, Route, Routes } from 'react-router-dom'
import TrangChu from './pages/TrangChu'
import TrangChiTiet from './pages/TrangChiTiet'
import TrangThem from './pages/TrangThem'
import TrangChinhSua from './pages/TrangChinhSua'
import './App.css'

function App() {
  return (
    <div className="ung-dung">
      <nav className="thanh-dieu-huong">
        <Link to="/">Trang chủ</Link>
        <Link to="/add">Thêm sản phẩm</Link>
      </nav>
      <Routes>
        <Route path="/" element={<TrangChu />} />
        <Route path="/products/:id" element={<TrangChiTiet />} />
        <Route path="/add" element={<TrangThem />} />
        <Route path="/edit/:id" element={<TrangChinhSua />} />
      </Routes>
    </div>
  )
}

export default App
