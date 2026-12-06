import {DivisionPortal} from './components/DivisionPortal';
import {Footer} from './components/Footer';
import {Header} from './components/Header';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header />

      <main className="flex-1 flex flex-col">
        <DivisionPortal />
      </main>

      <Footer />
    </div>
  );
}
