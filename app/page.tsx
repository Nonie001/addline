export default function Home() {
  const lineUrl = "https://line.me/R/ti/p/@423ggjvo";
  const lineId = "@423ggjvo";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#06C755] via-[#00B548] to-[#008C3A] px-4">
      {/* Card */}
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-br from-[#06C755] to-[#00A347] px-8 py-10 flex flex-col items-center gap-4">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-lg">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-14 h-14">
              <path d="M24 4C13 4 4 12.1 4 22.2c0 9.1 8.1 16.7 19 18.5.7.2 1.7.5 1.9 1.2.2.6.1 1.6.1 1.6s-.3 1.6-.3 2c-.1.6-.5 2.3 2 1.2 2.5-1.1 13.4-7.9 18.3-13.5C48.5 29.7 44 26.2 44 22.2 44 12.1 35 4 24 4z" fill="#06C755"/>
              <path d="M37.5 27.3h-6.2a.4.4 0 0 1-.4-.4v-9.6c0-.2.2-.4.4-.4h6.2c.2 0 .4.2.4.4v1.6c0 .2-.2.4-.4.4h-4.2v1.5h4.2c.2 0 .4.2.4.4v1.6c0 .2-.2.4-.4.4h-4.2V25h4.2c.2 0 .4.2.4.4v1.5c0 .3-.2.4-.4.4zM19.3 27.3a.4.4 0 0 1-.4-.4v-9.6c0-.2.2-.4.4-.4H21c.2 0 .4.2.4.4v7.6h4.1c.2 0 .4.2.4.4v1.6c0 .2-.2.4-.4.4h-6.2zM16.8 17.3H15c-.2 0-.4.2-.4.4v9.6c0 .2.2.4.4.4h1.8c.2 0 .4-.2.4-.4v-9.6c0-.2-.2-.4-.4-.4zM12.9 27.3H6.7a.4.4 0 0 1-.4-.4v-9.6c0-.2.2-.4.4-.4h1.8c.2 0 .4.2.4.4v7.6h4.1c.2 0 .4.2.4.4v1.6c0 .2-.2.4-.4.4z" fill="white"/>
            </svg>
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-white tracking-wide">เลขาคิม</h1>
            <p className="text-green-100 text-sm mt-1">{lineId}</p>
          </div>
        </div>

        {/* Body */}
        <div className="px-8 py-8 flex flex-col items-center gap-6">
          <p className="text-center text-zinc-600 text-base leading-relaxed">
            เพิ่มเพื่อนกับเลขาคิมได้เลย!<br />
            <span className="text-zinc-400 text-sm">พร้อมให้บริการ 24 ชั่วโมง</span>
          </p>

          {/* Add Friend Button */}
          <a
            href={lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-3 bg-[#06C755] hover:bg-[#00B548] active:bg-[#00A347] text-white font-bold text-lg py-4 rounded-2xl shadow-md transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
          >
            <svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
              <path d="M12 2C6.48 2 2 6.03 2 11.1c0 4.55 4.05 8.35 9.5 9.25.35.08.83.25.95.58.1.3.07.78.07.78s-.13.8-.16 1c-.05.3-.23 1.17 1.02.64 1.25-.54 6.72-3.96 9.16-6.78C24.15 14.85 22 13.1 22 11.1 22 6.03 17.52 2 12 2z"/>
            </svg>
            เพิ่มเพื่อน LINE
          </a>

          {/* Divider */}
          <div className="w-full flex items-center gap-3">
            <div className="flex-1 h-px bg-zinc-100" />
            <span className="text-zinc-300 text-xs">หรือ</span>
            <div className="flex-1 h-px bg-zinc-100" />
          </div>

          {/* Line ID copy */}
          <div className="w-full bg-zinc-50 rounded-xl px-4 py-3 flex items-center justify-between">
            <div>
              <p className="text-xs text-zinc-400 mb-0.5">LINE ID</p>
              <p className="text-zinc-700 font-semibold text-base">{lineId}</p>
            </div>
            <a
              href={lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#06C755] text-sm font-medium hover:underline"
            >
              เปิด LINE →
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 pb-6 text-center">
          <p className="text-xs text-zinc-300">
            กดปุ่มเพื่อเพิ่มเพื่อนผ่านแอป LINE
          </p>
        </div>
      </div>
    </div>
  );
}
