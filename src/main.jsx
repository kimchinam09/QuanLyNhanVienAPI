import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomeTemplate from './templates/HomeTemplate'
import DanhSachNhanVien from './pages/DanhSachNhanVien'
import ChiTietNhanVien from './pages/ChiTietNhanVien'
import FormNhanVien from './pages/FormNhanVien'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="" element={<HomeTemplate />}>
        <Route index element={<DanhSachNhanVien />} />
        <Route path="chi-tiet/:id" element={<ChiTietNhanVien />} />
        {/* key khác nhau để form được tạo mới khi chuyển giữa Thêm và Cập nhật */}
        <Route path="them" element={<FormNhanVien key="them" />} />
        <Route path="cap-nhat/:id" element={<FormNhanVien key="cap-nhat" />} />
      </Route>
    </Routes>
  </BrowserRouter>
)
