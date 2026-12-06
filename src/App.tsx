import {useEffect, useState} from 'react';
import {AdminPortalModal} from './components/AdminPortalModal';
import {DivisionPortal} from './components/DivisionPortal';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {
  DEFAULT_DIVISION_CARDS,
  fetchDivisionsFromFirestore,
  type DivisionCardItem,
} from './services/divisionService';

export default function App() {
  const [divisions, setDivisions] = useState<DivisionCardItem[]>(DEFAULT_DIVISION_CARDS);
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    let active = true;
    fetchDivisionsFromFirestore()
      .then((items) => {
        if (active && items.length > 0) {
          setDivisions(items);
        }
      })
      .catch((error) => {
        // Structured Firestore error is already logged inside handleFirestoreError
        console.warn('Menggunakan daftar divisi default:', error);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#060E1F] text-slate-100">
      <Header />

      <main className="flex-1 flex flex-col">
        <DivisionPortal divisions={divisions} />
      </main>

      <Footer onOpenAdmin={() => setAdminOpen(true)} />

      <AdminPortalModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        divisions={divisions}
        onDivisionsUpdated={setDivisions}
      />
    </div>
  );
}
