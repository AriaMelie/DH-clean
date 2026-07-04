import { ArrowLeft, Check, Shield } from "lucide-react";
import { Link } from "react-router";

export default function GuaranteePage() {
  return (
    <div className="min-h-screen bg-[#f8f8f9]">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-[760px] mx-auto px-5 py-4 flex items-center gap-4">
          <Link to="/" className="text-gray-400 hover:text-gray-700"><ArrowLeft size={20} /></Link>
          <h1 className="text-lg font-semibold">만족 보장제</h1>
        </div>
      </div>

      <div className="max-w-[760px] mx-auto px-5 py-10">
        <div className="bg-white p-8 md:p-12 mb-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-accent flex items-center justify-center shrink-0">
              <Shield size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">동행환경 만족 보장제</h2>
              <p className="text-sm text-gray-500 mt-1">100% 만족까지 책임집니다.</p>
            </div>
          </div>

          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-6">
              동행환경은 고객 여러분의 만족을 최우선으로 생각합니다.所以我们制定了严格的满意度保障制度，确保每一位客户都能获得满意的服务体验。
            </p>

            <h3 className="text-lg font-semibold text-gray-900 mb-4 mt-8">보장 내용</h3>
            <div className="flex flex-col gap-4 mb-8">
              {[
                { title: "24시간 이내 재청소", desc: "청소 완료 후 24시간 이내에 불만족스러운 부분이 있으시면 무상으로 재청소해 드립니다." },
                { title: "조건 없는 재청소", desc: "특정 조건이나 이유 없이 고객이 만족하지 못하시면 바로 재청소를 진행합니다." },
                { title: "전문가 재방문", desc: "같은 청소 전문가가 다시 방문하여 문제를 해결합니다." },
                { title: "품질 관리 모니터링", desc: "재청소 후에도 지속적으로 품질을 모니터링하여 만족스러운 결과를 보장합니다." },
              ].map(({ title, desc }) => (
                <div key={title} className="flex gap-4 p-5 bg-gray-50">
                  <div className="w-6 h-6 bg-accent flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={12} color="#fff" strokeWidth={3} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 mb-1">{title}</p>
                    <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-4">보장 절차</h3>
            <div className="flex flex-col gap-3 mb-8">
              {[
                { step: "01", text: "청소 완료 후 만족하지 못하는 부분이 있으면 연락주세요." },
                { step: "02", text: "24시간 이내에 전문가가 재방문 일정을 잡습니다." },
                { step: "03", text: "같은 전문가가 문제 부분을 중점적으로 재청소합니다." },
                { step: "04", text: "재청소 완료 후 고객 확인을 받습니다." },
              ].map(({ step, text }) => (
                <div key={step} className="flex items-start gap-4 p-4 bg-white border border-gray-100">
                  <span className="text-xs text-accent font-medium tracking-widest">{step}</span>
                  <p className="text-sm text-gray-600">{text}</p>
                </div>
              ))}
            </div>

            <div className="bg-accent/5 border border-accent/20 p-6">
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong>문의:</strong> 만족 보장제 관련 문의는 010-8587-8479 또는 1:1 문의를 이용해 주세요.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
