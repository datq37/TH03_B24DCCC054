import { useNavigate } from 'react-router-dom'
import type { SanPham } from '../types/sanPham'
import { useProductContext } from '../context/ProductContext'

type TheSanPhamProps = {
  sanPham: SanPham
}

const dinhDangGia = (gia: number) => gia.toLocaleString('vi-VN')

const TheSanPham = ({ sanPham }: TheSanPhamProps) => {
  const navigate = useNavigate()
  const { xoaSanPham } = useProductContext()

  const xuLyXoa = () => {
    const dongY = window.confirm(`Bạn chắc muốn xóa "${sanPham.ten}"?`)
    if (dongY) {
      xoaSanPham(sanPham.id)
    }
  }

  return (
    <div className="the-san-pham">
      <h3>{sanPham.ten}</h3>
      <p>Danh mục: {sanPham.danhMuc}</p>
      <p>Giá: {dinhDangGia(sanPham.gia)} đ</p>
      <p>Số lượng: {sanPham.soLuong}</p>
      <div className="hanh-dong-the">
        <button onClick={() => navigate(`/products/${sanPham.id}`)}>Xem chi tiết</button>
        <button onClick={() => navigate(`/edit/${sanPham.id}`)}>Chỉnh sửa</button>
        <button onClick={xuLyXoa}>Xóa</button>
      </div>
    </div>
  )
}

export default TheSanPham
