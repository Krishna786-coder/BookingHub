import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import BookingForm from "../components/BookingForm";
import BookingItem from "../components/BookingItem";
import { loadBookings, saveBookings } from "../storage/bookingStorage";
import { Booking } from "../types/booking";

export default function Home() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchBookings = async () => {
    setLoading(true);
    const data = await loadBookings();
    setBookings(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const addBooking = async (booking: Booking) => {
    const updated = [...bookings, booking];
    setBookings(updated);
    await saveBookings(updated);
  };

  const deleteBooking = async (id: string) => {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    await saveBookings(updated);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchBookings();
    setRefreshing(false);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor="#FFFFFF"
        />
        <ActivityIndicator size="large" style={styles.loader} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
     
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />

      <View style={styles.container}>
        <Text style={styles.counter}>
          Total Bookings: {bookings.length}
        </Text>

        <View style={styles.section}>
          <BookingForm onAdd={addBooking} />
        </View>

        <FlatList
          data={bookings}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <BookingItem
              booking={item}
              onDelete={deleteBooking}
            />
          )}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
            />
          }
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  counter: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
    color: "#111827",
  },
  section: {
    marginBottom: 12,
  },
  listContent: {
    paddingBottom: 20,
    gap: 12,
  },
  loader: {
    marginTop: 40,
  },
});
