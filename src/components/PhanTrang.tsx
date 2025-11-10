type PhanTrangProps = {
  trangHienTai: number
  tongTrang: number
  onChuyenTrang: (trang: number) => void
}

const PhanTrang = ({ trangHienTai, tongTrang, onChuyenTrang }: PhanTrangProps) => {
  if (tongTrang <= 1) return null

  const dsTrang = Array.from({ length: tongTrang }, (_, index) => index + 1)

  return (
    <div className="phan-trang">
      <button onClick={() => onChuyenTrang(Math.max(1, trangHienTai - 1))} disabled={trangHienTai === 1}>
        Previous
      </button>
      {dsTrang.map((trang) => (
        <button key={trang} className={trang === trangHienTai ? 'dang-chon' : ''} onClick={() => onChuyenTrang(trang)}>
          {trang}
        </button>
      ))}
      <button onClick={() => onChuyenTrang(Math.min(tongTrang, trangHienTai + 1))} disabled={trangHienTai === tongTrang}>
        Next
      </button>
    </div>
  )
}

export default PhanTrang
