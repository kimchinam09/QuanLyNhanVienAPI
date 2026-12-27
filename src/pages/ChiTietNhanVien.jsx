import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api, getErrorMessage } from '../api'

const ChiTietNhanVien = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [nhanVien, setNhanVien] = useState(null)

  const getThongTinAPI = async () => {
    try {
      const res = await api.get('/LayThongTinNhanVien', { params: { maNhanVien: id } })
      setNhanVien(res.data)
    } catch (error) {
      alert('Lấy thông tin thất bại: ' + getErrorMessage(error))
      navigate('/')
    }
  }

  useEffect(() => {
    getThongTinAPI()
  }, [id])

  if (!nhanVien) return <p>Đang tải...</p>

  return (
    <div>
      <h2>Thông tin nhân viên</h2>
      <ul className="list-group">
        <li className="list-group-item">Mã nhân viên: {nhanVien.maNhanVien}</li>
        <li className="list-group-item">Tên nhân viên: {nhanVien.tenNhanVien}</li>
        <li className="list-group-item">Chức vụ: {nhanVien.chucVu}</li>
        <li className="list-group-item">Hệ số chức vụ: {nhanVien.heSoChucVu}</li>
        <li className="list-group-item">Lương cơ bản: {nhanVien.luongCoBan?.toLocaleString('vi-VN')}</li>
        <li className="list-group-item">Số giờ làm trong tháng: {nhanVien.soGioLamTrongThang}</li>
      </ul>
    </div>
  )
}

export default ChiTietNhanVien
