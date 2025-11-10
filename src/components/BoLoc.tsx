import type { DanhMuc } from '../types/sanPham'

type BoLocProps = {
  danhMuc: '' | DanhMuc
  giaMin: string
  giaMax: string
  onThayDoiDanhMuc: (giaTri: '' | DanhMuc) => void
  onThayDoiGiaMin: (giaTri: string) => void
  onThayDoiGiaMax: (giaTri: string) => void
}

const danhMucOptions: DanhMuc[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác']

const BoLoc = ({ danhMuc, giaMin, giaMax, onThayDoiDanhMuc, onThayDoiGiaMin, onThayDoiGiaMax }: BoLocProps) => {
  return (
    <div className="bo-loc">
      <div>
        <label htmlFor="loc-danh-muc">Danh mục</label>
        <select id="loc-danh-muc" value={danhMuc} onChange={(e) => onThayDoiDanhMuc(e.target.value as '' | DanhMuc)}>
          <option value="">Tất cả</option>
          {danhMucOptions.map((dm) => (
            <option key={dm} value={dm}>
              {dm}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="gia-min">Giá tối thiểu</label>
        <input id="gia-min" type="number" min={0} value={giaMin} onChange={(e) => onThayDoiGiaMin(e.target.value)} />
      </div>
      <div>
        <label htmlFor="gia-max">Giá tối đa</label>
        <input id="gia-max" type="number" min={0} value={giaMax} onChange={(e) => onThayDoiGiaMax(e.target.value)} />
      </div>
    </div>
  )
}

export default BoLoc
