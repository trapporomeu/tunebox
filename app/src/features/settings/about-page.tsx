import type { CSSProperties, ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, GithubLogo as Github } from '@/kit/icons';
import { usePlatform } from '@/platform/context';
import { BrandSeal } from '@/shell/brand-mark';
import { LegalNoticesDialog } from './legal-notices-dialog';

function FadeIn({ delay = 0, children }: { delay?: number; children: ReactNode }) {
  return (
    <div
      className="animate-[fadeInUp_0.5s_ease_both]"
      style={{ animationDelay: `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

export function AboutPage() {
  const { t } = useTranslation();
  const platform = usePlatform();
  const [version, setVersion] = useState('');
  const [legalOpen, setLegalOpen] = useState(false);

  useEffect(() => {
    platform.metadata
      .getVersion()
      .then(setVersion)
      .catch(() => setVersion(''));
  }, [platform]);

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      <div className="max-w-md mx-auto h-full flex items-center">
        <div className="flex flex-col items-center text-center space-y-5">
          <FadeIn delay={0}>
            <BrandSeal label="Tunebox" className="size-20 drop-shadow-md" />
          </FadeIn>

          <FadeIn delay={80}>
            <div className="space-y-1.5">
              <h1 className="text-xl font-black tracking-tight">Tunebox</h1>
              <p className="text-xs text-muted-foreground/60 h-4">
                {version ? `v${version}` : '\u00A0'}
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={160}>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              {t('settings.about.tagline')}
            </p>
          </FadeIn>

          <FadeIn delay={240}>
            <div className="flex flex-col items-center gap-1 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <span>{t('settings.about.createdBy')}</span>
                <a
                  href="https://github.com/trapporomeu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  Romeu
                </a>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={320}>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a
                href="https://github.com/trapporomeu/tunebox"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-border/60 px-4 py-2 text-sm transition-colors hover:bg-muted/50"
              >
                <Github className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground/40 group-hover:text-muted-foreground transition-colors" />
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={480}>
            <p className="text-xs text-muted-foreground/40 pt-4">
              {t('settings.about.licenseNotice')}{' '}
              <button
                type="button"
                onClick={() => setLegalOpen(true)}
                className="underline hover:text-muted-foreground/60 transition-colors"
              >
                {t('settings.about.legal.open')}
              </button>
            </p>
            <p className="text-xs text-muted-foreground/40 pt-1">
              {t('settings.about.iconsBy')}{' '}
              <a
                href="https://icons8.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-muted-foreground/60 transition-colors"
              >
                Icons8
              </a>
            </p>
            <LegalNoticesDialog open={legalOpen} onOpenChange={setLegalOpen} />
          </FadeIn>
        </div>
      </div>
    </>
  );
}
