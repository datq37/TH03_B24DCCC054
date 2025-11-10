import type { SanPham } from '../types/sanPham'
import TheSanPham from './TheSanPham'

type DanhSachSanPhamProps = {
  sanPham: SanPham[]
}

const DanhSachSanPham = ({ sanPham }: DanhSachSanPhamProps) => {
  if (sanPham.length === 0) {
    return <p className="thong-bao-trong">Không có sản phẩm phù hợp.</p>
  }

  return (
    <div className="danh-sach-san-pham">
      {sanPham.map((item) => (
        <TheSanPham key={item.id} sanPham={item} />
      ))}
    </div>
  )
}

export default DanhSachSanPham
