import { CompanyList } from "@/src/components/CompanyList";
import FloatButton from "@/src/components/FloatButton";
import { useCompany } from "@/src/hooks/useCompany";
import { StyleSheet, Text, View } from "react-native";

export const CompanyPage = () => {
  const { companies } = useCompany();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Empresas</Text>
      <CompanyList companies={companies} />
      <FloatButton />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    margin: 10,
  },
});

export default CompanyPage;
