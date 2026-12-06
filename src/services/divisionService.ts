import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import {SERVICE_DIVISIONS} from '../data/corporateData';
import {OperationType, db, handleFirestoreError} from '../firebase';

export interface DivisionCardItem {
  id: string;
  order: string;
  name: string;
  subtitle: string;
  websiteUrl: string;
  websiteLabel: string;
}

export const DEFAULT_DIVISION_CARDS: DivisionCardItem[] = [
  {
    id: 'construction',
    order: '01',
    name: SERVICE_DIVISIONS[0].name,
    subtitle: 'Konstruksi & Infrastruktur',
    websiteUrl: SERVICE_DIVISIONS[0].websiteUrl,
    websiteLabel: SERVICE_DIVISIONS[0].websiteLabel,
  },
  {
    id: 'realestate',
    order: '02',
    name: SERVICE_DIVISIONS[1].name,
    subtitle: 'Properti & Manajemen Aset',
    websiteUrl: SERVICE_DIVISIONS[1].websiteUrl,
    websiteLabel: SERVICE_DIVISIONS[1].websiteLabel,
  },
  {
    id: 'autoblue',
    order: '03',
    name: SERVICE_DIVISIONS[2].name,
    subtitle: 'Armada & Otomotif Korporat',
    websiteUrl: SERVICE_DIVISIONS[2].websiteUrl,
    websiteLabel: SERVICE_DIVISIONS[2].websiteLabel,
  },
];

const URL_PATTERN = /^https?:\/\/.+/;

export function extractWebsiteLabel(url: string): string {
  try {
    const parsed = new URL(url.trim());
    return parsed.hostname.replace(/^www\./, '').slice(0, 120);
  } catch {
    return url.trim().slice(0, 120);
  }
}

export function validateDivisionInput(input: DivisionCardItem): string | null {
  const name = input.name.trim();
  const subtitle = input.subtitle.trim();
  const websiteUrl = input.websiteUrl.trim();
  const order = input.order.trim();

  if (order.length < 1 || order.length > 10) {
    return 'Nomor urut harus antara 1 hingga 10 karakter.';
  }
  if (name.length < 2 || name.length > 80) {
    return 'Nama divisi harus antara 2 hingga 80 karakter.';
  }
  if (subtitle.length < 2 || subtitle.length > 120) {
    return 'Deskripsi singkat harus antara 2 hingga 120 karakter.';
  }
  if (websiteUrl.length < 8 || websiteUrl.length > 300 || !URL_PATTERN.test(websiteUrl)) {
    return 'URL website harus diawali http:// atau https:// (maksimal 300 karakter).';
  }
  return null;
}

export async function fetchDivisionsFromFirestore(): Promise<DivisionCardItem[]> {
  const path = 'divisions';
  try {
    const q = query(collection(db, path), orderBy('order', 'asc'), limit(10));
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
      return DEFAULT_DIVISION_CARDS;
    }
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        order: typeof data.order === 'string' ? data.order : '01',
        name: typeof data.name === 'string' ? data.name : docSnap.id,
        subtitle: typeof data.subtitle === 'string' ? data.subtitle : '',
        websiteUrl: typeof data.websiteUrl === 'string' ? data.websiteUrl : 'https://',
        websiteLabel: typeof data.websiteLabel === 'string' ? data.websiteLabel : '',
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveDivisionToFirestore(
  division: DivisionCardItem,
  uid: string
): Promise<DivisionCardItem> {
  const cleanOrder = division.order.trim().slice(0, 10);
  const cleanName = division.name.trim().slice(0, 80);
  const cleanSubtitle = division.subtitle.trim().slice(0, 120);
  const cleanUrl = division.websiteUrl.trim().slice(0, 300);
  const cleanLabel = extractWebsiteLabel(cleanUrl);

  const path = `divisions/${division.id}`;
  try {
    await setDoc(doc(db, 'divisions', division.id), {
      order: cleanOrder,
      name: cleanName,
      subtitle: cleanSubtitle,
      websiteUrl: cleanUrl,
      websiteLabel: cleanLabel,
      updatedAt: serverTimestamp(),
      updatedBy: uid,
    });

    return {
      id: division.id,
      order: cleanOrder,
      name: cleanName,
      subtitle: cleanSubtitle,
      websiteUrl: cleanUrl,
      websiteLabel: cleanLabel,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function seedDefaultDivisionsToFirestore(uid: string): Promise<DivisionCardItem[]> {
  const path = 'divisions';
  try {
    const batch = writeBatch(db);
    for (const item of DEFAULT_DIVISION_CARDS) {
      batch.set(doc(db, 'divisions', item.id), {
        order: item.order,
        name: item.name,
        subtitle: item.subtitle,
        websiteUrl: item.websiteUrl,
        websiteLabel: item.websiteLabel,
        updatedAt: serverTimestamp(),
        updatedBy: uid,
      });
    }
    await batch.commit();
    return DEFAULT_DIVISION_CARDS;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
