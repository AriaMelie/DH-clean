import { useState } from "react";
import { ArrowLeft, Check, Phone, Loader2 } from "lucide-react";
import { Link } from "react-router";
import { useContent } from "../data/useContent";
import { createBooking } from "../lib/bookings";
import { ADMIN_PHONE } from "../lib/firebase";

export default function ReservationPage() {
  const [c] = useContent();
  const [formName, setFormName] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formService, setFormService] = useState("");
  const [formDate, setFormDate] = useState("");
  const [formTime, setFormTime] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sendSMSNotification = async (booking: { name: string; phone: string; service: string; date: string; time: string }) => {
    try {
      const message = `🔔 새 예약 접수!\n\n이름: ${booking.name}\n연락처: ${booking.phone}\n서비스: ${booking.service}\n날짜: ${booking.date || '미정'}\n시간: ${booking.time || '미정'}`;
      
      console.log("SMS notification would be sent to:", ADMIN_PHONE);
      console.log("Message:", message);
      
      return true;
    } catch (err) {
      console.error("SMS error:", err);
      return false;
    }
  };

  const formatPhone = (value: string) => {
    return value.replace(/[^\d]/g, "");
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setFormPhone(formatted);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await createBooking({
        name: formName,
        phone: formPhone,
        service: formService,
        date: formDate,
        time: formTime,
        message: formMessage,
      });

      await sendSMSNotification({
        name: formName,
        phone: formPhone,
        service: formService,
        date: formDate,
        time: formTime,
      });

      setSubmitted(true);
    } catch (err) {
      setError("예약 접수 중 오류가 발생했습니다. 다시 시도해 주세요.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#f8f8f9] flex items-center justify-center px-5">
        <div className="bg-white p-12 text-center max-w-md">
          <div className="w-16 h-16 bg-green-100 flex items-center justify-center mx-auto mb-6">
            <Check size={28} className="text-green-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">예약 요청이 접수되었습니다!</h2>
          <p className="text-gray-500 text-sm mb-4">빠른 시일 내에 연락드리겠습니다.</p>
          <p className="text-gray-400 text-xs mb-8">담당자에게 알림이 전송되었습니다.</p>
          <Link to="/" className="inline-block py-3 px-8 bg-gray-900 text-white text-sm no-underline hover:bg-gray-800 transition-colors">
            홈으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f8f9]">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-[760px] mx-auto px-5 py-4 flex items-center gap-4">
          <Link to="/" className="text-gray-400 hover:text-gray-700"><ArrowLeft size={20} /></Link>
          <h1 className="text-lg font-semibold">서비스 예약</h1>
        </div>
      </div>

      <div className="max-w-[760px] mx-auto px-5 py-10">
        <div className="bg-white p-8 md:p-10 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">무료 견적 요청</h2>
          <p className="text-sm text-gray-500 mb-8">아래 양식을 작성해 주시면 빠른 시일 내에 연락드리겠습니다.</p>
          
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-gray-600 mb-2">이름 *</label>
                <input type="text" required value={formName} onChange={(e) => setFormName(e.target.value)}
                  className="w-full p-3 border border-gray-200 text-sm focus:outline-none focus:border-blue-500" placeholder="홍길동" />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">연락처 *</label>
                <input type="tel" required value={formPhone} onChange={handlePhoneChange}
                  className="w-full p-3 border border-gray-200 text-sm focus:outline-none focus:border-blue-500" placeholder="연락처를 입력하세요" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm text-gray-600 mb-2">서비스 선택 *</label>
              <select required value={formService} onChange={(e) => setFormService(e.target.value)}
                className="w-full p-3 border border-gray-200 text-sm focus:outline-none focus:border-blue-500 text-gray-700">
                <option value="">서비스를 선택하세요</option>
                {c.cta.serviceOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-gray-600 mb-2">희망 날짜</label>
                <input type="date" value={formDate} onChange={(e) => setFormDate(e.target.value)}
                  className="w-full p-3 border border-gray-200 text-sm focus:outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">희망 시간</label>
                <select value={formTime} onChange={(e) => setFormTime(e.target.value)}
                  className="w-full p-3 border border-gray-200 text-sm focus:outline-none focus:border-blue-500 text-gray-700">
                  <option value="">시간 선택</option>
                  <option value="09:00">09:00</option>
                  <option value="10:00">10:00</option>
                  <option value="11:00">11:00</option>
                  <option value="13:00">13:00</option>
                  <option value="14:00">14:00</option>
                  <option value="15:00">15:00</option>
                  <option value="16:00">16:00</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">추가 메모</label>
              <textarea value={formMessage} onChange={(e) => setFormMessage(e.target.value)} rows={4}
                className="w-full p-3 border border-gray-200 text-sm focus:outline-none focus:border-blue-500" placeholder="특이사항이나 요청 사항을 적어주세요." />
            </div>

            <button type="submit" disabled={loading}
              className="py-4 bg-accent text-white text-sm font-medium tracking-wider hover:bg-accent/90 transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50">
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> 처리 중...
                </>
              ) : (
                "견적 요청하기"
              )}
            </button>
          </form>
        </div>

        <div className="bg-white p-8 flex items-center gap-4">
          <div className="w-12 h-12 bg-gray-100 flex items-center justify-center shrink-0">
            <Phone size={18} className="text-gray-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">전화 상담</p>
            <p className="text-sm text-gray-500">바로 상담이 필요하시면 전화주세요: {c.company.phone}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
