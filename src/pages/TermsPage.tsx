import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#f8f8f9]">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-[760px] mx-auto px-5 py-4 flex items-center gap-4">
          <Link to="/" className="text-gray-400 hover:text-gray-700"><ArrowLeft size={20} /></Link>
          <h1 className="text-lg font-semibold">이용약관</h1>
        </div>
      </div>

      <div className="max-w-[760px] mx-auto px-5 py-10">
        <div className="bg-white p-8 md:p-12">
          <p className="text-sm text-gray-400 mb-8">시행일: 2024년 1월 1일</p>

          <div className="prose prose-gray max-w-none text-sm text-gray-600 leading-relaxed space-y-6">
            <section>
              <h3 className="text-base font-semibold text-gray-900 mb-3">제1조 (목적)</h3>
              <p>이 약관은 (주)동행종합환경(이하 "회사")이 제공하는 청소 서비스 이용에 관한 사항을 규정함을 목적으로 합니다.</p>
            </section>

            <section>
              <h3 className="text-base font-semibold text-gray-900 mb-3">제2조 (용어의 정의)</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>"서비스"라 함은 회사가 제공하는 청소 관련 제반 서비스를 의미합니다.</li>
                <li>"이용자"라 함은 회사의 서비스를 이용하는 고객을 말합니다.</li>
                <li>"예약"이라 함은 서비스 이용을 위해 신청하는 행위를 말합니다.</li>
              </ul>
            </section>

            <section>
              <h3 className="text-base font-semibold text-gray-900 mb-3">제3조 (약관의 효력 및 변경)</h3>
              <p>① 이 약관은 서비스 화면에 게시하거나 기타의 방법으로 공지함으로써 효력이 발생합니다.</p>
              <p className="mt-2">② 회사는 필요하다고 인정되는 경우 이 약관을 변경할 수 있으며, 변경된 약관은 제1항과 같은 방법으로 공지함으로써 효력이 발생합니다.</p>
            </section>

            <section>
              <h3 className="text-base font-semibold text-gray-900 mb-3">제4조 (서비스의 제공 및 변경)</h3>
              <p>① 회사는 이용자에게 청소 서비스를 제공합니다.</p>
              <p className="mt-2">② 회사는 서비스 내용이 변경될 경우 변경 전에 공지합니다.</p>
            </section>

            <section>
              <h3 className="text-base font-semibold text-gray-900 mb-3">제5조 (예약 및 결제)</h3>
              <p>① 이용자는 온라인 또는 전화를 통해 서비스를 예약할 수 있습니다.</p>
              <p className="mt-2">② 서비스 이용 요금은 회사가 정한 바에 따르며, 결제는 서비스 완료 후 이루어집니다.</p>
              <p className="mt-2">③ 이용자가 예약을 취소할 경우, 예약 24시간 전까지 무료로 취소 가능합니다.</p>
            </section>

            <section>
              <h3 className="text-base font-semibold text-gray-900 mb-3">제6조 (서비스 이용 해지)</h3>
              <p>이용자는 언제든지 서비스 이용을 중단하고 회사에 통보함으로써 이용을 해지할 수 있습니다.</p>
            </section>

            <section>
              <h3 className="text-base font-semibold text-gray-900 mb-3">제7조 (책임제한)</h3>
              <p>① 회사는 천재지변, 전쟁, 기간통신사업자의 서비스 중지 등 불가항력으로 인한 서비스 중단에 대해 책임지지 않습니다.</p>
              <p className="mt-2">② 이용자의 귀책사유로 인한 서비스 이용 장애에 대하여는 책임지지 않습니다.</p>
            </section>

            <section>
              <h3 className="text-base font-semibold text-gray-900 mb-3">제8조 (분쟁해결)</h3>
              <p>회사와 이용자 간에 발생한 분쟁에 대해는 대한민국 법을 적용하며, 인천지방법원을 관할 법원으로 합니다.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
