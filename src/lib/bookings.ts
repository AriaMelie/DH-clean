import { collection, addDoc, serverTimestamp, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "./firebase";

export interface Booking {
  id?: string;
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message: string;
  status: "pending" | "confirmed" | "completed";
  createdAt?: any;
}

export async function createBooking(booking: Omit<Booking, "id" | "status" | "createdAt">): Promise<string> {
  const docRef = await addDoc(collection(db, "bookings"), {
    ...booking,
    status: "pending",
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function getBookings(): Promise<Booking[]> {
  const q = query(collection(db, "bookings"), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Booking[];
}
