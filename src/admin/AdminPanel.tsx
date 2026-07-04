import { useState, useRef, useCallback, useEffect } from "react";
import { Save, Download, Plus, Trash2, ChevronDown, ChevronUp, ArrowLeft, Upload, RefreshCw, Calendar, Phone, User } from "lucide-react";
import { loadContent } from "../data/useContent";
import CloudinaryUploadButton from "../components/CloudinaryUploadButton";
import { getBookings, type Booking } from "../lib/bookings";

function BookingsSection() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [lastFetch, setLastFetch] = useState<Date | null>(null);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const data = await getBookings();
      setBookings(data);
      setLastFetch(new Date());
    } catch (err) {
      console.error("Error fetching bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const statusColors = {
    pending: "bg-yellow-100 text-yellow-700",
    confirmed: "bg-blue-100 text-blue-700",
    completed: "bg-green-100 text-green-700",
  };

  const statusLabels = {
    pending: "대기중",
    confirmed: "확정",
    completed: "완료",
  };

  return (
    <Section title="📋 예약 관리 (Firebase)" defaultOpen>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">
          {lastFetch ? `마지막 새로고침: ${lastFetch.toLocaleTimeString()}` : "데이터 로딩 중..."}
        </p>
        <button onClick={fetchBookings} disabled={loading}
          className="px-3 py-2 bg-blue-100 text-blue-700 hover:bg-blue-200 flex items-center gap-1 text-sm cursor-pointer disabled:opacity-50">
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} /> 새로고침
        </button>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-8 bg-gray-50 border border-gray-200">
          <Calendar size={32} className="text-gray-300 mx-auto mb-2" />
          <p className="text-sm text-gray-500">아직 예약이 없습니다.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {bookings.map((booking) => (
            <div key={booking.id} className="border border-gray-200 p-4 bg-gray-50">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <User size={14} className="text-gray-400" />
                  <span className="text-sm font-medium text-gray-900">{booking.name}</span>
                </div>
                <span className={`px-2 py-1 text-xs font-medium ${statusColors[booking.status]}`}>
                  {statusLabels[booking.status]}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-2">
                <div className="flex items-center gap-1">
                  <Phone size={12} /> {booking.phone}
                </div>
                <div>서비스: {booking.service}</div>
                <div>날짜: {booking.date || "미정"}</div>
                <div>시간: {booking.time || "미정"}</div>
              </div>
              {booking.message && (
                <p className="text-xs text-gray-500 mt-2 p-2 bg-white border border-gray-100">
                  메모: {booking.message}
                </p>
              )}
              <p className="text-xs text-gray-400 mt-2">
                접수: {booking.createdAt?.toDate?.().toLocaleString() || "방금 전"}
              </p>
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}

type Content = ReturnType<typeof loadContent>;

function Section({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="border border-gray-200 mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 text-left cursor-pointer"
      >
        <span className="font-medium text-gray-800">{title}</span>
        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>
      {isOpen && <div className="p-4">{children}</div>}
    </div>
  );
}

function Field({ label, value, onChange, type = "text", rows = 2 }: {
  label: string; value: string; onChange: (val: string) => void; type?: "text" | "textarea" | "url"; rows?: number;
}) {
  return (
    <div className="mb-3">
      <label className="block text-sm text-gray-600 mb-1">{label}</label>
      {type === "textarea" ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={rows}
          className="w-full p-2 border border-gray-300 text-sm focus:outline-none focus:border-blue-500" />
      ) : (
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)}
          className="w-full p-2 border border-gray-300 text-sm focus:outline-none focus:border-blue-500" />
      )}
    </div>
  );
}

function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (val: string) => void }) {
  const [preview, setPreview] = useState(value);

  const handleCloudinaryUpload = (url: string) => {
    setPreview(url);
    onChange(url);
  };

  const handleUrlChange = (url: string) => {
    setPreview(url);
    onChange(url);
  };

  return (
    <div className="mb-4">
      <label className="block text-sm text-gray-600 mb-1">{label}</label>
      <div className="flex gap-2">
        <input
          type="url"
          value={value.startsWith("data:") ? "" : value}
          onChange={(e) => handleUrlChange(e.target.value)}
          placeholder="Image URL"
          className="flex-1 p-2 border border-gray-300 text-sm focus:outline-none focus:border-blue-500"
        />
        <CloudinaryUploadButton onUpload={handleCloudinaryUpload}>
          <Upload size={14} /> Cloud Upload
        </CloudinaryUploadButton>
      </div>
      {preview && (
        <div className="mt-2 relative">
          <img
            src={preview}
            alt="Preview"
            className="w-full h-40 object-cover border border-gray-200"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
          <button
            type="button"
            onClick={() => { setPreview(""); onChange(""); }}
            className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded cursor-pointer"
          >
            <Trash2 size={12} />
          </button>
        </div>
      )}
    </div>
  );
}

