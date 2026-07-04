import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

export default function CookiePage() {
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem("cookie-consent", JSON.stringify({ analytics, marketing }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#f8f8f9]">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-[760px] mx-auto px-5 py-4 flex items-center gap-4">
          <Link to="/" className="text-gray-400 hover:text-gray-700"><ArrowLeft size={20} /></Link>
          <h1 className="text-lg font-semibold">쿠키 설정</h1>
        </div>
      </div>

      <div className="max-w-[760px] mx-auto px-5 py-10">
        <div className="bg-white p-8 md:p-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">쿠키 설정 관리</h2>
          <p className="text-sm text-gray-500 mb-8">이용자 경험을 향상시키기 위해 쿠키를 사용합니다. 아래에서 쿠키 사용을 설정할 수 있습니다.</p>

          <div className="flex flex-col gap-6">
            <div className="p-5 bg-gray-50 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">필수 쿠키</p>
                  <p className="text-xs text-gray-500 mt-1">사이트가 정상적으로 작동하기 위해 필요합니다. 비활성화할 수 없습니다.</p>
                </div>
                <div className="w-10 h-6 bg-accent rounded-full relative">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                </div>
              </div>
            </div>

            <div className="p-5 bg-gray-50 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">분석 쿠키</p>
                  <p className="text-xs text-gray-500 mt-1">방문자가 사이트를 어떻게 사용하는지 분석하는 데 사용됩니다.</p>
                </div>
                <button onClick={() => setAnalytics(!analytics)}
                  className={`w-10 h-6 rounded-full relative transition-colors cursor-pointer ${analytics ? "bg-accent" : "bg-gray-300"}`}>
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${analytics ? "right-1" : "left-1"}`} />
                </button>
              </div>
            </div>

            <div className="p-5 bg-gray-50 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">마케팅 쿠키</p>
                  <p className="text-xs text-gray-500 mt-1">사용자 관심사에 맞는 광고를 제공하는 데 사용됩니다.</p>
                </div>
                <button onClick={() => setMarketing(!marketing)}
                  className={`w-10 h-6 rounded-full relative transition-colors cursor-pointer ${marketing ? "bg-accent" : "bg-gray-300"}`}>
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${marketing ? "right-1" : "left-1"}`} />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            <button onClick={handleSave}
              className="py-3 px-8 bg-accent text-white text-sm font-medium hover:bg-accent/90 transition-colors cursor-pointer">
              {saved ? "저장됨!" : "설정 저장"}
            </button>
            <Link to="/"
              className="py-3 px-8 bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200 transition-colors no-underline">
              홈으로
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
