import React, { Component } from 'react'

export default class Button extends Component {
  render() {
    return (
      <div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">lưu</button>
        <button className="px-4 py-2 bg-gray-600 text-white rounded-lg shadow hover:bg-gray-700 transition">Hủy</button>
        <button className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition">Thành công</button>
        <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg shadow hover:bg-yellow-700 transition">Cảnh báo </button>
        <button className="px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 transition">Báo lỗi</button>
        <button className="px-4 py-2 bg-blue-400 text-white rounded-lg shadow hover:bg-blue-500 transition">Thông tin</button>
        <button className="px-4 py-2 text-blue-600 hover:underline">Đường dẫn</button>
      </div>
    )
  }
}
