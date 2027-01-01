import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Smartphone,
  Terminal,
  X,
} from 'lucide-react';
import type { Language } from '../i18n';

interface AndroidInstallModalProps {
  isOpen: boolean;
  lang: Language;
  isInstallable: boolean;
  isInstalled: boolean;
  isIOS: boolean;
  onInstallPWA: () => Promise<boolean>;
  onClose: () => void;
}

const LOCAL_CMD =
  'npm install && npm run build && npx cap sync android && cd android && ./gradlew assembleDebug';

const COPY_BY_LANG: Partial<
  Record<
    Language,
    {
      title: string;
      subtitle: string;
      closeAria: string;
      pwaHeading: string;
      pwaInstallBtn: string;
      pwaInstalled: string;
      pwaHintAndroid: string;
      pwaHintIOS: string;
      apkHeading: string;
      apkStep1Title: string;
      apkStep1Body: string;
      apkStep2Title: string;
      apkStep2Body: string;
      apkPathLabel: string;
      copyBtn: string;
      copiedBtn: string;
      closeBtn: string;
    }
  >
> = {
  vi: {
    title: 'Xuất & cài đặt Android (APK)',
    subtitle: 'Dự án Capacitor Android và PWA đã được cấu hình sẵn',
    closeAria: 'Đóng hộp thoại Android',
    pwaHeading: 'Cài nhanh lên màn hình chính',
    pwaInstallBtn: 'Cài đặt ứng dụng ngay',
    pwaInstalled: 'Ứng dụng đã được cài đặt ở chế độ độc lập',
    pwaHintAndroid:
      'Mở liên kết ứng dụng trên Chrome Android, chọn menu ⋮ → "Cài đặt ứng dụng" / "Thêm vào màn hình chính" để dùng toàn màn hình như app gốc.',
    pwaHintIOS:
      'Trên Safari iPhone/iPad: nhấn nút Chia sẻ → chọn "Thêm vào MH chính".',
    apkHeading: 'Xuất tệp APK cài trực tiếp',
    apkStep1Title: 'Cách 1: Tự động qua GitHub Actions (không cần cài Android Studio)',
    apkStep1Body:
      'Đồng bộ mã nguồn lên GitHub. Workflow .github/workflows/build-apk.yml sẽ tự biên dịch và trả về artifact NSPanel-Toolbar-debug-apk.',
    apkStep2Title: 'Cách 2: Biên dịch trên máy tính (Android Studio / Gradle)',
    apkStep2Body:
      'Thư mục android/ đã được khởi tạo sẵn kèm icon. Chạy lệnh sau để tạo file APK:',
    apkPathLabel: 'Đường dẫn file đầu ra:',
    copyBtn: 'Sao chép lệnh',
    copiedBtn: 'Đã sao chép',
    closeBtn: 'Đóng',
  },
  en: {
    title: 'Android & APK Export',
    subtitle: 'Capacitor Android project and PWA are preconfigured',
    closeAria: 'Close Android dialog',
    pwaHeading: 'Quick install to home screen',
    pwaInstallBtn: 'Install app now',
    pwaInstalled: 'App is already installed in standalone mode',
    pwaHintAndroid:
      'Open this app in Chrome for Android, tap ⋮ → "Install app" / "Add to Home screen" to run it fullscreen.',
    pwaHintIOS:
      'In Safari on iPhone/iPad: tap Share → "Add to Home Screen".',
    apkHeading: 'Build a standalone APK file',
    apkStep1Title: 'Option 1: GitHub Actions (no Android Studio required)',
    apkStep1Body:
      'Sync this repo to GitHub. The .github/workflows/build-apk.yml workflow automatically compiles and uploads NSPanel-Toolbar-debug-apk.',
    apkStep2Title: 'Option 2: Build locally (Android Studio / Gradle)',
    apkStep2Body:
      'The android/ folder is pre-generated with custom icons. Run:',
    apkPathLabel: 'Output APK path:',
    copyBtn: 'Copy command',
    copiedBtn: 'Copied',
    closeBtn: 'Close',
  },
};

export function AndroidInstallModal({
  isOpen,
  lang,
  isInstallable,
  isInstalled,
  isIOS,
  onInstallPWA,
  onClose,
}: AndroidInstallModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const copy = COPY_BY_LANG[lang] ?? COPY_BY_LANG.en!;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(LOCAL_CMD);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted iframes
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="android-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-3xl border border-white/75 bg-white/94 text-slate-900 shadow-2xl backdrop-blur-xl dark:border-white/15 dark:bg-[#1c1e24]/95 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-900/10 px-5 py-4 dark:border-white/10">
          <div className="flex items-center gap-3">
            <img
              src="/pwa-192x192.png"
              alt="NSPanel Toolbar"
              className="h-11 w-11 rounded-2xl shadow-sm"
            />
            <div>
              <h2
                id="android-modal-title"
                className="text-base font-semibold tracking-tight"
              >
                {copy.title}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {copy.subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeAria}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-900/[0.07] hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        <div className="max-h-[70dvh] space-y-4 overflow-y-auto px-5 py-4 text-sm">
          {/* Quick PWA Install */}
          <div className="rounded-2xl border border-sky-500/25 bg-sky-50/75 p-4 dark:border-sky-400/20 dark:bg-sky-950/35">
            <div className="flex items-center gap-2 font-semibold text-sky-900 dark:text-sky-200">
              <Smartphone className="h-4 w-4 shrink-0" strokeWidth={2} />
              <span>{copy.pwaHeading}</span>
            </div>

            {isInstalled ? (
              <p className="mt-2 text-xs text-emerald-700 dark:text-emerald-300">
                {copy.pwaInstalled}
              </p>
            ) : isInstallable ? (
              <button
                type="button"
                onClick={async () => {
                  const accepted = await onInstallPWA();
                  if (accepted) onClose();
                }}
                className="mt-3 flex h-9 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-sky-700"
              >
                <Download className="h-4 w-4" strokeWidth={2} />
                <span>{copy.pwaInstallBtn}</span>
              </button>
            ) : (
              <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {isIOS ? copy.pwaHintIOS : copy.pwaHintAndroid}
              </p>
            )}
          </div>

          {/* Native APK Build Steps */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {copy.apkHeading}
            </h3>

            <div className="rounded-2xl border border-slate-900/10 bg-slate-50/80 p-3.5 dark:border-white/10 dark:bg-white/[0.04]">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                {copy.apkStep1Title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {copy.apkStep1Body}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-900/10 bg-slate-50/80 p-3.5 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                  <Terminal className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                  <span>{copy.apkStep2Title}</span>
                </p>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-slate-900/[0.06] px-2 text-[11px] font-medium text-slate-700 transition-colors hover:bg-slate-900/[0.12] dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/15"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" strokeWidth={2.2} />
                      <span>{copy.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" strokeWidth={2} />
                      <span>{copy.copyBtn}</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {copy.apkStep2Body}
              </p>
              <pre className="font-mono-tabular mt-2 overflow-x-auto rounded-xl bg-slate-900 px-3 py-2 text-[11px] leading-relaxed text-slate-100">
                {LOCAL_CMD}
              </pre>
              <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                {copy.apkPathLabel}{' '}
                <code className="font-mono-tabular rounded bg-slate-900/[0.06] px-1.5 py-0.5 text-slate-800 dark:bg-white/10 dark:text-slate-200">
                  android/app/build/outputs/apk/debug/app-debug.apk
                </code>
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-900/10 px-5 py-3 dark:border-white/10">
          <button
            type="button"
            onClick={onClose}
            className="h-8 cursor-pointer rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
          >
            {copy.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
