import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { PageRoute } from '../../types';
import { BorrowerSidebar } from './BorrowerSidebar';

const BORROWER_ROUTE_TITLES: Partial<Record<PageRoute, string>> = {
  'welcome-onboarding': 'Borrower Onboarding Checklist',
  'borrower-dashboard': 'Borrower Overview',
  'profile-wizard': 'Complete Profile',
  'identity-kyc': 'Digital KYC',
  'loan-apply': 'Apply for Loan',
  'borrower-applications': 'My Loan Applications',
  'ai-risk': 'AI Credit Risk Results',
  'borrower-documents': 'My Loan Documents',
  'borrower-signature': 'My Digital Signature',
  'borrower-biometrics': 'Biometric Authentication',
  repay: 'Loan Repayment',
  'borrower-payment-history': 'Payment History',
  'borrower-receipts': 'Payment Receipts',
  'borrower-notifications': 'Notifications',
  blockchain: 'Blockchain Transaction History',
  profile: 'Profile & Settings',
};

export function BorrowerLayout({ children }: { children: React.ReactNode }) {
  const { user, activeRoute, navigate, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!user) return <>{children}</>;

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <aside className="hidden lg:flex lg:w-64 lg:flex-col shrink-0 border-r border-slate-800">
        <BorrowerSidebar
          user={user}
          activeRoute={activeRoute}
          onNavigate={(route) => navigate(route)}
          onSignOut={() => void logout()}
          onBrandClick={() => navigate('borrower-dashboard')}
        />
      </aside>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-950/60" onClick={() => setMobileMenuOpen(false)} />
          <aside className="relative w-72 max-w-[85vw] flex flex-col z-10">
            <div className="absolute right-2 top-3 z-20">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation"
                className="p-2 text-slate-300 hover:text-white rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <BorrowerSidebar
              user={user}
              activeRoute={activeRoute}
              onNavigate={(route) => navigate(route)}
              onSignOut={() => void logout()}
              onBrandClick={() => {
                navigate('borrower-dashboard');
                setMobileMenuOpen(false);
              }}
              onCloseMobile={() => setMobileMenuOpen(false)}
            />
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:text-slate-900 rounded-md"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm text-slate-500 min-w-0">
              <span className="hidden sm:inline whitespace-nowrap">FinTrust Borrower Portal</span>
              <span className="hidden sm:inline" aria-hidden="true">/</span>
              <h1 className="font-display font-semibold text-slate-900 truncate">
                {BORROWER_ROUTE_TITLES[activeRoute] || 'Borrower Overview'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden md:inline text-xs font-mono text-slate-500 truncate max-w-[220px]">
              {user.did}
            </span>
            {user.profileStatus !== 'COMPLETED' && activeRoute !== 'profile-wizard' && (
              <button
                type="button"
                onClick={() => navigate('profile-wizard')}
                className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Complete Profile
              </button>
            )}
            {user.profileStatus === 'COMPLETED' && activeRoute !== 'loan-apply' && (
              <button
                type="button"
                onClick={() => navigate('loan-apply')}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Apply for Loan
              </button>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-[1360px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
