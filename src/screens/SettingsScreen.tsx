import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Switch,
  Alert,
  Image,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { setUnits, toggleCategory } from "../redux/settings/actions";


const ALL_CATEGORIES = [
  "business",
  "entertainment",
  "general",
  "health",
  "science",
  "sports",
  "technology",
  "politics",
];

const PrettyName = (cat: string) => cat.charAt(0).toUpperCase() + cat.slice(1);

interface SettingsScreenProps {
  onPress: () => void;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ onPress }) => {
  const dispatch = useDispatch();
  const settings = useSelector((state: any) => state.settings);
  const [unitsValue,setUnitsValue] = useState(settings.units);
  const [categories, setCategories] = useState<string[]>(settings.categories);

  const onToggleUnits = (value: boolean) => {
    setUnitsValue(value ? "imperial" : "metric")
    
  };

const onToggleCategory = (cat: string) => {
  if (categories?.includes(cat )) {
    // Remove if already exists
    let newArray = categories.filter((eachItem: string) => eachItem !== cat);
    setCategories(newArray);
  } else {
    // Add if doesn't exist
    let newArray = [...categories, cat];
    setCategories(newArray);
  }
};

  const savePreferences = () => {
      dispatch(toggleCategory(categories));
      dispatch(setUnits(unitsValue));
    Alert.alert(
  "Settings updated",
  "Your preferences are now active.",
  [
    {
      text: "OK",
      onPress: () => {
        onPress();
      },
    },
  ]
);

  }

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: "row",justifyContent:'flex-start', alignItems: "center", marginBottom: 30 }}>
        <TouchableOpacity onPress={onPress}>

        <Image source={{uri:"https://cdn-icons-png.flaticon.com/512/507/507257.png"}} alt="back" style={{ width: 24, height: 24 }} />
        </TouchableOpacity>

      <Text style={styles.header}>Settings</Text>
      </View>

      {/* Temperature Units */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Temperature Units</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Celsius</Text>
          <Switch
            value={unitsValue === "imperial"}
            onValueChange={onToggleUnits}
            accessibilityLabel="Toggle temperature units"
          />
          <Text style={styles.label}>Fahrenheit</Text>
        </View>
        <Text style={styles.helpText}>
          Currently: {unitsValue === "metric" ? "Celsius (°C)" : "Fahrenheit (°F)"}
        </Text>
      </View>

      {/* News Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>News Categories</Text>
        <Text style={styles.helpText}>Select the categories you want to see in filtered news.</Text>

        <FlatList
          data={ALL_CATEGORIES}
          keyExtractor={(item) => item}
          numColumns={2}
          contentContainerStyle={styles.categoriesList}
          renderItem={({ item }) => {
            const selected = categories.includes(item);
            return (
              <TouchableOpacity
                style={[styles.catItem, selected && styles.catItemSelected]}
                onPress={() => onToggleCategory(item)}
              >
                <Text style={[styles.catText, selected && styles.catTextSelected]}>
                  {PrettyName(item)}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      {/* Save (just confirmation now) */}
      <TouchableOpacity
        style={styles.saveBtn}
        onPress={savePreferences}
      >
        <Text style={styles.saveBtnText}>Save</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: { fontSize: 24, fontWeight: "700", marginLeft:16 },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: "600", marginBottom: 8 },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "center" },
  label: { marginHorizontal: 8, fontSize: 16 },
  helpText: { fontSize: 12, color: "#666", marginTop: 8 },
  categoriesList: { paddingVertical: 8 },
  catItem: {
    flex: 1,
    margin: 6,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  catItemSelected: { backgroundColor: "#007bff", borderColor: "#007bff" },
  catText: { color: "#333", fontSize: 14 },
  catTextSelected: { color: "#fff" },
  saveBtn: {
    marginTop: 12,
    backgroundColor: "#007bff",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  saveBtnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
