import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://apitraining.cybersoft.edu.vn/api/QuanLyNhanVienApi',
})

// API trả lỗi dạng chuỗi, hoặc object { Message }
export const getErrorMessage = (error) => {
  const data = error.response?.data
  return data?.Message || (typeof data === 'string' && data) || error.message
}
