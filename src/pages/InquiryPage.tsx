import { useState } from "react";
import { ArrowLeft, Send, Mail, Phone, MessageSquare } from "lucide-react";
import { Link } from "react-router";

export default function InquiryPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#f8f8f9] flex items-center justify-center px-5">
        <div className="bg-white p-12 text-center max-w-md">
          <div className="w-16 h-16 bg-green-100 flex items-center justify-center mx-auto mb-6">
            <Send size={24} className="text-green-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-3">문의가 접수되었습니다!</h2>
          <p className="text-gray-500 text-sm mb-8">빠른 시일 내에 답변 드리겠습니다.</p>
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
          <h1 className="text-lg font-semibold">1:1 문의</h1>
        </div>
      </div>

      <div className="max-w-[760px] mx-auto px-5 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 text-center">
            <Phone size={20} className="text-accent mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-900 mb-1">전화 문의</p>
            <p className="text-sm text-gray-500">010-8587-8479</p>
          </div>
          <div className="bg-white p-6 text-center">
            <Mail size={20} className="text-accent mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-900 mb-1">이메일</p>
            <p className="text-sm text-gray-500">lyb9916@naver.com</p>
          </div>
          <div className="bg-white p-6 text-center">
            <MessageSquare size={20} className="text-accent mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-900 mb-1">운영 시간</p>
            <p className="text-sm text-gray-500">평일 09:00 - 18:00</p>
          </div>
        </div>

        <div className="bg-white p-8 md:p-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">문의하기</h2>
          <p className="text-sm text-gray-500 mb-8">궁금하신 점을 남겨주시면 빠른 시간 내에 답변 드리겠습니다.</p>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-gray-600 mb-2">이름 *</label>
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)}
                  className="w-full p-3 border border-gray-200 text-sm focus:outline-none focus:border-blue-500" placeholder="홍길동" />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">연락처 *</label>
                <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ""))}
                  className="w-full p-3 border border-gray-200 text-sm focus:outline-none focus:border-blue-500" placeholder="연락처를 입력하세요" />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">이메일</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 border border-gray-200 text-sm focus:outline-none focus:border-blue-500" placeholder="example@email.com" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">제목 *</label>
              <input type="text" required value={subject} onChange={(e) => setSubject(e.target.value)}
                className="w-full p-3 border border-gray-200 text-sm focus:outline-none focus:border-blue-500" placeholder="문의 제목을 입력하세요" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">내용 *</label>
              <textarea required value={message} onChange={(e) => setMessage(e.target.value)} rows={6}
                className="w-full p-3 border border-gray-200 text-sm focus:outline-none focus:border-blue-500 resize-none" placeholder="문의 내용을 상세히 적어주세요." />
            </div>
            <button type="submit" className="py-4 bg-accent text-white text-sm font-medium tracking-wider hover:bg-accent/90 transition-colors cursor-pointer flex items-center justify-center gap-2">
              <Send size={16} /> 문의 보내기
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
