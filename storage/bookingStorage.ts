import AsyncStorage from "@react-native-async-storage/async-storage";
import { Booking } from "../types/booking";

const STORAGE_KEY = "BOOKINGS";

export const loadBookings = async (): Promise<Booking[]> => {
  const data = await AsyncStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveBookings = async (bookings: Booking[]): Promise<void> => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
};
