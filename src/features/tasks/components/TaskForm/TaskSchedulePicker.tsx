import DateTimePicker, {
  DateTimePickerAndroid,
} from "@react-native-community/datetimepicker";
import {
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../../../theme/colors";
import { useState } from "react";

interface TaskSchedulePickerProps {
  date: Date | undefined;
  onDateChange: (date: Date) => void;
}

export function TaskSchedulePicker({
  date,
  onDateChange,
}: TaskSchedulePickerProps) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  // Temp value for iOS spinner — only committed on "Done"
  const [tempDate, setTempDate] = useState<Date>(new Date());

  const handleDateSelect = (_event: any, selectedDate?: Date) => {
    if (Platform.OS === "android") {
      // Android dismisses automatically; apply right away
      if (!selectedDate) return;

      const currentDate = date || new Date();
      const newDate = new Date(selectedDate);
      newDate.setHours(currentDate.getHours());
      newDate.setMinutes(currentDate.getMinutes());
      onDateChange(newDate);
      return;
    }

    // iOS: update temp value as the user scrolls the spinner
    if (selectedDate) setTempDate(selectedDate);
  };

  const handleTimeSelect = (_event: any, selectedTime?: Date) => {
    if (Platform.OS === "android") {
      if (!selectedTime) return;

      const newDate = date ? new Date(date) : new Date();
      newDate.setHours(selectedTime.getHours());
      newDate.setMinutes(selectedTime.getMinutes());
      onDateChange(newDate);
      return;
    }

    // iOS: update temp value as the user scrolls the spinner
    if (selectedTime) setTempDate(selectedTime);
  };

  const openIOSDatePicker = () => {
    setTempDate(date || new Date());
    setShowDatePicker(true);
  };

  const openIOSTimePicker = () => {
    setTempDate(date || new Date());
    setShowTimePicker(true);
  };

  const confirmIOSDate = () => {
    const currentDate = date || new Date();
    const newDate = new Date(tempDate);
    newDate.setHours(currentDate.getHours());
    newDate.setMinutes(currentDate.getMinutes());
    onDateChange(newDate);
    setShowDatePicker(false);
  };

  const confirmIOSTime = () => {
    const newDate = date ? new Date(date) : new Date();
    newDate.setHours(tempDate.getHours());
    newDate.setMinutes(tempDate.getMinutes());
    onDateChange(newDate);
    setShowTimePicker(false);
  };

  return (
    <View>
      <View style={styles.dateContainer}>
        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => {
            if (Platform.OS === "android") {
              DateTimePickerAndroid.open({
                value: date || new Date(),
                mode: "date",
                display: "default",
                onValueChange: handleDateSelect,
              });
            } else {
              openIOSDatePicker();
            }
          }}
        >
          <Ionicons name="calendar-outline" size={20} color={colors.primary} />
          <Text style={styles.dateText}>
            {date ? date.toLocaleDateString() : "Add Date"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => {
            if (Platform.OS === "android") {
              DateTimePickerAndroid.open({
                value: date || new Date(),
                mode: "time",
                display: "default",
                onValueChange: handleTimeSelect,
              });
            } else {
              openIOSTimePicker();
            }
          }}
        >
          <Ionicons name="time-outline" size={20} color={colors.primary} />
          <Text style={styles.dateText}>
            {date
              ? date.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "Add Time"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* iOS Date Picker Modal */}
      {Platform.OS === "ios" && (
        <Modal visible={showDatePicker} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.pickerSheet}>
              <View style={styles.pickerHeader}>
                <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                  <Text style={styles.pickerCancel}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={confirmIOSDate}>
                  <Text style={styles.pickerDone}>Done</Text>
                </TouchableOpacity>
              </View>
              <DateTimePicker
                value={tempDate}
                mode="date"
                display="spinner"
                onValueChange={handleDateSelect}
                style={styles.picker}
              />
            </View>
          </View>
        </Modal>
      )}

      {/* iOS Time Picker Modal */}
      {Platform.OS === "ios" && (
        <Modal visible={showTimePicker} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.pickerSheet}>
              <View style={styles.pickerHeader}>
                <TouchableOpacity onPress={() => setShowTimePicker(false)}>
                  <Text style={styles.pickerCancel}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={confirmIOSTime}>
                  <Text style={styles.pickerDone}>Done</Text>
                </TouchableOpacity>
              </View>
              <DateTimePicker
                value={tempDate}
                mode="time"
                display="spinner"
                onValueChange={handleTimeSelect}
                style={styles.picker}
              />
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  dateContainer: {
    flexDirection: "row",
    gap: 12,
  },
  dateButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    backgroundColor: colors.gray50,
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 12,
    gap: 8,
  },
  dateText: {
    fontSize: 14,
    color: colors.gray900,
    fontWeight: "500",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  pickerSheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 30,
  },
  pickerHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  },
  pickerCancel: {
    fontSize: 16,
    color: colors.gray500,
    fontWeight: "500",
  },
  pickerDone: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: "600",
  },
  picker: {
    height: 200,
  },
});
