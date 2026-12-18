import React from 'react';
import {
  Activity,
  Bell,
  Blocks,
  CreditCard,
  FileCheck2,
  FileText,
  Fingerprint,
  History,
  LayoutDashboard,
  LogOut,
  PenTool,
  Receipt,
  Scale,
  ShieldCheck,
  UserCheck,
  UserCircle2,
  WalletCards,
} from 'lucide-react';
import { PageRoute, UserProfile } from '../../types';

export interface BorrowerNavItem {
  route: PageRoute;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const BORROWER_NAV_ITEMS: BorrowerNavItem[] = [
  { route: 'borrower-dashboard', label: 'Borrower Overview', icon: LayoutDashboard },
  { route: 'profile-wizard', label: 'Complete Profile', icon: UserCheck },
  { route: 'identity-kyc', label: 'Digital KYC', icon: ShieldCheck },
  { route: 'loan-apply', label: 'Apply for Loan', icon: FileText },
  { route: 'borrower-applications', label: 'My Loan Applications', icon: WalletCards },
  { route: 'ai-risk', label: 'AI Credit Risk Results', icon: Activity },
  { route: 'borrower-documents', label: 'My Loan Documents', icon: FileCheck2 },
  { route: 'borrower-signature', label: 'My Digital Signature', icon: PenTool },
  { route: 'borrower-biometrics', label: 'Biometric Authentication', icon: Fingerprint },
  { route: 'repay', label: 'Loan Repayment', icon: CreditCard },
  { route: 'borrower-payment-history', label: 'Payment History', icon: History },
  { route: 'borrower-receipts', label: 'Payment Receipts', icon: Receipt },
  { route: 'borrower-notifications', label: 'Notifications', icon: Bell },
  { route: 'blockchain', label: 'Blockchain Transaction History', icon: Blocks },
  { route: 'profile', label: 'Profile & Settings', icon: UserCircle2 },
];

interface BorrowerSidebarProps {
  user: UserProfile;
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onSignOut: () => void;
  onBrandClick: () => void;
  onCloseMobile?: () => void;
}

export function BorrowerSidebar({
  user,
  activeRoute,
  onNavigate,
  onSignOut,
  onBrandClick,
  onCloseMobile,
}: BorrowerSidebarProps) {
  return (
    <div className="flex flex-col h-full bg-[#0A1628] text-slate-100">
      <div className="h-16 px-6 flex items-center border-b border-slate-800/80 shrink-0">
        <button
          type="button"
          onClick={onBrandClick}
          className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
        >
          <Scale className="w-5 h-5 text-blue-400 shrink-0" />
          <div className="min-w-0">
            <span className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap block leading-none">
              FinTrust
            </span>
            <span className="text-[10px] font-medium text-blue-300 tracking-wide uppercase block mt-0.5">
              Borrower Portal
            </span>
          </div>
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {BORROWER_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeRoute === item.route;
          return (
            <button
              key={item.route}
              type="button"
              onClick={() => {
                onNavigate(item.route);
                onCloseMobile?.();
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}

        <div className="pt-2 mt-2 border-t border-slate-800/80">
          <button
            type="button"
            onClick={() => {
              onCloseMobile?.();
              onSignOut();
            }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-rose-300 hover:bg-rose-950/50 hover:text-rose-200 transition-colors whitespace-nowrap shrink-0"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span className="truncate">Sign Out</span>
          </button>
        </div>
      </nav>

      <div className="p-4 border-t border-slate-800 shrink-0">
        <div className="flex items-center gap-3 px-1">
          {user.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.fullName}
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-full object-cover border border-slate-700 shrink-0 bg-slate-800"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-display text-sm font-bold shrink-0">
              {user.fullName.charAt(0).toUpperCase()}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-white truncate">{user.fullName}</p>
            <p className="text-xs text-slate-400 truncate">Borrower Account</p>
          </div>
        </div>
      </div>
    </div>
  );
}