function setNested(obj: any, path: (string | number)[], value: any): any {
  if (path.length === 1) {
    const key = path[0];
    if (Array.isArray(obj)) {
      const arr = [...obj];
      arr[key as number] = value;
      return arr;
    }
    return { ...obj, [key]: value };
  }
  const [head, ...rest] = path;
  if (Array.isArray(obj)) {
    const arr = [...obj];
    arr[head as number] = setNested(obj[head as number], rest, value);
    return arr;
  }
  return { ...obj, [head]: setNested(obj[head], rest, value) };
}

function removeNested(obj: any, path: (string | number)[], index: number): any {
  const [head, ...rest] = path;
  if (rest.length === 0) {
    const arr = [...(Array.isArray(obj) ? obj : obj[head])];
    arr.splice(index, 1);
    if (Array.isArray(obj)) return arr;
    return { ...obj, [head]: arr };
  }
  const child = Array.isArray(obj) ? obj[head as number] : obj[head];
  const updated = removeNested(child, rest, index);
  if (Array.isArray(obj)) {
    const arr = [...obj];
    arr[head as number] = updated;
    return arr;
  }
  return { ...obj, [head]: updated };
}

function pushNested(obj: any, path: (string | number)[], item: any): any {
  const [head, ...rest] = path;
  if (rest.length === 0) {
    if (Array.isArray(obj)) return [...obj, item];
    return { ...obj, [head]: [...obj[head], item] };
  }
  const child = Array.isArray(obj) ? obj[head as number] : obj[head];
  const updated = pushNested(child, rest, item);
  if (Array.isArray(obj)) {
    const arr = [...obj];
    arr[head as number] = updated;
    return arr;
  }
  return { ...obj, [head]: updated };
}

