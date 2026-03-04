
import { openDB, IDBPDatabase } from 'idb';

const DB_NAME = 'PortfolioStorage';
const STORE_NAME = 'files';

let dbPromise: Promise<IDBPDatabase> | null = null;

const getDB = () => {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, 1, {
      upgrade(db) {
        db.createObjectStore(STORE_NAME);
      },
    });
  }
  return dbPromise;
};

export const saveFile = async (id: string, file: File | Blob): Promise<string> => {
  const db = await getDB();
  await db.put(STORE_NAME, file, id);
  return `local-file://${id}`;
};

export const getFile = async (id: string): Promise<Blob | null> => {
  const db = await getDB();
  return db.get(STORE_NAME, id);
};

export const getFileUrl = async (id: string): Promise<string | null> => {
  const blob = await getFile(id);
  if (!blob) return null;
  return URL.createObjectURL(blob);
};

export const deleteFile = async (id: string): Promise<void> => {
  const db = await getDB();
  await db.delete(STORE_NAME, id);
};
