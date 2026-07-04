import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#f8f8f9]">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-[760px] mx-auto px-5 py-4 flex items-center gap-4">
          <Link to="/" className="text-gray-400 hover:text-gray-700"><ArrowLeft size={20} /></Link>
          <h1 className="text-lg font-semibold">개인정보처리방침</h1>
        </div>
      </div>

      <div className="max-w-[760px] mx-auto px-5 py-10">
        <div className="bg-white p-8 md:p-12">
          <p className="text-sm text-gray-400 mb-8">시행일: 2024년 1월 1일</p>

          <div className="prose prose-gray max-w-none text-sm text-gray-600 leading-relaxed space-y-6">
            <section>
              <h3 className="text-base font-semibold text-gray-900 mb-3">1. 개인정보의 수집 및 이용 목적</h3>
              <p>(주)동행종합환경은 다음의 목적을 위하여 개인정보를 처리합니다:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>서비스 예약 및 견적 상담</li>
                <li>고객 문의 응대 및 민원 처리</li>
                <li>서비스 이용 기록 관리</li>
                <li>마케팅 및 광고 활용 (수신동의 시)</li>
              </ul>
            </section>

            <section>
              <h3 className="text-base font-semibold text-gray-900 mb-3">2. 수집하는 개인정보 항목</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>필수: 이름, 연락처(전화번호), 이메일(선택)</li>
                <li>선택: 주소, 요청 사항</li>
                <li>자동 수집: 접속 IP, 쿠키, 접속 기록</li>
              </ul>
            </section>

            <section>
              <h3 className="text-base font-semibold text-gray-900 mb-3">3. 개인정보의 보유 및 이용 기간</h3>
              <p>원칙적으로 개인정보 수집 및 이용 목적이 달성된 후에는 해당 정보를 지체 없이 파기합니다. 단, 관계 법령의 규정에 따라 보존할 필요가 있는 경우 해당 법령에서 정한 기간 동안 보관합니다.</p>
            </section>

            <section>
              <h3 className="text-base font-semibold text-gray-900 mb-3">4. 개인정보의 제3자 제공</h3>
              <p>원칙적으로 개인정보를 제3자에게 제공하지 않습니다. 다만, 고객의 동의가 있거나 법령의 규정에 의한 경우는 예외로 합니다.</p>
            </section>

            <section>
              <h3 className="text-base font-semibold text-gray-900 mb-3">5. 개인정보의 파기 절차 및 방법</h3>
              <p>개인정보의 수집 및 이용 목적이 달성된 후에는 해당 정보를 지체 없이 파기합니다. 전자적 파일 형태로 저장된 정보는 기술적 방법을 사용하여 복구할 수 없도록 삭제합니다.</p>
            </section>

            <section>
              <h3 className="text-base font-semibold text-gray-900 mb-3">6. 이용자 및 법정대리인의 권리와 그 행사 방법</h3>
              <p>이용자는 언제든지 개인정보 열람, 정정, 삭제를 요청할 수 있습니다. 개인정보 관리 책임자에게 서면, 전화 또는 이메일로 연락하시면 지체 없이 조치하겠습니다.</p>
            </section>

            <section>
              <h3 className="text-base font-semibold text-gray-900 mb-3">7. 개인정보 보호 책임자</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>성명: 이영배</li>
                <li>직책: 대표이사</li>
                <li>연락처: 010-8587-8479</li>
                <li>이메일: lyb9916@naver.com</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
