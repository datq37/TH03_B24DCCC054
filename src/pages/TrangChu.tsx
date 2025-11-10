import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { DanhMuc } from '../types/sanPham'
import { useProductContext } from '../context/ProductContext'
import ThanhTimKiem from '../components/ThanhTimKiem'
import BoLoc from '../components/BoLoc'
import DanhSachSanPham from '../components/DanhSachSanPham'
import PhanTrang from '../components/PhanTrang'
import ThongTinTong from '../components/ThongTinTong'

const SO_SAN_PHAM_MOI_TRANG = 6

const TrangChu = () => {
  const { sanPham } = useProductContext()
  const [tuKhoa, setTuKhoa] = useState('')
  const [danhMucLoc, setDanhMucLoc] = useState<'' | DanhMuc>('')
  const [giaMin, setGiaMin] = useState('')
  const [giaMax, setGiaMax] = useState('')
  const [trangHienTai, setTrangHienTai] = useState(1)
  const navigate = useNavigate()

  useEffect(() => {
    setTrangHienTai(1)
  }, [tuKhoa, danhMucLoc, giaMin, giaMax, sanPham])

  const sanPhamDaLoc = useMemo(() => {
    return sanPham.filter((sp) => {
      const timKiem = sp.ten.toLowerCase().includes(tuKhoa.toLowerCase().trim())
      const theoDanhMuc = danhMucLoc ? sp.danhMuc === danhMucLoc : true
      const theoGiaMin = giaMin ? sp.gia >= Number(giaMin) : true
      const theoGiaMax = giaMax ? sp.gia <= Number(giaMax) : true
      return timKiem && theoDanhMuc && theoGiaMin && theoGiaMax
    })
  }, [sanPham, tuKhoa, danhMucLoc, giaMin, giaMax])

  const tongTrang = Math.ceil(sanPhamDaLoc.length / SO_SAN_PHAM_MOI_TRANG)
  const batDau = (trangHienTai - 1) * SO_SAN_PHAM_MOI_TRANG
  const trangHienTaiData = sanPhamDaLoc.slice(batDau, batDau + SO_SAN_PHAM_MOI_TRANG)

  return (
    <div className="trang-chu">
      <div className="tieu-de-trang">
        <h1>Quản lý sản phẩm</h1>
        <button onClick={() => navigate('/add')}>+ Thêm sản phẩm</button>
      </div>

      <div className="khoi-tim-kiem">
        <ThanhTimKiem tuKhoa={tuKhoa} onThayDoi={setTuKhoa} />
        <BoLoc
          danhMuc={danhMucLoc}
          giaMin={giaMin}
          giaMax={giaMax}
          onThayDoiDanhMuc={setDanhMucLoc}
          onThayDoiGiaMin={setGiaMin}
          onThayDoiGiaMax={setGiaMax}
        />
      </div>

      <ThongTinTong tongSanPham={sanPhamDaLoc.length} trangHienTai={trangHienTai} tongTrang={tongTrang} />

      <DanhSachSanPham sanPham={trangHienTaiData} />

      <PhanTrang trangHienTai={trangHienTai} tongTrang={tongTrang} onChuyenTrang={setTrangHienTai} />
    </div>
  )
}

export default TrangChu
