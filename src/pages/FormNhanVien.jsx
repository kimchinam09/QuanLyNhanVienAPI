import { useEffect, useState } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { useNavigate, useParams } from 'react-router-dom'
import { api, getErrorMessage } from '../api'

const fields = [
  { name: 'maNhanVien', label: 'Mã nhân viên', type: 'number' },
  { name: 'tenNhanVien', label: 'Tên nhân viên', type: 'text' },
  { name: 'chucVu', label: 'Chức vụ', type: 'text' },
  { name: 'heSoChucVu', label: 'Hệ số chức vụ', type: 'number' },
  { name: 'luongCoBan', label: 'Lương cơ bản', type: 'number' },
  { name: 'soGioLamTrongThang', label: 'Số giờ làm trong tháng', type: 'number' },
]

// API tự làm tròn số lẻ nên chỉ nhận số nguyên
const soNguyen = (min) => Yup.number()
  .required('Không được để trống')
  .integer('Phải là số nguyên')
  .min(min, `Phải từ ${min} trở lên`)
  .max(2147483647, 'Giá trị quá lớn')

const validationSchema = Yup.object({
  maNhanVien: soNguyen(1),
  tenNhanVien: Yup.string().trim().required('Không được để trống'),
  chucVu: Yup.string().trim().required('Không được để trống'),
  heSoChucVu: soNguyen(1),
  luongCoBan: soNguyen(0),
  soGioLamTrongThang: soNguyen(0),
})

// Dùng chung cho Thêm (/them) và Cập nhật (/cap-nhat/:id)
const FormNhanVien = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(!!id)

  const formNhanVien = useFormik({
    initialValues: {
      maNhanVien: '',
      tenNhanVien: '',
      chucVu: '',
      heSoChucVu: '',
      luongCoBan: '',
      soGioLamTrongThang: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        if (id) {
          await api.put('/CapNhatThongTinNhanVien', values, { params: { maNhanVien: id } })
        } else {
          await api.post('/ThemNhanVien', values)
        }
        alert('Lưu nhân viên thành công')
        navigate('/')
      } catch (error) {
        alert('Lưu nhân viên thất bại: ' + getErrorMessage(error))
      }
    },
  })

  const getThongTinAPI = async () => {
    try {
      const res = await api.get('/LayThongTinNhanVien', { params: { maNhanVien: id } })
      formNhanVien.setValues(res.data)
      setLoading(false)
    } catch (error) {
      alert('Lấy thông tin thất bại: ' + getErrorMessage(error))
      navigate('/')
    }
  }

  useEffect(() => {
    if (id) getThongTinAPI()
  }, [id])

  if (loading) return <p>Đang tải...</p>

  return (
    <div>
      <h2>{id ? 'Cập nhật nhân viên' : 'Thêm nhân viên'}</h2>
      <form onSubmit={formNhanVien.handleSubmit} noValidate>
        {fields.map(({ name, label, type }) => (
          <div className="mb-3" key={name}>
            <label htmlFor={name} className="form-label">{label}</label>
            <input type={type} className="form-control" id={name} name={name}
              disabled={!!id && name === 'maNhanVien'}
              value={formNhanVien.values[name] ?? ''}
              onChange={formNhanVien.handleChange}
              onBlur={formNhanVien.handleBlur} />
            {formNhanVien.touched[name] && <div className="text-danger">{formNhanVien.errors[name]}</div>}
          </div>
        ))}
        <button type="submit" className="btn btn-primary" disabled={formNhanVien.isSubmitting}>Lưu</button>
      </form>
    </div>
  )
}

export default FormNhanVien