export default function AdminPanel() {
  const [authenticated, setAuthenticated] = useState(() => {
    return sessionStorage.getItem("admin-auth") === "true";
  });
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState(false);
  const [content, setContent] = useState<Content>(loadContent);
  const [saved, setSaved] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginUser === "admin" && loginPass === "donghang2024") {
      sessionStorage.setItem("admin-auth", "true");
      setAuthenticated(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("admin-auth");
    setAuthenticated(false);
  };

  const update = useCallback((path: (string | number)[], value: any) => {
    setContent((prev) => setNested(prev, path, value));
  }, []);

  const handleSaveLocal = () => {
    localStorage.setItem("site-content", JSON.stringify(content));
    window.dispatchEvent(new Event("content-updated"));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "content.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleLoadLocal = () => {
    const stored = localStorage.getItem("site-content");
    if (stored) {
      setContent(JSON.parse(stored));
      window.dispatchEvent(new Event("content-updated"));
    }
  };

  const c = content;

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 border border-gray-200 w-full max-w-sm">
          <h1 className="text-lg font-semibold text-center mb-6">Admin Panel</h1>
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="block text-sm text-gray-600 mb-1">Username</label>
              <input
                type="text"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                className="w-full p-2 border border-gray-300 text-sm focus:outline-none focus:border-blue-500"
                autoFocus
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm text-gray-600 mb-1">Password</label>
              <input
                type="password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                className="w-full p-2 border border-gray-300 text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
            {loginError && <p className="text-red-500 text-sm mb-3">Wrong username or password.</p>}
            <button type="submit" className="w-full py-2.5 bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 cursor-pointer">
              Login
            </button>
          </form>
          <a href="/" className="block text-center text-sm text-gray-400 mt-4 no-underline hover:text-gray-600">Back to site</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/" className="text-gray-500 hover:text-gray-700"><ArrowLeft size={20} /></a>
            <h1 className="text-lg font-semibold">Admin Panel</h1>
          </div>
          <div className="flex gap-2">
            <button onClick={handleLogout} className="px-3 py-2 text-sm bg-gray-200 hover:bg-gray-300 cursor-pointer">Logout</button>
            <button onClick={handleLoadLocal} className="px-3 py-2 text-sm bg-gray-200 hover:bg-gray-300 cursor-pointer">Load Saved</button>
            <button onClick={handleSaveLocal} className="px-3 py-2 text-sm bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-1 cursor-pointer">
              <Save size={14} /> {saved ? "Saved!" : "Save"}
            </button>
            <button onClick={handleDownload} className="px-3 py-2 text-sm bg-green-600 text-white hover:bg-green-700 flex items-center gap-1 cursor-pointer">
              <Download size={14} /> Download JSON
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        <p className="text-sm text-gray-500 mb-4">
          Text & image editing. Save = browser storage. Download = replace <code>src/data/content.json</code>.
        </p>

        <Section title="Company Information" defaultOpen>
          <Field label="Company Name" value={c.company.name} onChange={(v) => update(["company", "name"], v)} />
          <Field label="Badge" value={c.company.badge} onChange={(v) => update(["company", "badge"], v)} />
          <Field label="Slogan" value={c.company.slogan} onChange={(v) => update(["company", "slogan"], v)} />
          <Field label="Hero Title" value={c.company.heroTitle} onChange={(v) => update(["company", "heroTitle"], v)} type="textarea" />
          <Field label="Hero Description" value={c.company.heroDesc} onChange={(v) => update(["company", "heroDesc"], v)} type="textarea" rows={3} />
          <ImageField label="Hero Image" value={c.company.heroImage} onChange={(v) => update(["company", "heroImage"], v)} />
          <Field label="CTA Button Text" value={c.company.ctaButtonText} onChange={(v) => update(["company", "ctaButtonText"], v)} />
          <Field label="Service Button Text" value={c.company.serviceButtonText} onChange={(v) => update(["company", "serviceButtonText"], v)} />
          <Field label="Phone" value={c.company.phone} onChange={(v) => update(["company", "phone"], v)} />
          <Field label="Email" value={c.company.email} onChange={(v) => update(["company", "email"], v)} />
          <Field label="Address" value={c.company.address} onChange={(v) => update(["company", "address"], v)} />
          <Field label="Company Full Description" value={c.company.companyFull} onChange={(v) => update(["company", "companyFull"], v)} type="textarea" />
          <Field label="Copyright" value={c.company.copyright} onChange={(v) => update(["company", "copyright"], v)} />
        </Section>

        <Section title="Nav Links">
          <Field label="CTA Button Text" value={c.nav.ctaButton} onChange={(v) => update(["nav", "ctaButton"], v)} />
          <label className="block text-sm text-gray-600 mb-1">Nav Links (one per line)</label>
          <textarea value={c.nav.links.join("\n")} onChange={(e) => update(["nav", "links"], e.target.value.split("\n").filter(Boolean))} rows={3} className="w-full p-2 border border-gray-300 text-sm" />
        </Section>

        <Section title="Stats (Hero Bottom)">
          {c.stats.map((stat, i) => (
            <div key={i} className="flex gap-2 mb-2 items-end">
              <div className="flex-1"><Field label={`Value ${i + 1}`} value={stat.value} onChange={(v) => update(["stats", i, "value"], v)} /></div>
              <div className="flex-1"><Field label={`Label ${i + 1}`} value={stat.label} onChange={(v) => update(["stats", i, "label"], v)} /></div>
              <button onClick={() => setContent(removeNested(content, ["stats"], i))} className="p-2 text-red-500 hover:bg-red-50 cursor-pointer"><Trash2 size={16} /></button>
            </div>
          ))}
          <button onClick={() => setContent(pushNested(content, ["stats"], { value: "0", label: "New Stat" }))} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
            <Plus size={14} /> Add Stat
          </button>
        </Section>

        <Section title="Brand Strip">
          <Field label="Prefix Text" value={c.brandStrip.prefix} onChange={(v) => update(["brandStrip", "prefix"], v)} />
          <label className="block text-sm text-gray-600 mb-1">Brands (comma separated)</label>
          <input type="text" value={c.brandStrip.brands.join(", ")} onChange={(e) => update(["brandStrip", "brands"], e.target.value.split(",").map((s) => s.trim()))} className="w-full p-2 border border-gray-300 text-sm" />
        </Section>

        <Section title="Services">
          <Field label="Section Title" value={c.services.sectionTitle} onChange={(v) => update(["services", "sectionTitle"], v)} />
          <Field label="Heading" value={c.services.heading} onChange={(v) => update(["services", "heading"], v)} type="textarea" />
          <Field label="Description" value={c.services.description} onChange={(v) => update(["services", "description"], v)} type="textarea" />
          <div className="mt-4">
            <p className="font-medium text-sm text-gray-700 mb-2">Service Items</p>
            {c.services.items.map((item, i) => (
              <div key={i} className="border border-gray-200 p-3 mb-3 bg-gray-50">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Service {i + 1}</span>
                  <button onClick={() => setContent(removeNested(content, ["services", "items"], i))} className="text-red-500 hover:text-red-700 cursor-pointer"><Trash2 size={14} /></button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Num" value={item.num} onChange={(v) => update(["services", "items", i, "num"], v)} />
                  <Field label="Title" value={item.title} onChange={(v) => update(["services", "items", i, "title"], v)} />
                  <Field label="Subtitle" value={item.subtitle} onChange={(v) => update(["services", "items", i, "subtitle"], v)} />
                </div>
                <ImageField label="Image" value={item.image} onChange={(v) => update(["services", "items", i, "image"], v)} />
                <Field label="Description" value={item.desc} onChange={(v) => update(["services", "items", i, "desc"], v)} type="textarea" />
                <Field label="CTA Text" value={item.cta} onChange={(v) => update(["services", "items", i, "cta"], v)} />
              </div>
            ))}
            <button onClick={() => setContent(pushNested(content, ["services", "items"], { num: String(c.services.items.length + 1).padStart(2, "0"), title: "New Service", subtitle: "New Service", desc: "Description here", image: "/hood-cleaning.jpg", cta: "이 서비스 예약하기" }))} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
              <Plus size={14} /> Add Service
            </button>
          </div>
        </Section>

        <Section title="Process Steps">
          <Field label="Section Title" value={c.process.sectionTitle} onChange={(v) => update(["process", "sectionTitle"], v)} />
          <Field label="Heading" value={c.process.heading} onChange={(v) => update(["process", "heading"], v)} type="textarea" />
          {c.process.steps.map((step, i) => (
            <div key={i} className="border border-gray-200 p-3 mb-3 bg-gray-50">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Step {i + 1}</span>
                <button onClick={() => setContent(removeNested(content, ["process", "steps"], i))} className="text-red-500 hover:text-red-700 cursor-pointer"><Trash2 size={14} /></button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Field label="Num" value={step.num} onChange={(v) => update(["process", "steps", i, "num"], v)} />
                <Field label="Title" value={step.title} onChange={(v) => update(["process", "steps", i, "title"], v)} />
              </div>
              <Field label="Description" value={step.desc} onChange={(v) => update(["process", "steps", i, "desc"], v)} type="textarea" />
            </div>
          ))}
          <button onClick={() => setContent(pushNested(content, ["process", "steps"], { num: String(c.process.steps.length + 1).padStart(2, "0"), title: "New Step", desc: "Step description" }))} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
            <Plus size={14} /> Add Step
          </button>
        </Section>

        <Section title="Feature (Why Us)">
          <Field label="Section Title" value={c.feature.sectionTitle} onChange={(v) => update(["feature", "sectionTitle"], v)} />
          <Field label="Heading" value={c.feature.heading} onChange={(v) => update(["feature", "heading"], v)} type="textarea" />
          <ImageField label="Feature Image" value={c.feature.image} onChange={(v) => update(["feature", "image"], v)} />
          <Field label="Image Alt" value={c.feature.imageAlt} onChange={(v) => update(["feature", "imageAlt"], v)} />
          <div className="grid grid-cols-2 gap-2">
            <Field label="Stat Value" value={c.feature.statValue} onChange={(v) => update(["feature", "statValue"], v)} />
            <Field label="Stat Label" value={c.feature.statLabel} onChange={(v) => update(["feature", "statLabel"], v)} />
          </div>
          <div className="mt-3">
            <p className="font-medium text-sm text-gray-700 mb-2">Feature Items</p>
            {c.feature.items.map((item, i) => (
              <div key={i} className="border border-gray-200 p-3 mb-3 bg-gray-50">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Item {i + 1}</span>
                  <button onClick={() => setContent(removeNested(content, ["feature", "items"], i))} className="text-red-500 hover:text-red-700 cursor-pointer"><Trash2 size={14} /></button>
                </div>
                <Field label="Title" value={item.title} onChange={(v) => update(["feature", "items", i, "title"], v)} />
                <Field label="Description" value={item.desc} onChange={(v) => update(["feature", "items", i, "desc"], v)} type="textarea" />
              </div>
            ))}
            <button onClick={() => setContent(pushNested(content, ["feature", "items"], { title: "New Feature", desc: "Feature description" }))} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
              <Plus size={14} /> Add Feature
            </button>
          </div>
        </Section>

        <Section title="Testimonials">
          <Field label="Section Title" value={c.testimonials.sectionTitle} onChange={(v) => update(["testimonials", "sectionTitle"], v)} />
          <Field label="Heading" value={c.testimonials.heading} onChange={(v) => update(["testimonials", "heading"], v)} type="textarea" />
          {c.testimonials.items.map((item, i) => (
            <div key={i} className="border border-gray-200 p-3 mb-3 bg-gray-50">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Review {i + 1}</span>
                <button onClick={() => setContent(removeNested(content, ["testimonials", "items"], i))} className="text-red-500 hover:text-red-700 cursor-pointer"><Trash2 size={14} /></button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Field label="Name" value={item.name} onChange={(v) => update(["testimonials", "items", i, "name"], v)} />
                <Field label="Role" value={item.role} onChange={(v) => update(["testimonials", "items", i, "role"], v)} />
                <Field label="Rating" value={String(item.rating)} onChange={(v) => update(["testimonials", "items", i, "rating"], Number(v))} />
              </div>
              <ImageField label="Avatar Image" value={item.avatar.startsWith("photo-") ? `https://images.unsplash.com/${item.avatar}?w=80&h=80&fit=crop&auto=format` : item.avatar} onChange={(v) => update(["testimonials", "items", i, "avatar"], v)} />
              <Field label="Quote" value={item.quote} onChange={(v) => update(["testimonials", "items", i, "quote"], v)} type="textarea" rows={3} />
            </div>
          ))}
          <button onClick={() => setContent(pushNested(content, ["testimonials", "items"], { name: "New Person", role: "Role, City", rating: 5, quote: "Their testimonial quote here.", avatar: "photo-1494790108377-be9c29b29330" }))} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
            <Plus size={14} /> Add Testimonial
          </button>
        </Section>

        <Section title="Pricing Plans">
          <Field label="Section Title" value={c.pricing.sectionTitle} onChange={(v) => update(["pricing", "sectionTitle"], v)} />
          <Field label="Heading" value={c.pricing.heading} onChange={(v) => update(["pricing", "heading"], v)} type="textarea" />
          {c.pricing.plans.map((plan, i) => (
            <div key={i} className="border border-gray-200 p-3 mb-3 bg-gray-50">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Plan {i + 1}</span>
                <button onClick={() => setContent(removeNested(content, ["pricing", "plans"], i))} className="text-red-500 hover:text-red-700 cursor-pointer"><Trash2 size={14} /></button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Field label="Name" value={plan.name} onChange={(v) => update(["pricing", "plans", i, "name"], v)} />
                <Field label="Name (EN)" value={plan.nameEn} onChange={(v) => update(["pricing", "plans", i, "nameEn"], v)} />
                <Field label="Price" value={plan.price} onChange={(v) => update(["pricing", "plans", i, "price"], v)} />
                <Field label="Unit" value={plan.unit} onChange={(v) => update(["pricing", "plans", i, "unit"], v)} />
              </div>
              <Field label="Description" value={plan.desc} onChange={(v) => update(["pricing", "plans", i, "desc"], v)} />
              <Field label="CTA Text" value={plan.cta} onChange={(v) => update(["pricing", "plans", i, "cta"], v)} />
              <label className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <input type="checkbox" checked={plan.highlight} onChange={(e) => update(["pricing", "plans", i, "highlight"], e.target.checked)} />
                Highlight (Popular)
              </label>
              <label className="block text-sm text-gray-600 mb-1">Features (one per line)</label>
              <textarea value={plan.features.join("\n")} onChange={(e) => update(["pricing", "plans", i, "features"], e.target.value.split("\n").filter(Boolean))} rows={4} className="w-full p-2 border border-gray-300 text-sm" />
            </div>
          ))}
          <button onClick={() => setContent(pushNested(content, ["pricing", "plans"], { name: "New Plan", nameEn: "New Plan", price: "0", unit: "원 / 회", desc: "Plan description", features: ["Feature 1", "Feature 2"], cta: "지금 예약하기", highlight: false }))} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
            <Plus size={14} /> Add Plan
          </button>
        </Section>

        <Section title="FAQ">
          <Field label="Section Title" value={c.faq.sectionTitle} onChange={(v) => update(["faq", "sectionTitle"], v)} />
          <Field label="Heading" value={c.faq.heading} onChange={(v) => update(["faq", "heading"], v)} />
          {c.faq.items.map((item, i) => (
            <div key={i} className="border border-gray-200 p-3 mb-3 bg-gray-50">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">FAQ {i + 1}</span>
                <button onClick={() => setContent(removeNested(content, ["faq", "items"], i))} className="text-red-500 hover:text-red-700 cursor-pointer"><Trash2 size={14} /></button>
              </div>
              <Field label="Question" value={item.question} onChange={(v) => update(["faq", "items", i, "question"], v)} />
              <Field label="Answer" value={item.answer} onChange={(v) => update(["faq", "items", i, "answer"], v)} type="textarea" rows={3} />
            </div>
          ))}
          <button onClick={() => setContent(pushNested(content, ["faq", "items"], { question: "New question?", answer: "Answer here." }))} className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
            <Plus size={14} /> Add FAQ
          </button>
        </Section>

        <Section title="CTA / Booking Form">
          <Field label="Section Title" value={c.cta.sectionTitle} onChange={(v) => update(["cta", "sectionTitle"], v)} />
          <Field label="Heading" value={c.cta.heading} onChange={(v) => update(["cta", "heading"], v)} type="textarea" />
          <Field label="Description" value={c.cta.description} onChange={(v) => update(["cta", "description"], v)} type="textarea" />
          <Field label="Form Title" value={c.cta.formTitle} onChange={(v) => update(["cta", "formTitle"], v)} />
          <Field label="Form Success Title" value={c.cta.formSuccessTitle} onChange={(v) => update(["cta", "formSuccessTitle"], v)} />
          <Field label="Form Success Description" value={c.cta.formSuccessDesc} onChange={(v) => update(["cta", "formSuccessDesc"], v)} />
          <Field label="Form Privacy Text" value={c.cta.formPrivacy} onChange={(v) => update(["cta", "formPrivacy"], v)} />
          <ImageField label="Background Image" value={c.cta.backgroundImage} onChange={(v) => update(["cta", "backgroundImage"], v)} />
          <label className="block text-sm text-gray-600 mb-1">Service Options (one per line)</label>
          <textarea value={c.cta.serviceOptions.join("\n")} onChange={(e) => update(["cta", "serviceOptions"], e.target.value.split("\n").filter(Boolean))} rows={4} className="w-full p-2 border border-gray-300 text-sm" />
        </Section>

        <Section title="Footer Links">
          <label className="block text-sm text-gray-600 mb-1">Service Links (one per line)</label>
          <textarea value={c.footer.serviceLinks.join("\n")} onChange={(e) => update(["footer", "serviceLinks"], e.target.value.split("\n").filter(Boolean))} rows={3} className="w-full p-2 border border-gray-300 text-sm mb-3" />
          <label className="block text-sm text-gray-600 mb-1">Company Links (one per line)</label>
          <textarea value={c.footer.companyLinks.join("\n")} onChange={(e) => update(["footer", "companyLinks"], e.target.value.split("\n").filter(Boolean))} rows={3} className="w-full p-2 border border-gray-300 text-sm mb-3" />
          <label className="block text-sm text-gray-600 mb-1">Support Links (one per line)</label>
          <textarea value={c.footer.supportLinks.join("\n")} onChange={(e) => update(["footer", "supportLinks"], e.target.value.split("\n").filter(Boolean))} rows={3} className="w-full p-2 border border-gray-300 text-sm mb-3" />
          <label className="block text-sm text-gray-600 mb-1">Legal Links (one per line)</label>
          <textarea value={c.footer.legalLinks.join("\n")} onChange={(e) => update(["footer", "legalLinks"], e.target.value.split("\n").filter(Boolean))} rows={3} className="w-full p-2 border border-gray-300 text-sm" />
        </Section>

        <BookingsSection />

        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4 flex justify-end gap-2 mt-6">
          <button onClick={handleSaveLocal} className="px-4 py-2 text-sm bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-1 cursor-pointer">
            <Save size={14} /> {saved ? "Saved!" : "Save to Browser"}
          </button>
          <button onClick={handleDownload} className="px-4 py-2 text-sm bg-green-600 text-white hover:bg-green-700 flex items-center gap-1 cursor-pointer">
            <Download size={14} /> Download JSON
          </button>
        </div>
      </div>
    </div>
  );
}
