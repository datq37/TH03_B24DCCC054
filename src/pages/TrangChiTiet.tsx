import { useNavigate, useParams } from 'react-router-dom'
import { useProductContext } from '../context/ProductContext'

const dinhDangGia = (gia: number) => gia.toLocaleString('vi-VN')

const TrangChiTiet = () => {
  const { id } = useParams()
  const { sanPham, xoaSanPham } = useProductContext()
  const navigate = useNavigate()
  const sanPhamTimDuoc = sanPham.find((sp) => sp.id === Number(id))

  if (!sanPhamTimDuoc) {
    return (
      <div className="trang-chi-tiet">
        <p>Không tìm thấy sản phẩm.</p>
        <button onClick={() => navigate('/')}>Về trang chủ</button>
      </div>
    )
  }

  const xuLyXoa = () => {
    const dongY = window.confirm(`Bạn chắc muốn xóa "${sanPhamTimDuoc.ten}"?`)
    if (dongY) {
      xoaSanPham(sanPhamTimDuoc.id)
      navigate('/')
    }
  }

  return (
    <div className="trang-chi-tiet">
      <h2>{sanPhamTimDuoc.ten}</h2>
      <p>Danh mục: {sanPhamTimDuoc.danhMuc}</p>
      <p>Giá: {dinhDangGia(sanPhamTimDuoc.gia)} đ</p>
      <p>Số lượng: {sanPhamTimDuoc.soLuong}</p>
      <p>Mô tả: {sanPhamTimDuoc.moTa || 'Chưa có mô tả'}</p>
      <div className="hanh-dong-trang">
        <button onClick={() => navigate(`/edit/${sanPhamTimDuoc.id}`)}>Chỉnh sửa</button>
        <button onClick={xuLyXoa}>Xóa</button>
        <button onClick={() => navigate('/')}>Về trang chủ</button>
      </div>
    </div>
  )
}

export default TrangChiTiet
