import { useNavigate } from 'react-router-dom'
import FormSanPham from '../components/FormSanPham'
import { useProductContext } from '../context/ProductContext'
import type { SanPham } from '../types/sanPham'

const TrangThem = () => {
  const { themSanPham } = useProductContext()
  const navigate = useNavigate()

  const handleLuu = (duLieu: Omit<SanPham, 'id'> | SanPham) => {
    themSanPham(duLieu as Omit<SanPham, 'id'>)
    navigate('/')
  }

  return (
    <div className="trang-form">
      <h2>Thêm sản phẩm mới</h2>
      <FormSanPham onLuu={handleLuu} />
      <button className="nut-phu" onClick={() => navigate('/')}>Về trang chủ</button>
    </div>
  )
}

export default TrangThem
