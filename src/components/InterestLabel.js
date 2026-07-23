import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import interests from "./interests.json";
import SimpleLineIcons from "@expo/vector-icons/SimpleLineIcons";
import Octicons from "@expo/vector-icons/Octicons";
export default function InterestLabel() {
  //use state to store my info
  const [showDropdown, setDropdown] = useState(false);
  // runs when plus button is pressed
  const handleAddInterest = (interest) => {
    console.log(interest);
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.dropdownHeader}
        // pressable so assist with the tapping
        onPress={() => setDropdown(!showDropdown)}
      >
        <Text style={styles.headerText}>Interests</Text>

        <SimpleLineIcons name="arrow-down" size={20} color="black" />
      </Pressable>
      {/* // if the dropdown is true, display container w interst labels */}
      {showDropdown && (
        <View style={styles.labelsContainer}>
          {/* creates a label for every object in my json */}
          {interests.map((interest) => (
            <View key={interest.id} style={styles.taskCard}>
              <Text style={styles.interestsText}>{interest.name}</Text>

              <Pressable
                style={styles.addButton}
                // adding interest when user taps
                onPress={() => handleAddInterest(interest)}
              >
                <Octicons name="plus" size={14} color="white" />
              </Pressable>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 15,
    paddingTop: 15,
  },

  dropdownHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    backgroundColor: "#F8F8F8",

    paddingHorizontal: 18,
    paddingVertical: 14,

    borderRadius: 30,

    marginBottom: 20,
  },

  headerText: {
    fontSize: 22,
    fontWeight: "600",
  },

  labelsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  taskCard: {
    position: "relative",

    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#ECECEC",

    borderRadius: 30,

    paddingHorizontal: 22,
    paddingVertical: 14,

    marginRight: 15,
    marginBottom: 18,
  },

  interestsText: {
    fontSize: 18,
    fontWeight: "600",
  },

  addButton: {
    position: "absolute",

    top: -8,
    right: -8,

    width: 24,
    height: 24,

    borderRadius: 12,

    backgroundColor: "#666",

    justifyContent: "center",
    alignItems: "center",
  },
});
