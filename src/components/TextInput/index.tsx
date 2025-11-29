import React from "react";
import { StyleSheet, TextInput, TextInputProps } from "react-native";

interface InputProps extends TextInputProps {
  placeholder?: string;
  onChangeText?: (text: string) => void;
  value?: string;
}

const CustomTextInput: React.FC<InputProps> = ({
  placeholder,
  onChangeText,
  value,
  ...rest
}) => {
  return (
    <TextInput
      {...rest}
      placeholder={placeholder}
      onChangeText={onChangeText}
      value={value}
      style={styles.input}
    />
  );
};

export default CustomTextInput;

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    padding: 10,
    marginBottom: 12,
  },
});
