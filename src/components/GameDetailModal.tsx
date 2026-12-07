import {
  AlertTriangle,
  Ban,
  CheckCircle2,
  Download,
  ExternalLink,
  HardDrive,
  Loader2,
  Star,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { TranslationBundle } from '../i18n/translations';
import {
  fetchModDetailsById,
  getSafeHttpUrl,
  isInstallerPackageUrl,
  recordModDownloadAndRefreshCount,
} from '../services/modsService';
import { ModDetailItem, ModListItem } from '../types/game';
import { GameCoverArt } from './GameCoverArt';

interface GameDetailModalProps {
  game: ModListItem | null;
  t: TranslationBundle;
  onClose: () => void;
  onDownloadCountUpdated: (modId: string, newCount: number) => void;
}

interface PendingDownloadTarget {
  label: string;
  url: string;
}

const COUNTDOWN_TOTAL_MS = 7000;

export function GameDetailModal({
  game,
  t,
  onClose,
  onDownloadCountUpdated,
}: GameDetailModalProps) {
  const [detail, setDetail] = useState<ModDetailItem | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);

  const [pendingDownload, setPendingDownload] = useState<PendingDownloadTarget | null>(null);
  const [remainingMs, setRemainingMs] = useState(COUNTDOWN_TOTAL_MS);
  const [isFinalizingDownload, setIsFinalizingDownload] = useState(false);
  const [downloadFeedback, setDownloadFeedback] = useState<string | null>(null);
  const [rpcLimitation, setRpcLimitation] = useState<string | null>(null);

  const hiddenLinkRef = useRef<HTMLAnchorElement | null>(null);

  const loadFullDetails = useCallback(async (target: ModListItem) => {
    if (target.isSampleFallback) {
      setDetail(target as ModDetailItem);
      setLoadingDetail(false);
      setDetailError(null);
      return;
    }

    setLoadingDetail(true);
    setDetailError(null);
    try {
      const fullRow = await fetchModDetailsById(target.id);
      setDetail(fullRow);
    } catch (err) {
      setDetailError(err instanceof Error ? err.message : t.modal.detailsError);
    } finally {
      setLoadingDetail(false);
    }
  }, [t.modal.detailsError]);

  useEffect(() => {
    if (!game) {
      setDetail(null);
      setPendingDownload(null);
      setRemainingMs(COUNTDOWN_TOTAL_MS);
      setDownloadFeedback(null);
      setRpcLimitation(null);
      return;
    }

    setDetail(game as ModDetailItem);
    setPendingDownload(null);
    setRemainingMs(COUNTDOWN_TOTAL_MS);
    setDownloadFeedback(null);
    setRpcLimitation(null);
    loadFullDetails(game);
  }, [game, loadFullDetails]);

  useEffect(() => {
    if (!game) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [game, onClose]);

  const executeFinalDownload = useCallback(
    async (target: PendingDownloadTarget, modId: string, isSample?: boolean) => {
      setIsFinalizingDownload(true);
      try {
        if (!isSample) {
          const result = await recordModDownloadAndRefreshCount(modId);
          if (result.rpcLimitation) {
            setRpcLimitation(result.rpcLimitation);
          }
          if (typeof result.downloadCount === 'number') {
            setDetail((prev) =>
              prev && prev.id === modId
                ? { ...prev, download_count: result.downloadCount }
                : prev
            );
            onDownloadCountUpdated(modId, result.downloadCount);
          }
        }
        setDownloadFeedback(t.modal.countdownStarted);
        if (hiddenLinkRef.current) {
          hiddenLinkRef.current.href = target.url;
          hiddenLinkRef.current.click();
        }
      } finally {
        setIsFinalizingDownload(false);
        setPendingDownload(null);
        setRemainingMs(COUNTDOWN_TOTAL_MS);
      }
    },
    [onDownloadCountUpdated, t.modal.countdownStarted]
  );

  useEffect(() => {
    if (!pendingDownload || !detail) return;

    const startedAt = Date.now();
    setRemainingMs(COUNTDOWN_TOTAL_MS);

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const nextRemaining = Math.max(0, COUNTDOWN_TOTAL_MS - elapsed);
      setRemainingMs(nextRemaining);

      if (nextRemaining <= 0) {
        window.clearInterval(interval);
        executeFinalDownload(pendingDownload, detail.id, detail.isSampleFallback);
      }
    }, 100);

    return () => window.clearInterval(interval);
  }, [pendingDownload, detail, executeFinalDownload]);

  const downloadLinks = useMemo(() => {
    if (!detail) {
      return {
        primaryUrl: null as string | null,
        extraFiles: [] as { label: string; size?: string; url: string }[],
        driveUrl: null as string | null,
        megaUrl: null as string | null,
        hasAnyDownload: false,
        requiresSpecialInstaller: false,
      };
    }

    const rawPrimary =
      detail.download_type === 'storage' ? detail.file_url : detail.external_url;
    const primaryUrl = getSafeHttpUrl(rawPrimary);

    const extraFiles: { label: string; size: string | undefined; url: string }[] = Array.isArray(detail.download_files)
      ? detail.download_files
          .map((item, idx) => {
            const safeUrl = getSafeHttpUrl(item?.url);
            if (!safeUrl) return null;
            return {
              label: item?.label?.trim() || `${t.modal.extraFilesTitle} ${idx + 1}`,
              size: item?.size?.trim() || undefined,
              url: safeUrl,
            };
          })
          .filter(
            (entry): entry is { label: string; size: string | undefined; url: string } =>
              entry !== null
          )
      : [];

    const driveUrl = getSafeHttpUrl(detail.link_drive);
    const megaUrl = getSafeHttpUrl(detail.link_mega);

    const allCandidateUrls = [
      primaryUrl,
      ...extraFiles.map((f) => f.url),
      driveUrl,
      megaUrl,
    ].filter((u): u is string => Boolean(u));

    const requiresSpecialInstaller = allCandidateUrls.some((url) =>
      isInstallerPackageUrl(url)
    );

    return {
      primaryUrl,
      extraFiles,
      driveUrl,
      megaUrl,
      hasAnyDownload: allCandidateUrls.length > 0,
      requiresSpecialInstaller,
    };
  }, [detail, t.modal.extraFilesTitle]);

  const safeScreenshots = useMemo(() => {
    if (!detail || !Array.isArray(detail.screenshots)) return [];
    return detail.screenshots
      .map((s) => getSafeHttpUrl(s))
      .filter((u): u is string => Boolean(u));
  }, [detail]);

  const safeYoutubeUrl = detail ? getSafeHttpUrl(detail.youtube_url) : null;

  if (!game) return null;

  const active = detail ?? (game as ModDetailItem);
  const progressPercent = Math.min(
    100,
    Math.max(0, ((COUNTDOWN_TOTAL_MS - remainingMs) / COUNTDOWN_TOTAL_MS) * 100)
  );

  const startCountdown = (label: string, url: string) => {
    setDownloadFeedback(null);
    setRpcLimitation(null);
    setPendingDownload({ label, url });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-modal-title"
      onClick={onClose}
    >
      {/* Hidden same-tab anchor for post-countdown download */}
      <a
        ref={hiddenLinkRef}
        href="#download"
        rel="noreferrer"
        className="hidden"
        aria-hidden="true"
      >
        download
      </a>

      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0D1017] p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#9CA3AF]">
              {active.categories?.name && <span>{active.categories.name}</span>}
              {active.genre && (
                <>
                  {active.categories?.name && <span aria-hidden="true">·</span>}
                  <span className="capitalize text-[#D1D5DB]">{active.genre}</span>
                </>
              )}
              {active.isSampleFallback && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#F12B3F]">{t.card.sampleTag}</span>
                </>
              )}
            </div>
            <h2
              id="game-modal-title"
              className="mt-1.5 text-xl font-bold text-white sm:text-2xl"
            >
              {active.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal.close}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-[#121722] text-[#D1D5DB] transition-colors hover:border-white/25 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.08]">
          <GameCoverArt
            title={active.title}
            genre={active.genre}
            imageUrl={active.image_url}
            fallbackAccent={active.is_featured ? 'red' : 'blue'}
            aspectClass="aspect-[16/9]"
          />
        </div>

        {loadingDetail && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#080A0F] px-4 py-3 text-xs text-[#9CA3AF]">
            <Loader2 className="h-4 w-4 animate-spin text-[#1769FF]" aria-hidden="true" />
            <span>{t.modal.loadingDetails}</span>
          </div>
        )}

        {detailError && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#F12B3F]/40 bg-[#F12B3F]/[0.08] px-4 py-3 text-xs text-white">
            <span>{detailError}</span>
            <button
              type="button"
              onClick={() => loadFullDetails(game)}
              className="cursor-pointer rounded-lg bg-[#F12B3F] px-3 py-1.5 font-semibold text-white hover:opacity-90"
            >
              {t.modal.retryDetails}
            </button>
          </div>
        )}

        {(active.description || active.short_desc) && (
          <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[#D1D5DB]">
            {active.description || active.short_desc}
          </p>
        )}

        {/* Real Specifications Grid */}
        <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-white/[0.08] bg-[#080A0F] p-4 sm:grid-cols-3">
          {active.game_version && (
            <div>
              <dt className="text-xs text-[#9CA3AF]">{t.modal.versionLabel}</dt>
              <dd className="mt-0.5 text-sm font-medium text-white tabular-nums">
                {active.game_version}
              </dd>
            </div>
          )}
          {active.file_size && (
            <div>
              <dt className="text-xs text-[#9CA3AF]">{t.modal.fileSizeLabel}</dt>
              <dd className="mt-0.5 text-sm font-medium text-white tabular-nums">
                {active.file_size}
              </dd>
            </div>
          )}
          {active.ram_req && (
            <div>
              <dt className="text-xs text-[#9CA3AF]">{t.modal.ramLabel}</dt>
              <dd className="mt-0.5 text-sm font-medium text-white tabular-nums">
                {active.ram_req}
              </dd>
            </div>
          )}
          {active.gpu_compat && (
            <div>
              <dt className="text-xs text-[#9CA3AF]">{t.modal.gpuLabel}</dt>
              <dd className="mt-0.5 truncate text-sm font-medium text-white">
                {active.gpu_compat}
              </dd>
            </div>
          )}
          {typeof active.is_online === 'boolean' && (
            <div>
              <dt className="text-xs text-[#9CA3AF]">{t.modal.modeLabel}</dt>
              <dd className="mt-0.5 text-sm font-medium text-white">
                {active.is_online ? t.card.onlineLabel : t.card.offlineLabel}
              </dd>
            </div>
          )}
          <div>
            <dt className="text-xs text-[#9CA3AF]">{t.modal.downloadsLabel}</dt>
            <dd className="mt-0.5 text-sm font-medium text-white tabular-nums">
              {(active.download_count ?? 0).toLocaleString()}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#9CA3AF]">{t.modal.ratingLabel}</dt>
            <dd className="mt-0.5 flex items-center gap-1 text-sm font-medium text-white tabular-nums">
              {typeof active.rating_avg === 'number' && active.rating_avg > 0 ? (
                <>
                  <Star className="h-3.5 w-3.5 fill-[#1769FF] text-[#1769FF]" aria-hidden="true" />
                  <span>{active.rating_avg.toFixed(2)}</span>
                  {typeof active.rating_count === 'number' && active.rating_count > 0 && (
                    <span className="text-xs text-[#9CA3AF]">
                      ({active.rating_count})
                    </span>
                  )}
                </>
              ) : (
                <span className="text-[#9CA3AF]">{t.card.ratingUnavailable}</span>
              )}
            </dd>
          </div>
          {active.created_at && (
            <div>
              <dt className="text-xs text-[#9CA3AF]">{t.modal.addedDateLabel}</dt>
              <dd className="mt-0.5 text-sm font-medium text-white tabular-nums">
                {active.created_at.slice(0, 10)}
              </dd>
            </div>
          )}
        </dl>

        {/* Screenshots Gallery */}
        {safeScreenshots.length > 0 && (
          <div className="mt-5">
            <h3 className="text-xs font-semibold text-white">
              {t.modal.screenshotsTitle}
            </h3>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {safeScreenshots.slice(0, 6).map((shotUrl, index) => (
                <div
                  key={shotUrl}
                  className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#080A0F]"
                >
                  <img
                    src={shotUrl}
                    alt={`${active.title} screenshot ${index + 1}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="aspect-video h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {safeYoutubeUrl && (
          <div className="mt-4">
            <a
              href={safeYoutubeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#1769FF] hover:underline"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.modal.videoTrailer}</span>
            </a>
          </div>
        )}

        {active.isSampleFallback && (
          <div className="mt-4 rounded-xl border border-[#F12B3F]/35 bg-[#F12B3F]/[0.08] p-4">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#F12B3F]" aria-hidden="true" />
              <div>
                <h3 className="text-xs font-semibold text-white">
                  {t.modal.sampleNoticeTitle}
                </h3>
                <p className="mt-1 text-xs text-[#D1D5DB]">
                  {t.modal.sampleNoticeBody}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Download Section */}
        <div className="mt-6 border-t border-white/[0.08] pt-5">
          <h3 className="text-sm font-semibold text-white">
            {t.modal.downloadSectionTitle}
          </h3>

          {/* Special Installer Warning for .xapk / .apks */}
          {downloadLinks.requiresSpecialInstaller && (
            <div className="mt-3 rounded-xl border border-[#F12B3F]/40 bg-[#F12B3F]/[0.08] p-3.5">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#F12B3F]" aria-hidden="true" />
                <div>
                  <h4 className="text-xs font-semibold text-white">
                    {t.modal.installerWarningTitle}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#D1D5DB]">
                    {t.modal.installerWarningBody}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 7-Second Countdown & Progress Bar */}
          {pendingDownload && (
            <div className="mt-4 rounded-2xl border border-[#1769FF]/50 bg-[#080A0F] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">
                    {t.modal.countdownTitle} {pendingDownload.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#9CA3AF] tabular-nums">
                    {(remainingMs / 1000).toFixed(1)}
                    {t.modal.countdownSeconds}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={isFinalizingDownload}
                  onClick={() => setPendingDownload(null)}
                  className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#F12B3F]/60 bg-[#121722] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#F12B3F]"
                >
                  {t.modal.countdownCancel}
                </button>
              </div>

              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#121722]">
                <div
                  className="h-full bg-[#1769FF] transition-[width] duration-100 ease-linear"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          )}

          {downloadFeedback && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#1769FF]/35 bg-[#1769FF]/[0.08] px-3.5 py-2.5 text-xs text-white">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1769FF]" aria-hidden="true" />
              <span>{downloadFeedback}</span>
            </div>
          )}

          {rpcLimitation && (
            <div className="mt-3 rounded-xl border border-[#F12B3F]/35 bg-[#F12B3F]/[0.08] px-3.5 py-2.5 text-xs text-[#D1D5DB]">
              {rpcLimitation}
            </div>
          )}

          {downloadLinks.hasAnyDownload ? (
            <div className="mt-4 space-y-4">
              {/* Primary Download Button */}
              {downloadLinks.primaryUrl && (
                <div>
                  <button
                    type="button"
                    disabled={Boolean(pendingDownload) || isFinalizingDownload}
                    onClick={() =>
                      startCountdown(
                        active.download_type === 'storage'
                          ? t.modal.storageDownloadLabel
                          : t.modal.externalDownloadLabel,
                        downloadLinks.primaryUrl!
                      )
                    }
                    className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1769FF] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2E78FF] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {t.modal.primaryDownload}
                      {active.file_size ? ` (${active.file_size})` : ''}
                    </span>
                  </button>
                </div>
              )}

              {/* Extra Files from download_files JSONB */}
              {downloadLinks.extraFiles.length > 0 && (
                <div>
                  <h4 className="text-xs font-medium text-[#9CA3AF]">
                    {t.modal.extraFilesTitle}
                  </h4>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {downloadLinks.extraFiles.map((file) => (
                      <button
                        key={`${file.label}-${file.url}`}
                        type="button"
                        disabled={Boolean(pendingDownload) || isFinalizingDownload}
                        onClick={() => startCountdown(file.label, file.url)}
                        className="inline-flex min-h-[42px] cursor-pointer items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#121722] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#1769FF] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <span className="flex min-w-0 items-center gap-2 truncate">
                          <HardDrive className="h-3.5 w-3.5 shrink-0 text-[#1769FF]" aria-hidden="true" />
                          <span className="truncate">{file.label}</span>
                        </span>
                        {file.size && (
                          <span className="shrink-0 text-[#9CA3AF] tabular-nums">
                            {file.size}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Mirrors (Drive / Mega shown only when present) */}
              {(downloadLinks.driveUrl || downloadLinks.megaUrl) && (
                <div>
                  <h4 className="text-xs font-medium text-[#9CA3AF]">
                    {t.modal.mirrorsTitle}
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-2.5">
                    {downloadLinks.driveUrl && (
                      <button
                        type="button"
                        disabled={Boolean(pendingDownload) || isFinalizingDownload}
                        onClick={() =>
                          startCountdown(t.modal.driveMirror, downloadLinks.driveUrl!)
                        }
                        className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-[#080A0F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#1769FF] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Download className="h-3.5 w-3.5 text-[#1769FF]" aria-hidden="true" />
                        <span>{t.modal.driveMirror}</span>
                      </button>
                    )}

                    {downloadLinks.megaUrl && (
                      <button
                        type="button"
                        disabled={Boolean(pendingDownload) || isFinalizingDownload}
                        onClick={() =>
                          startCountdown(t.modal.megaMirror, downloadLinks.megaUrl!)
                        }
                        className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-[#080A0F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#F12B3F] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <Download className="h-3.5 w-3.5 text-[#F12B3F]" aria-hidden="true" />
                        <span>{t.modal.megaMirror}</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#080A0F] px-4 py-3 text-xs font-medium text-[#9CA3AF]">
              <Ban className="h-4 w-4 shrink-0 text-[#F12B3F]" aria-hidden="true" />
              <span>{t.modal.downloadUnavailable}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
