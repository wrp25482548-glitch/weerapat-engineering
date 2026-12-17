import Image from "next/image";
import { chatGPTSignInPath, chatGPTSignOutPath, getChatGPTUser } from "@/app/chatgpt-auth";
import { getCatalog } from "@/lib/catalog";
export const dynamic = "force-dynamic";
export default async function Home({searchParams}:{searchParams:Promise<{q?:string}>}) {
 const [user,catalog,query]=await Promise.all([getChatGPTUser(),getCatalog(),searchParams]);
 const q=(query.q||"").trim();
 const courses=catalog.filter((p:any)=>[p.title,p.subtitle,p.description].join(" ").toLowerCase().includes(q.toLowerCase()));
 return <main className="min-h-screen bg-slate-200 text-slate-900">
 <header className="bg-slate-950 text-white border-b border-slate-700"><div className="mx-auto max-w-7xl px-5 py-4 flex flex-wrap items-center justify-between gap-4">
 <a href="/" className="text-xl font-bold tracking-tight">Weerapat <span className="text-blue-300">Learning</span></a>
 <nav className="flex flex-wrap items-center gap-2 order-3 sm:order-none w-full sm:w-auto"><a href="/" aria-current="page" className="rounded-xl bg-slate-700 px-4 py-3 text-sm font-bold">▦ &nbsp; คอร์สเรียน</a><a href="/learn?view=mine" className="rounded-xl px-4 py-3 text-sm font-bold text-slate-300 hover:bg-slate-800">▷ &nbsp; การเรียนของฉัน</a></nav>
 {user?<details className="relative"><summary className="cursor-pointer rounded-xl border border-slate-600 px-4 py-2 text-sm">{user.displayName} ▾</summary><div className="absolute right-0 z-40 mt-2 grid min-w-40 gap-3 rounded-xl bg-slate-800 p-4 text-sm"><a href="/admin">หลังบ้าน</a><a href={chatGPTSignOutPath("/")} target="_top">ออกจากระบบ</a></div></details>:<a className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold" href={chatGPTSignInPath("/")} target="_top">เข้าสู่ระบบ</a>}
 </div></header>
 <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white"><div className="mx-auto max-w-7xl px-5 py-12 sm:py-16 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
 <div><p className="text-xs font-bold tracking-[.2em] text-blue-300">WEERAPAT LEARNING</p><h1 className="mt-3 text-3xl sm:text-5xl font-bold leading-tight">เรียนรู้ในแบบของคุณ</h1><p className="mt-4 text-slate-300">ค้นพบความรู้ใหม่ พัฒนาทักษะที่คุณสนใจ</p></div>
 <form action="/" className="flex w-full max-w-md gap-2 rounded-xl border border-slate-600 bg-slate-800 p-2"><input name="q" defaultValue={q} aria-label="ค้นหาคอร์สเรียน" placeholder="ค้นหาคอร์สเรียน..." className="min-w-0 flex-1 bg-transparent px-3 text-white outline-none placeholder:text-slate-400"/><button className="rounded-lg bg-blue-600 px-5 py-3 font-bold">ค้นหา</button></form></div></section>
 <section className="mx-auto max-w-7xl px-5 py-10"><div className="mb-6 flex items-center justify-between"><h2 className="text-2xl font-bold">คอร์สเรียนทั้งหมด</h2><span className="text-sm text-slate-600">{courses.length} คอร์ส</span></div>
 <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{courses.map((p:any)=><article key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm transition hover:shadow-lg"><div className="relative aspect-video bg-slate-100"><Image src={p.coverImage||"/covers/solidworks-design.png"} alt={p.title} fill className="object-cover" sizes="(max-width:640px) 100vw, 33vw"/></div>
 <div className="flex flex-1 flex-col p-5"><h3 className="text-xl font-bold">{p.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{p.subtitle||p.description}</p><div className="mt-auto pt-5 flex items-center justify-between text-sm"><span className="text-slate-500">{p.topics.length} Modules</span><strong className="text-blue-700">{Number(p.priceThb||0)===0?"ฟรี":`฿${Number(p.priceThb).toLocaleString("th-TH")}`}</strong></div><a href="/learn" className="mt-4 block rounded-xl bg-slate-900 px-4 py-3 text-center font-bold text-white hover:bg-blue-700">ดูคอร์สเรียน →</a></div></article>)}</div>
 {courses.length===0&&<p className="rounded-xl bg-white p-8 text-center text-slate-600">ไม่พบคอร์สเรียน <a href="/" className="text-blue-700">ดูทั้งหมด</a></p>}</section><footer className="mx-auto max-w-7xl border-t border-slate-300 px-5 py-6 text-sm text-slate-600">© 2026 Weerapat Learning</footer></main>;
}
