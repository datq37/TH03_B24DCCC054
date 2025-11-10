import { useNavigate, useParams } from 'react-router-dom'
import FormSanPham from '../components/FormSanPham'
import { useProductContext } from '../context/ProductContext'
import type { SanPham } from '../types/sanPham'

const TrangChinhSua = () => {
  const { id } = useParams()
  const { sanPham, capNhatSanPham } = useProductContext()
  const navigate = useNavigate()
  const sanPhamTimDuoc = sanPham.find((sp) => sp.id === Number(id))

  if (!sanPhamTimDuoc) {
    return (
      <div className="trang-form">
        <p>Không tìm thấy sản phẩm để chỉnh sửa.</p>
        <button onClick={() => navigate('/')}>Về trang chủ</button>
      </div>
    )
  }

  const handleLuu = (duLieu: Omit<SanPham, 'id'> | SanPham) => {
    capNhatSanPham(duLieu as SanPham)
    navigate(`/products/${sanPhamTimDuoc.id}`)
  }

  return (
    <div className="trang-form">
      <h2>Chỉnh sửa sản phẩm</h2>
      <FormSanPham giaTriBanDau={sanPhamTimDuoc} laChinhSua onLuu={handleLuu} />
      <button className="nut-phu" onClick={() => navigate(-1)}>Quay lại</button>
    </div>
  )
}

export default TrangChinhSua
