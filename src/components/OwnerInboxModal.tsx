import { Check, Loader2, LogIn, LogOut, Trash2, X } from 'lucide-react';
import { signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';
import { useEffect, useState } from 'react';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  MILL_ADMIN_EMAIL,
  OperationType,
} from '../lib/firebase';

export interface EnquiryRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'replied';
  createdAt?: { toDate?: () => Date } | null;
}

export interface OwnerInboxModalProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
}

export function OwnerInboxModal({ open, onClose, user }: OwnerInboxModalProps) {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const isAuthorizedAdmin =
    Boolean(user?.emailVerified) && user?.email?.toLowerCase() === MILL_ADMIN_EMAIL;

  const loadEnquiries = async () => {
    if (!isAuthorizedAdmin) return;
    setLoading(true);
    setActionError(null);
    const path = 'enquiries';
    try {
      const q = query(
        collection(db, path),
        where('status', 'in', ['new', 'read', 'replied']),
        limit(50)
      );
      const snap = await getDocs(q);
      const rows: EnquiryRecord[] = snap.docs
        .map((d) => {
          const data = d.data();
          return {
            id: d.id,
            name: String(data.name ?? ''),
            email: String(data.email ?? ''),
            subject: String(data.subject ?? ''),
            message: String(data.message ?? ''),
            status:
              data.status === 'read' || data.status === 'replied' ? data.status : 'new',
            createdAt: data.createdAt ?? null,
          };
        })
        .sort((a, b) => {
          const aMs = a.createdAt?.toDate ? a.createdAt.toDate().getTime() : 0;
          const bMs = b.createdAt?.toDate ? b.createdAt.toDate().getTime() : 0;
          return bMs - aMs;
        });
      setEnquiries(rows);
    } catch (err) {
      setActionError('Unable to load enquiries. Check permissions and try again.');
      handleFirestoreError(err, OperationType.LIST, path);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!open || !isAuthorizedAdmin) return;
    loadEnquiries().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, isAuthorizedAdmin]);

  if (!open) return null;

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Sign-in could not be completed.'
      );
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setEnquiries([]);
  };

  const updateStatus = async (item: EnquiryRecord, status: 'read' | 'replied') => {
    setActionError(null);
    const path = `enquiries/${item.id}`;
    try {
      await updateDoc(doc(db, 'enquiries', item.id), { status });
      setEnquiries((prev) =>
        prev.map((row) => (row.id === item.id ? { ...row, status } : row))
      );
    } catch (err) {
      setActionError('Could not update message status.');
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  };

  const handleDelete = async (id: string) => {
    setActionError(null);
    const path = `enquiries/${id}`;
    try {
      await deleteDoc(doc(db, 'enquiries', id));
      setEnquiries((prev) => prev.filter((row) => row.id !== id));
    } catch (err) {
      setActionError('Could not delete message.');
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Mill Owner Private Inbox"
    >
      <div className="w-full max-w-3xl max-h-[85vh] flex flex-col rounded-2xl border border-white/15 bg-[#0F0F0F] overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-[#D3FF33] uppercase">
              / PRIVATE INBOX
            </p>
            <h2 className="font-display text-xl font-bold text-white mt-0.5">
              Mill Enquiries
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inbox"
            className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-neutral-300 hover:text-white transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {!user ? (
            <div className="text-center py-10 space-y-5">
              <p className="text-sm text-neutral-300 max-w-md mx-auto leading-relaxed">
                Messages submitted through the contact form are private. Sign in with the authorized mill owner Google account to review them.
              </p>
              {authError && (
                <p className="text-xs text-red-400 font-mono">{authError}</p>
              )}
              <button
                type="button"
                onClick={handleSignIn}
                className="inline-flex items-center gap-2 rounded-full bg-[#D3FF33] text-[#0A0A0A] font-mono text-[11px] font-semibold tracking-[0.16em] uppercase px-6 py-3 hover:bg-[#e1ff66] transition cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                Sign in with Google
              </button>
            </div>
          ) : !isAuthorizedAdmin ? (
            <div className="text-center py-10 space-y-4">
              <p className="text-sm text-neutral-300">
                Signed in as <span className="text-white font-mono">{user.email}</span>. This account does not have access to private mill enquiries.
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 text-white font-mono text-[11px] tracking-[0.16em] uppercase px-5 py-2.5 hover:border-white transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign out
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                <p className="font-mono text-[11px] tracking-[0.16em] text-neutral-400 uppercase">
                  {enquiries.length} {enquiries.length === 1 ? 'MESSAGE' : 'MESSAGES'}
                </p>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => loadEnquiries().catch(() => {})}
                    className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#D3FF33] hover:text-white cursor-pointer"
                  >
                    Refresh
                  </button>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] uppercase text-neutral-400 hover:text-white cursor-pointer"
                  >
                    <LogOut className="w-3 h-3" />
                    Sign out
                  </button>
                </div>
              </div>

              {actionError && (
                <p className="text-xs text-red-400 font-mono">{actionError}</p>
              )}

              {loading ? (
                <div className="py-12 flex items-center justify-center text-neutral-400 gap-2 text-sm">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Loading enquiries…
                </div>
              ) : enquiries.length === 0 ? (
                <p className="py-12 text-center text-sm text-neutral-400">
                  No enquiries yet.
                </p>
              ) : (
                <div className="space-y-4">
                  {enquiries.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-white/10 bg-[#151515] p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#D3FF33]">
                            {item.subject} · {item.status}
                          </p>
                          <p className="font-display text-base font-bold text-white mt-0.5">
                            {item.name}
                          </p>
                          <a
                            href={`mailto:${item.email}`}
                            className="font-mono text-xs text-neutral-400 hover:text-white"
                          >
                            {item.email}
                          </a>
                        </div>
                        <p className="font-mono text-[10px] text-neutral-500">
                          {item.createdAt?.toDate
                            ? item.createdAt.toDate().toLocaleString()
                            : 'Just received'}
                        </p>
                      </div>

                      <p className="text-sm text-neutral-300 leading-relaxed whitespace-pre-wrap">
                        {item.message}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10">
                        {item.status !== 'replied' && (
                          <button
                            type="button"
                            onClick={() => updateStatus(item, 'replied').catch(() => {})}
                            className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] uppercase text-[#D3FF33] hover:text-white cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Mark replied
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id).catch(() => {})}
                          className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] uppercase text-neutral-400 hover:text-red-400 ml-auto cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
