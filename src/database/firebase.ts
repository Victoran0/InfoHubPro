import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import { Entry } from './types';

// --- Authentication ---
export const onAuthStateChanged = (callback: (user: any) => void) => {
  return auth().onAuthStateChanged(callback);
};

export const signOut = () => auth().signOut();

// --- Firestore Sync ---
export const syncEntryToFirestore = async (entry: Entry) => {
  const user = auth().currentUser;
  if (!user) throw new Error("User not authenticated for sync.");

  try {
    await firestore()
      .collection('users')
      .doc(user.uid)
      .collection('entries')
      .doc(String(entry.id))
      .set(entry, { merge: true });
    
    // Here you would update the local entry's sync_status to 'synced'
    console.log(`Entry ${entry.id} synced successfully.`);
  } catch (error) {
    console.error("Firestore sync failed:", error);
    // Here you would update the local entry's sync_status to 'failed'
  }
};