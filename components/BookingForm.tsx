import { yupResolver } from "@hookform/resolvers/yup";
import DateTimePicker from "@react-native-community/datetimepicker";
import * as Crypto from "expo-crypto";
import React, { useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import DropDownPicker from "react-native-dropdown-picker";

import { Booking, ServiceType } from "../types/booking";
import { bookingSchema } from "../utils/validation";

interface FormData {
  name: string;
  date: string;
  service: string;
}

interface Props {
  onAdd: (booking: Booking) => void;
}

export default function BookingForm({ onAdd }: Props) {
  const [open, setOpen] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
 
  const [tempDate, setTempDate] = useState(new Date());

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(bookingSchema),
    defaultValues: {
      name: "",
      date: "",
      service: "",
    },
  });

  const onSubmit: SubmitHandler<FormData> = (data) => {
    onAdd({
      id: Crypto.randomUUID(),
      name: data.name,
      date: data.date,
      service: data.service as ServiceType,
    });
    reset();
  };

  return (
    <View style={styles.screen}>
      <View style={[styles.card, { zIndex: open ? 1000 : 1 }]}>
        <Text style={styles.heading}>Create Booking</Text>


        <Text style={styles.label}>Name</Text>
        <Controller
          control={control}
          name="name"
          render={({ field }) => (
            <TextInput
              placeholder="Enter your name"
              value={field.value}
              onChangeText={field.onChange}
              style={styles.input}
              placeholderTextColor="#9CA3AF"
            />
          )}
        />
        <Text style={styles.error}>{errors.name?.message}</Text>

      
        <Text style={styles.label}>Booking Date</Text>
        <Controller
          control={control}
          name="date"
          render={({ field }) => (
            <>
              <Pressable
                style={styles.dateBox}
                onPress={() => setShowDatePicker(true)}
              >
                <Text style={field.value ? styles.dateText : styles.placeholderText}>
                  {field.value ? new Date(field.value).toDateString() : "Select date"}
                </Text>
              </Pressable>

            
              {Platform.OS === "ios" ? (
                <Modal
                  visible={showDatePicker}
                  transparent={true}
                  animationType="slide"
                >
                  <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                      <View style={styles.modalHeader}>
                        <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                          <Text style={styles.cancelText}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() => {
                            field.onChange(tempDate.toISOString());
                            setShowDatePicker(false);
                          }}
                        >
                          <Text style={styles.confirmText}>Confirm</Text>
                        </TouchableOpacity>
                      </View>
                      <DateTimePicker
                        value={tempDate}
                        mode="date"
                        display="spinner"
                        onChange={(_, date) => date && setTempDate(date)}
                      />
                    </View>
                  </View>
                </Modal>
              ) : (

                showDatePicker && (
                  <DateTimePicker
                    value={field.value ? new Date(field.value) : new Date()}
                    mode="date"
                    display="default"
                    onChange={(_, date) => {
                      setShowDatePicker(false);
                      if (date) field.onChange(date.toISOString());
                    }}
                  />
                )
              )}
            </>
          )}
        />
        <Text style={styles.error}>{errors.date?.message}</Text>

   
        <Text style={styles.label}>Service Type</Text>
        <View style={Platform.OS === 'ios' ? { zIndex: 3000 } : {}}>
          <Controller
            control={control}
            name="service"
            render={({ field }) => (
              <DropDownPicker
                open={open}
                setOpen={setOpen}
                value={field.value}
                items={[
                  { label: "Cleaning", value: "Cleaning" },
                  { label: "Plumbing", value: "Plumbing" },
                  { label: "Electrical", value: "Electrical" },
                ]}
                setValue={(callback) => {
                  const val = callback(field.value);
                  field.onChange(val);
                }}
                placeholder="Select service"
                style={styles.dropdown}
                dropDownContainerStyle={styles.dropdownContainer}
                listMode="SCROLLVIEW" 
              />
            )}
          />
        </View>
        <Text style={styles.error}>{errors.service?.message}</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={handleSubmit(onSubmit)}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Save Booking</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 20,
 
    overflow: Platform.OS === 'ios' ? 'visible' : 'hidden',
  },
  heading: { fontSize: 18, fontWeight: "600", marginBottom: 14 },
  label: { fontSize: 14, fontWeight: "500", marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 12,
  },
  dateBox: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  dateText: { color: "#111827", fontSize: 14 },
  placeholderText: { color: "#9CA3AF", fontSize: 14 },
  dropdown: { borderColor: "#E5E7EB", borderRadius: 10 },
  dropdownContainer: { borderColor: "#E5E7EB" },
  error: { color: "#DC2626", fontSize: 12, marginTop: 4, marginBottom: 8 },
  button: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: { color: "#FFFFFF", fontWeight: "600", fontSize: 16 },

  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  modalContent: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },
  confirmText: { color: "#2563EB", fontWeight: "bold", fontSize: 16 },
  cancelText: { color: "#6B7280", fontSize: 16 },
});