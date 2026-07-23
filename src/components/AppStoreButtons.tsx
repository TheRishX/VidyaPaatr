import { Apple, Play, QrCode } from 'lucide-react';

export function AppStoreButtons({ showQr = true }: { showQr?: boolean }) {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4">
      <div className="flex gap-4">
        <a href="#" className="flex items-center gap-3 bg-white text-slate-950 px-5 py-3 rounded-full hover:bg-slate-200 transition-colors">
          <Play className="w-6 h-6 fill-current" />
          <div className="text-left">
            <div className="text-[10px] leading-none font-semibold uppercase tracking-wider mb-1">Get it on</div>
            <div className="text-sm font-bold leading-none">Google Play</div>
          </div>
        </a>
        <a href="#" className="flex items-center gap-3 bg-white text-slate-950 px-5 py-3 rounded-full hover:bg-slate-200 transition-colors">
          <Apple className="w-6 h-6 fill-current" />
          <div className="text-left">
            <div className="text-[10px] leading-none font-semibold uppercase tracking-wider mb-1">Download on the</div>
            <div className="text-sm font-bold leading-none">App Store</div>
          </div>
        </a>
      </div>
      {showQr && (
        <div className="hidden lg:flex items-center gap-3 glass px-4 py-2 rounded-2xl">
          <div className="bg-white p-1 rounded-lg">
            <QrCode className="w-10 h-10 text-slate-950" />
          </div>
          <div className="text-left text-sm text-slate-300">
            Scan to<br/><span className="text-white font-semibold">Download</span>
          </div>
        </div>
      )}
    </div>
  );
}
