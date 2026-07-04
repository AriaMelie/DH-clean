import { useState } from "react";
import { ArrowLeft, Search, Calendar, CheckCircle, Clock, XCircle } from "lucide-react";
import { Link } from "react-router";

const mockReservations = [
  { id: "DH-2024-0892", service: "후드청소", date: "2024-12-28", time: "10:00", status: "completed" },
  { id: "DH-2024-0901", service: "에어컨청소", date: "2025-01-05", time: "14:00", status: "confirmed" },
  { id: "DH-2024-0915", service: "학교 청소", date: "2025-01-15", time: "09:00", status: "pending" },
];

const statusMap = {
  completed: { label: "완료", icon: CheckCircle, color: "text-green-600 bg-green-50" },
  confirmed: { label: "확정", icon: Clock, color: "text-blue-600 bg-blue-50" },
  pending: { label: "대기중", icon: XCircle, color: "text-gray-600 bg-gray-100" },
};

export default function ReservationManagePage() {
  const [searchId, setSearchId] = useState("");
  const [searchPhone, setSearchPhone] = useState("");
  const [found, setFound] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchId || searchPhone) setFound(true);
  };

  return (
    <div className="min-h-screen bg-[#f8f8f9]">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-[760px] mx-auto px-5 py-4 flex items-center gap-4">
          <Link to="/" className="text-gray-400 hover:text-gray-700"><ArrowLeft size={20} /></Link>
          <h1 className="text-lg font-semibold">예약 관리</h1>
        </div>
      </div>

      <div className="max-w-[760px] mx-auto px-5 py-10">
        <div className="bg-white p-8 md:p-10 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">예약 조회</h2>
          <p className="text-sm text-gray-500 mb-8">예약 번호 또는 연락처로 예약 내역을 확인하세요.</p>
          
          <form onSubmit={handleSearch} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">예약 번호</label>
                <input type="text" value={searchId} onChange={(e) => setSearchId(e.target.value)}
                  className="w-full p-3 border border-gray-200 text-sm focus:outline-none focus:border-blue-500" placeholder="DH-2024-XXXX" />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">연락처</label>
                <input type="tel" value={searchPhone} onChange={(e) => setSearchPhone(e.target.value)}
                  className="w-full p-3 border border-gray-200 text-sm focus:outline-none focus:border-blue-500" placeholder="010-0000-0000" />
              </div>
            </div>
            <button type="submit" className="py-3 bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 cursor-pointer">
              <Search size={16} /> 조회하기
            </button>
          </form>
        </div>

        {found && (
          <div className="bg-white p-8 md:p-10">
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <Calendar size={18} /> 예약 내역
            </h3>
            <div className="flex flex-col gap-4">
              {mockReservations.map((r) => {
                const s = statusMap[r.status as keyof typeof statusMap];
                const Icon = s.icon;
                return (
                  <div key={r.id} className="border border-gray-100 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900 mb-1">{r.id}</p>
                      <p className="text-sm text-gray-500">{r.service} · {r.date} {r.time}</p>
                    </div>
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium ${s.color}`}>
                      <Icon size={14} /> {s.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {!found && (
          <div className="bg-white p-10 text-center">
            <Search size={40} className="text-gray-200 mx-auto mb-4" />
            <p className="text-sm text-gray-400">예약 번호 또는 연락처를 입력하고 조회하세요.</p>
          </div>
        )}
      </div>
    </div>
  );
}
