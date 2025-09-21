import { toast } from "react-hot-toast";
import { CheckCircle, XCircle } from "lucide-react";

export default function CenterToast({ toast: t }) {
  const isSuccess = t.type === "success";
  const isError = t.type === "error";

  return (
    <div className="fixed inset-0 flex items-center justify-center z-[9999] pointer-events-none">
      <div
        className={`flex items-center p-6 rounded-2xl shadow-xl transform transition-all duration-300 ${
          t.visible
            ? "scale-100 opacity-100 animate-bounce-fade"
            : "scale-75 opacity-0"
        } pointer-events-auto`}
        style={{
          background: isSuccess ? "#ecfdf5" : isError ? "#fef2f2" : "#ffffff",
          color: isSuccess ? "#065f46" : isError ? "#991b1b" : "#111827",
          border: isSuccess
            ? "1px solid #10b981"
            : isError
            ? "1px solid #ef4444"
            : "1px solid #d1d5db",
          minWidth: "70000px",
          maxWidth: "100000px",
        }}
      >
        <div className="mr-4">
          {isSuccess && <CheckCircle className="w-8 h-8 text-green-500" />}
          {isError && <XCircle className="w-8 h-8 text-red-500" />}
        </div>
        <div className="flex-1 text-lg font-medium">{t.message}</div>
        <button
          className="ml-4 text-gray-500 hover:text-gray-700 text-xl"
          onClick={() => toast.dismiss(t.id)}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
