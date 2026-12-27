import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { api, getErrorMessage } from '../api'

const DanhSachNhanVien = () => {
  const [arrNhanVien, setArrNhanVien] = useState([])

  const getDanhSachAPI = async () => {
    try {
      const res = await api.get('/LayDanhSachNhanVien')
      setArrNhanVien(res.data)
    } catch (error) {
      alert('Lấy danh sách thất bại: ' + getErrorMessage(error))
    }
  }

  const xoaNhanVien = async (nhanVien) => {
    if (!confirm(`Xóa nhân viên ${nhanVien.tenNhanVien} (mã ${nhanVien.maNhanVien})?`)) return
    try {
      // API xóa đặt tên tham số là maSinhVien
      await api.delete('/XoaNhanVien', { params: { maSinhVien: nhanVien.maNhanVien } })
      alert('Xóa nhân viên thành công')
    } catch (error) {
      alert('Xóa nhân viên thất bại: ' + getErrorMessage(error))
    }
    getDanhSachAPI()
  }

  useEffect(() => {
    getDanhSachAPI()
  }, [])

  return (
    <div>
      <h2>Danh sách nhân viên</h2>
      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Mã</th>
              <th>Tên nhân viên</th>
              <th>Chức vụ</th>
              <th>Hệ số chức vụ</th>
              <th>Lương cơ bản</th>
              <th>Số giờ làm</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {arrNhanVien.map((nhanVien) => (
              <tr key={nhanVien.maNhanVien}>
                <td>{nhanVien.maNhanVien}</td>
                <td>{nhanVien.tenNhanVien}</td>
                <td>{nhanVien.chucVu}</td>
                <td>{nhanVien.heSoChucVu}</td>
                <td>{nhanVien.luongCoBan?.toLocaleString('vi-VN')}</td>
                <td>{nhanVien.soGioLamTrongThang}</td>
                <td className="text-nowrap">
                  <NavLink className="btn btn-info btn-sm me-1" to={`/chi-tiet/${nhanVien.maNhanVien}`}>Xem</NavLink>
                  <NavLink className="btn btn-warning btn-sm me-1" to={`/cap-nhat/${nhanVien.maNhanVien}`}>Sửa</NavLink>
                  <button className="btn btn-danger btn-sm" onClick={() => xoaNhanVien(nhanVien)}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DanhSachNhanVien
