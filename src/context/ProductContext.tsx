import { ReactNode, createContext, useContext, useReducer } from 'react'
import { duLieuSanPham } from '../data/sanPham'
import type { SanPham } from '../types/sanPham'

type HanhDongSanPham =
  | { type: 'them'; duLieu: Omit<SanPham, 'id'> }
  | { type: 'capNhat'; duLieu: SanPham }
  | { type: 'xoa'; id: number }

type TrangThaiSanPham = {
  danhSach: SanPham[]
}

const khoiTaoTrangThai: TrangThaiSanPham = {
  danhSach: duLieuSanPham,
}

const productReducer = (state: TrangThaiSanPham, action: HanhDongSanPham): TrangThaiSanPham => {
  switch (action.type) {
    case 'them': {
      const idMoi = Math.max(0, ...state.danhSach.map((sp) => sp.id)) + 1
      return {
        danhSach: [...state.danhSach, { ...action.duLieu, id: idMoi }],
      }
    }
    case 'capNhat': {
      return {
        danhSach: state.danhSach.map((sp) => (sp.id === action.duLieu.id ? action.duLieu : sp)),
      }
    }
    case 'xoa': {
      return {
        danhSach: state.danhSach.filter((sp) => sp.id !== action.id),
      }
    }
    default:
      return state
  }
}

type ProductContextType = {
  sanPham: SanPham[]
  themSanPham: (duLieu: Omit<SanPham, 'id'>) => void
  capNhatSanPham: (duLieu: SanPham) => void
  xoaSanPham: (id: number) => void
}

const ProductContext = createContext<ProductContextType | undefined>(undefined)

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(productReducer, khoiTaoTrangThai)

  const themSanPham = (duLieu: Omit<SanPham, 'id'>) => {
    dispatch({ type: 'them', duLieu })
  }

  const capNhatSanPham = (duLieu: SanPham) => {
    dispatch({ type: 'capNhat', duLieu })
  }

  const xoaSanPham = (id: number) => {
    dispatch({ type: 'xoa', id })
  }

  return (
    <ProductContext.Provider value={{ sanPham: state.danhSach, themSanPham, capNhatSanPham, xoaSanPham }}>
      {children}
    </ProductContext.Provider>
  )
}

export const useProductContext = () => {
  const ctx = useContext(ProductContext)
  if (!ctx) {
    throw new Error('ProductContext chua duoc khoi tao')
  }
  return ctx
}
