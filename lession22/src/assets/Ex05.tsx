import React, { useState } from "react";

type AlertProps = {
  type: "success" | "error" | "warning";
  message: string;
};

const Alert = ({ type, message }: AlertProps) => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const styles = {
    success: "bg-green-100 text-green-800 border-green-200",
    error: "bg-red-100 text-red-800 border-red-200",
    warning: "bg-yellow-100 text-yellow-800 border-yellow-200",
  };

  return (
    <div
      className={`flex justify-between items-center p-4 mb-3 border rounded-lg ${styles[type]}`}
    >
      <span>{message}</span>
      <button
        onClick={() => setVisible(false)}
        className="text-xl font-bold leading-none text-gray-600 hover:text-gray-900"
      >
        ×
      </button>
    </div>
  );
};

export default function AlertsDemo() {
  return (
    <div className="p-6 max-w-lg mx-auto">
      <Alert type="success" message="Thêm tài khoản thành công." />
      <Alert type="error" message="Thêm mới tài khoản thất bại." />
      <Alert type="warning" message="Tên không được để trống." />
    </div>
  );
}
