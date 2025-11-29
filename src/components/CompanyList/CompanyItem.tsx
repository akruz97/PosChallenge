import { Company } from "@/src/interfaces";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

const CompanyItem = ({ company }: { company: Company }) => {
  return (
    <TouchableOpacity style={styles.container}>
      <Text>Id: {company.id}</Text>
      <Text>Ruc: {company.ruc}</Text>
      <Text>Nombre: {company.name}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 80,
    backgroundColor: "#fff",
    marginTop: 10,
    margin: 5,
    borderRadius: 10,
    padding: 10,
  },
});

export default CompanyItem;
