type ThanhTimKiemProps = {
  tuKhoa: string
  onThayDoi: (giaTri: string) => void
}

const ThanhTimKiem = ({ tuKhoa, onThayDoi }: ThanhTimKiemProps) => {
  return (
    <div className="thanh-tim-kiem">
      <label htmlFor="tim-kiem">Tìm kiếm</label>
      <input
        id="tim-kiem"
        type="text"
        placeholder="Nhập tên sản phẩm"
        value={tuKhoa}
        onChange={(e) => onThayDoi(e.target.value)}
      />
    </div>
  )
}

export default ThanhTimKiem
