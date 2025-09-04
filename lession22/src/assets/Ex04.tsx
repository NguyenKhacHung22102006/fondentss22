import React, { useState } from "react";

function Dropdown() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block text-left">
      <button onClick={() => setOpen(!open)}className="px-4 py-2 border rounded-md shadow-sm bg-white flex items-center gap-2 hover:bg-gray-100">
        Nguyễn Văn Nam
      </button>
      {open && (
        <div className="absolute mt-2 w-40 bg-white border rounded-md shadow-lg">
          <ul className="py-2">
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              Cài đặt
            </li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              Đổi mật khẩu
            </li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
              Đăng xuất
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default Dropdown;
