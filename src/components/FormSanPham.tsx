import { useEffect, useState } from 'react'
import type { DanhMuc, SanPham } from '../types/sanPham'

type FormSanPhamProps = {
  giaTriBanDau?: SanPham
  onLuu: (duLieu: Omit<SanPham, 'id'> | SanPham) => void
  laChinhSua?: boolean
}

type LoiForm = {
  ten?: string
  danhMuc?: string
  gia?: string
  soLuong?: string
}

const danhMucOptions: DanhMuc[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác']

const FormSanPham = ({ giaTriBanDau, onLuu, laChinhSua = false }: FormSanPhamProps) => {
  const [ten, setTen] = useState('')
  const [danhMuc, setDanhMuc] = useState<'' | DanhMuc>('')
  const [gia, setGia] = useState('')
  const [soLuong, setSoLuong] = useState('')
  const [moTa, setMoTa] = useState('')
  const [loi, setLoi] = useState<LoiForm>({})

  useEffect(() => {
    if (giaTriBanDau) {
      setTen(giaTriBanDau.ten)
      setDanhMuc(giaTriBanDau.danhMuc)
      setGia(giaTriBanDau.gia.toString())
      setSoLuong(giaTriBanDau.soLuong.toString())
      setMoTa(giaTriBanDau.moTa)
    }
  }, [giaTriBanDau])

  const kiemTraLoi = () => {
    const loiMoi: LoiForm = {}
    if (ten.trim().length < 3) {
      loiMoi.ten = 'Tên phải có ít nhất 3 ký tự'
    }
    if (!danhMuc) {
      loiMoi.danhMuc = 'Vui lòng chọn danh mục'
    }
    const giaNumber = Number(gia)
    if (!gia || Number.isNaN(giaNumber) || giaNumber <= 0) {
      loiMoi.gia = 'Giá phải là số dương'
    }
    const soLuongNumber = Number(soLuong)
    if (!soLuong || Number.isNaN(soLuongNumber) || soLuongNumber <= 0 || !Number.isInteger(soLuongNumber)) {
      loiMoi.soLuong = 'Số lượng phải là số nguyên dương'
    }
    setLoi(loiMoi)
    return Object.keys(loiMoi).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!kiemTraLoi()) return

    const duLieuChung = {
      ten: ten.trim(),
      danhMuc: danhMuc as DanhMuc,
      gia: Number(gia),
      soLuong: Number(soLuong),
      moTa: moTa.trim(),
    }

    if (laChinhSua && giaTriBanDau) {
      onLuu({ ...duLieuChung, id: giaTriBanDau.id })
    } else {
      onLuu(duLieuChung)
      setTen('')
      setDanhMuc('')
      setGia('')
      setSoLuong('')
      setMoTa('')
    }
  }

  return (
    <form className="form-san-pham" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="ten">Tên sản phẩm</label>
        <input id="ten" type="text" value={ten} onChange={(e) => setTen(e.target.value)} />
        {loi.ten && <span className="loi">{loi.ten}</span>}
      </div>
      <div>
        <label htmlFor="danh-muc">Danh mục</label>
        <select id="danh-muc" value={danhMuc} onChange={(e) => setDanhMuc(e.target.value as DanhMuc | '')}>
          <option value="">Chọn danh mục</option>
          {danhMucOptions.map((dm) => (
            <option key={dm} value={dm}>
              {dm}
            </option>
          ))}
        </select>
        {loi.danhMuc && <span className="loi">{loi.danhMuc}</span>}
      </div>
      <div>
        <label htmlFor="gia">Giá (VND)</label>
        <input id="gia" type="number" min={0} value={gia} onChange={(e) => setGia(e.target.value)} />
        {loi.gia && <span className="loi">{loi.gia}</span>}
      </div>
      <div>
        <label htmlFor="so-luong">Số lượng</label>
        <input id="so-luong" type="number" min={0} value={soLuong} onChange={(e) => setSoLuong(e.target.value)} />
        {loi.soLuong && <span className="loi">{loi.soLuong}</span>}
      </div>
      <div>
        <label htmlFor="mo-ta">Mô tả</label>
        <textarea id="mo-ta" value={moTa} onChange={(e) => setMoTa(e.target.value)} rows={3} />
      </div>
      <button type="submit">{laChinhSua ? 'Cập nhật' : 'Thêm sản phẩm'}</button>
    </form>
  )
}

export default FormSanPham
