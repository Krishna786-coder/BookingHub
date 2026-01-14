import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Booking } from "../types/booking";

interface Props {
  booking: Booking;
  onDelete: (id: string) => void;
}

export default function BookingItem({ booking, onDelete }: Props) {
  return (
    <View style={styles.card}>

      <View style={styles.content}>
        <Text style={styles.name}>{booking.name}</Text>

        <Text style={styles.meta}>
          {new Date(booking.date).toDateString()}
        </Text>

        <View style={styles.serviceBadge}>
          <Text style={styles.serviceText}>{booking.service}</Text>
        </View>
      </View>


      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(booking.id)}
        activeOpacity={0.7}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

   
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  content: {
    flex: 1,
    marginRight: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  meta: {
    fontSize: 13,
    color: "#6B7280",
    marginBottom: 6,
  },
  serviceBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  serviceText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#2563EB",
  },
  deleteButton: {
    backgroundColor: "#FEE2E2",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  deleteText: {
    color: "#DC2626",
    fontSize: 13,
    fontWeight: "600",
  },
});
