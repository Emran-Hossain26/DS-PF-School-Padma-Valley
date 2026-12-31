import React from 'react';
import { Megaphone, Sun, Moon, Globe } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';
import { Notice } from '../../types/school';

interface AnnouncementTickerProps {
  onSelectNotice: (notice: Notice) => void;
}

export const AnnouncementTicker: React.FC<AnnouncementTickerProps> = ({ onSelectNotice }) => {
  const { data } = useSchoolStore();
  const { theme, toggleTheme, lang, setLang, t } = usePreferences();
  const urgentNotices = data.notices.filter((n) => n.urgent);

  const items: Array<{ key: string; label: string; notice?: Notice }> = [
    ...(data.info.customTickerNote
      ? [{
          key: 'custom',
          label: lang === 'bn' && data.info.customTickerNoteBn
            ? data.info.customTickerNoteBn
            : data.info.customTickerNote,
        }]
      : []),
    ...urgentNotices.map((n) => ({
      key: n.id,
      label: lang === 'bn' && n.titleBn ? n.titleBn : n.title,
      notice: n,
    })),
  ];

  const renderGroup = (suffix: string) =>
    items.map((item) => (
      <span key={`${item.key}-${suffix}`} className="inline-flex items-center shrink-0">
        {item.notice ? (
          <button
            type="button"
            onClick={() => onSelectNotice(item.notice!)}
            className="text-xs sm:text-[13px] font-medium text-white/90 hover:text-[#F59E0B] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:underline"
          >
            {item.label}
          </button>
        ) : (
          <span className="text-xs sm:text-[13px] font-medium text-white/90 whitespace-nowrap">
            {item.label}
          </span>
        )}
        <span className="mx-5 text-[#F59E0B]/70 select-none" aria-hidden="true">
          |
        </span>
      </span>
    ));

  return (
    <div className="bg-[#091A2E] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center h-9 overflow-hidden">
        <div className="flex items-center gap-1.5 bg-[#F59E0B] text-[#091A2E] px-3 h-full shrink-0 z-10 font-semibold text-xs tracking-wide whitespace-nowrap">
          <Megaphone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{t('Updates', 'আপডেট')}</span>
        </div>

        <div className="flex-1 overflow-hidden relative min-w-0">
          {items.length > 0 && (
            <div className="animate-ticker py-1.5 pl-4">
              <div className="flex items-center">{renderGroup('a')}</div>
              <div className="flex items-center" aria-hidden="true">
                {renderGroup('b')}
              </div>
            </div>
          )}
        </div>

        {/* Utility controls: Language (EN/বাং) + Theme Mode */}
        <div className="flex items-center gap-1.5 px-2.5 sm:px-3.5 h-full shrink-0 z-10 bg-[#091A2E] border-l border-white/10">
          <div
            className="inline-flex items-center rounded bg-white/10 p-0.5"
            role="group"
            aria-label="Language switch"
          >
            <Globe className="w-3 h-3 text-slate-300 mx-1 hidden sm:block" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-1.5 py-0.5 text-[11px] font-semibold rounded transition-colors whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-[#10B981] text-[#091A2E]'
                  : 'text-slate-300 hover:text-white'
              }`}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('bn')}
              className={`px-1.5 py-0.5 text-[11px] font-semibold rounded transition-colors whitespace-nowrap ${
                lang === 'bn'
                  ? 'bg-[#10B981] text-[#091A2E]'
                  : 'text-slate-300 hover:text-white'
              }`}
              aria-pressed={lang === 'bn'}
            >
              বাংলা
            </button>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center justify-center w-6 h-6 rounded bg-white/10 hover:bg-white/20 text-slate-200 hover:text-[#F59E0B] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
