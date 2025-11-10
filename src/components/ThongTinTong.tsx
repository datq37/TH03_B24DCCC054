type ThongTinTongProps = {
  tongSanPham: number
  trangHienTai: number
  tongTrang: number
}

const ThongTinTong = ({ tongSanPham, trangHienTai, tongTrang }: ThongTinTongProps) => {
  return (
    <div className="thong-tin-tong">
      <p>Tổng sản phẩm: {tongSanPham}</p>
      <p>
        Trang: {trangHienTai}/{tongTrang === 0 ? 1 : tongTrang}
      </p>
    </div>
  )
}

export default ThongTinTong
