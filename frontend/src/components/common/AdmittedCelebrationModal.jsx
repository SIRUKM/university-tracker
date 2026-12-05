import { useEffect } from 'react';
import {
  X,
  Sparkles,
  Check,
  ExternalLink,
  Landmark,
  Home,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
} from 'lucide-react';
import { PARTNER_LINKS } from '../../config/affiliateLinks';

export default function AdmittedCelebrationModal({
  isOpen,
  onClose,
  app,
  hasHigherPriorityPending = false,
  onOpenJourney,
  onOpenDeals,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !app) return null;

  const expatrio = PARTNER_LINKS.blockedAccounts[0];
  const fintiba = PARTNER_LINKS.blockedAccounts[1];
  const amber = PARTNER_LINKS.housing[0];

  const handleGoToPhase = (phaseId) => {
    onClose();
    onOpenJourney?.(phaseId);
  };

  const handleGoToDeals = () => {
    onClose();
    onOpenDeals?.();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs animate-fadeIn overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-gray-100 relative space-y-5 my-8 text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-black p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
          title="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Celebration Header */}
        <div className="text-center space-y-2 pt-1">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-bold px-3.5 py-1 rounded-full">
            <Sparkles className="h-3.5 w-3.5 text-emerald-700" />
            <span>Admitted! Herzlichen Glückwunsch! 🎉</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
            You&apos;re Going to Germany! 🇩🇪
          </h2>

          <p className="text-xs sm:text-sm text-gray-600 max-w-lg mx-auto leading-relaxed">
            Congratulations on your admission offer for{' '}
            <strong className="text-gray-900">{app.course || "Master's Program"}</strong> at{' '}
            <strong className="text-gray-900">{app.universityName}</strong>!
          </p>
        </div>

        {/* Priority-Aware Guidance Callout */}
        {hasHigherPriorityPending ? (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 sm:p-4 flex items-start space-x-3 text-xs sm:text-sm text-amber-950">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-0.5 leading-relaxed">
              <div className="font-bold">
                Wait before locking in — higher-priority applications are still pending
              </div>
              <p className="text-xs text-amber-900/90">
                This admit is marked <strong>Priority {app.priority}</strong>. Check the acceptance/enrollment
                deadline on your admission letter before declining or confirming, while starting your Blocked Account &amp; VFS prep in parallel.
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-3.5 sm:p-4 flex items-start space-x-3 text-xs sm:text-sm text-emerald-950">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
            <div className="space-y-0.5 leading-relaxed">
              <div className="font-bold">Recommended Action Plan (First 7 Days)</div>
              <p className="text-xs text-emerald-900/90">
                Accept your study seat before the deadline, initiate your mandatory <strong>€11,904 Blocked Account</strong>,
                join the VFS Student Visa waitlist, and shortlist student housing early.
              </p>
            </div>
          </div>
        )}

        {/* Next Essential Actions Grid */}
        <div className="space-y-3 bg-gray-50/80 border border-gray-200/90 rounded-2xl p-4 sm:p-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 flex items-center space-x-1.5">
            <Check className="h-4 w-4 text-emerald-600" />
            <span>Immediate Suggested Actions</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {/* Step 1: Offer Acceptance & Enrollment */}
            <div className="p-3.5 bg-white border border-gray-200 rounded-xl flex flex-col justify-between space-y-2 shadow-2xs">
              <div className="space-y-1">
                <div className="flex items-center space-x-1.5 font-bold text-gray-900">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>1. Accept Seat &amp; Download Admit PDF</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Download your official <em>Zulassungsbescheid</em> and confirm the enrollment deadline on the portal.
                </p>
              </div>
              {app.courseLink ? (
                <a
                  href={app.courseLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 text-xs font-bold text-gray-900 hover:underline pt-0.5"
                >
                  <span>Open University Portal</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleGoToPhase('p4')}
                  className="inline-flex items-center space-x-1 text-xs font-bold text-gray-900 hover:underline pt-0.5 cursor-pointer text-left"
                >
                  <span>Open Post-Admit Roadmap</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              )}
            </div>

            {/* Step 2: Blocked Account (Expatrio) */}
            <div className="p-3.5 bg-white border border-gray-200 rounded-xl flex flex-col justify-between space-y-2 shadow-2xs">
              <div className="space-y-1">
                <div className="flex items-center space-x-1.5 font-bold text-gray-900">
                  <Landmark className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>2. Blocked Account — Expatrio</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Mandatory €11,904 visa deposit bundled with TK public health &amp; free incoming travel insurance.
                </p>
              </div>
              {expatrio && (
                <a
                  href={expatrio.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-700 hover:text-emerald-900 hover:underline pt-0.5"
                >
                  <span>Open Expatrio Value Package</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>

            {/* Step 3: Blocked Account (Fintiba) */}
            <div className="p-3.5 bg-white border border-gray-200 rounded-xl flex flex-col justify-between space-y-2 shadow-2xs">
              <div className="space-y-1">
                <div className="flex items-center space-x-1.5 font-bold text-gray-900">
                  <Landmark className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                  <span>3. Alternative — Fintiba Plus</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Instant Sutor Bank visa confirmation. Use link below or enter voucher code{' '}
                  <strong className="text-gray-900">unitracker</strong>.
                </p>
              </div>
              {fintiba && (
                <a
                  href={fintiba.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 text-xs font-bold text-blue-700 hover:text-blue-900 hover:underline pt-0.5"
                >
                  <span>Open Fintiba (Code: unitracker)</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>

            {/* Step 4: VFS Visa + Student Housing */}
            <div className="p-3.5 bg-white border border-gray-200 rounded-xl flex flex-col justify-between space-y-2 shadow-2xs">
              <div className="space-y-1">
                <div className="flex items-center space-x-1.5 font-bold text-gray-900">
                  <Home className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                  <span>4. Early Housing &amp; VFS Visa Slot</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Book your VFS Type D slot early and shortlist <em>Anmeldung</em>-eligible student rooms before peak intake.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-0.5">
                {amber && (
                  <a
                    href={amber.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-xs font-bold text-amber-700 hover:text-amber-900 hover:underline"
                  >
                    <span>AmberStudent Housing</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                {onOpenJourney && (
                  <button
                    type="button"
                    onClick={() => handleGoToPhase('p5')}
                    className="inline-flex items-center space-x-1 text-xs font-bold text-gray-800 hover:underline cursor-pointer"
                  >
                    <ShieldCheck className="h-3 w-3 text-gray-700" />
                    <span>VFS Checklist</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer CTAs */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          {onOpenJourney && (
            <button
              type="button"
              onClick={() => handleGoToPhase('p4')}
              className="flex-1 inline-flex items-center justify-center space-x-2 bg-black hover:bg-gray-800 text-white font-semibold py-3 px-4 rounded-xl text-xs sm:text-sm transition-colors cursor-pointer"
            >
              <span>Start Phase 4: Blocked Account &amp; Visa Guide</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
          {onOpenDeals && (
            <button
              type="button"
              onClick={handleGoToDeals}
              className="px-4 py-3 border border-gray-200 hover:border-gray-300 bg-gray-50 hover:bg-gray-100 text-gray-800 font-semibold rounded-xl text-xs sm:text-sm transition-colors cursor-pointer"
            >
              All Student Resources
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-3 border border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-semibold rounded-xl text-xs sm:text-sm transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
