import {useEffect, useState} from 'react';
import {CheckCircle2, LogOut, RotateCcw, Save, X} from 'lucide-react';
import {useFirebase} from '../context/FirebaseContext';
import {
  saveDivisionToFirestore,
  seedDefaultDivisionsToFirestore,
  validateDivisionInput,
  type DivisionCardItem,
} from '../services/divisionService';

interface AdminPortalModalProps {
  open: boolean;
  onClose: () => void;
  divisions: DivisionCardItem[];
  onDivisionsUpdated: (updated: DivisionCardItem[]) => void;
}

export function AdminPortalModal({
  open,
  onClose,
  divisions,
  onDivisionsUpdated,
}: AdminPortalModalProps) {
  const {user, authReady, isAdmin, authError, signInWithGoogle, signOutUser} = useFirebase();
  const [drafts, setDrafts] = useState<DivisionCardItem[]>(divisions);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setDrafts(divisions);
  }, [divisions]);

  if (!open) return null;

  const handleFieldChange = (
    id: string,
    field: 'name' | 'subtitle' | 'websiteUrl',
    value: string
  ) => {
    setErrorMessage('');
    setStatusMessage('');
    setDrafts((prev) =>
      prev.map((item) => (item.id === id ? {...item, [field]: value} : item))
    );
  };

  const handleSaveDivision = async (item: DivisionCardItem) => {
    if (!user) return;
    const validationError = validateDivisionInput(item);
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setSavingId(item.id);
    setErrorMessage('');
    setStatusMessage('');

    try {
      const saved = await saveDivisionToFirestore(item, user.uid);
      const nextList = drafts.map((d) => (d.id === saved.id ? saved : d));
      setDrafts(nextList);
      onDivisionsUpdated(nextList);
      setStatusMessage(`${saved.name} berhasil disimpan ke Firestore.`);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Gagal menyimpan perubahan ke Firestore.'
      );
    } finally {
      setSavingId(null);
    }
  };

  const handleSeedDefaults = async () => {
    if (!user) return;
    setSeeding(true);
    setErrorMessage('');
    setStatusMessage('');
    try {
      const seeded = await seedDefaultDivisionsToFirestore(user.uid);
      setDrafts(seeded);
      onDivisionsUpdated(seeded);
      setStatusMessage('Data awal 3 divisi berhasil disinkronkan ke Firestore.');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Gagal menyinkronkan data ke Firestore.'
      );
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-portal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs"
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white text-slate-900 border border-slate-200 rounded-xl p-6 md:p-8 shadow-xl space-y-6">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2
              id="admin-portal-title"
              className="font-display text-xl font-bold text-slate-900"
            >
              Kelola Portal Divisi
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Terhubung ke Cloud Firestore · Pembaruan langsung tampil di halaman utama
            </p>
          </div>
          <button
            type="button"
            aria-label="Tutup jendela pengelola"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!authReady ? (
          <p className="text-sm text-slate-600 py-4">Memeriksa sesi autentikasi...</p>
        ) : !user ? (
          <div className="space-y-4 py-2">
            <p className="text-sm text-slate-600 leading-relaxed">
              Masuk menggunakan akun Google administrator untuk mengubah tautan website atau
              informasi 3 divisi Blue Corporation di Firestore.
            </p>
            {authError && (
              <p className="text-xs text-red-700" role="alert">
                {authError}
              </p>
            )}
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
            >
              Masuk dengan Google
            </button>
          </div>
        ) : !isAdmin ? (
          <div className="space-y-4 py-2">
            <p className="text-sm text-slate-700 leading-relaxed">
              Akun <span className="font-medium text-slate-900">{user.email}</span> tidak memiliki
              akses administrator untuk mengubah data divisi.
            </p>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Keluar</span>
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
              <div className="text-xs text-slate-600">
                Masuk sebagai <span className="font-medium text-slate-900">{user.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={seeding}
                  onClick={() => void handleSeedDefaults()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{seeding ? 'Menyimpan...' : 'Sinkronkan Default'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Keluar</span>
                </button>
              </div>
            </div>

            {statusMessage && (
              <div className="flex items-center gap-2 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{statusMessage}</span>
              </div>
            )}

            {errorMessage && (
              <p
                role="alert"
                className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
              >
                {errorMessage}
              </p>
            )}

            <div className="space-y-4">
              {drafts.map((item) => (
                <div
                  key={item.id}
                  className="border border-slate-200 rounded-xl p-4 space-y-3 bg-white"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-slate-500">
                      {item.order}. {item.id}
                    </span>
                    <button
                      type="button"
                      disabled={savingId === item.id}
                      onClick={() => void handleSaveDivision(item)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>{savingId === item.id ? 'Menyimpan...' : 'Simpan'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-700">Nama Divisi</label>
                      <input
                        type="text"
                        maxLength={80}
                        value={item.name}
                        onChange={(e) => handleFieldChange(item.id, 'name', e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-700">Subjudul Singkat</label>
                      <input
                        type="text"
                        maxLength={120}
                        value={item.subtitle}
                        onChange={(e) => handleFieldChange(item.id, 'subtitle', e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-700">
                      URL Website Divisi
                    </label>
                    <input
                      type="url"
                      maxLength={300}
                      value={item.websiteUrl}
                      onChange={(e) => handleFieldChange(item.id, 'websiteUrl', e.target.value)}
                      className="w-full px-3 py-2 font-mono text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
