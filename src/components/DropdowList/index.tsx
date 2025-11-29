import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown";

type DropdownListProps = {
  data: { label: string; value: string | number }[];
  placeholder?: string;
  searchText?: string;
  onChange: (value: number | string) => void;
  value: string | number | undefined;
};

const DropdownList = ({
  data,
  placeholder,
  searchText,
  onChange,
  value,
}: DropdownListProps) => {
  const [isFocus, setIsFocus] = useState(false);

  return (
    <View className="bg-white ">
      <Dropdown
        style={[styles.dropdown, isFocus && { borderColor: "#4c4c4c" }]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        itemTextStyle={styles.itemTextStyle}
        data={data}
        search
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={!isFocus ? placeholder : "..."}
        searchPlaceholder={searchText}
        value={value}
        onFocus={() => setIsFocus(true)}
        onBlur={() => setIsFocus(false)}
        onChange={(item) => {
          onChange(item.value);
          // setValue(item.value);
          setIsFocus(false);
        }}
      />
    </View>
  );
};

export default DropdownList;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    // padding: 16,
  },
  dropdown: {
    height: 50,
    borderColor: "gray",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 14,
    backgroundColor: "#f2f2f2",
  },
  itemTextStyle: {
    fontFamily: "Gilroy-Medium",
    fontSize: 12,
  },
  icon: {
    marginRight: 5,
  },
  label: {
    position: "absolute",
    backgroundColor: "white",
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 12,
  },
  placeholderStyle: {
    fontSize: 12,
    fontFamily: "Gilroy-Medium",
  },
  selectedTextStyle: {
    fontSize: 12,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
});
