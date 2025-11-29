import { Company } from "@/src/interfaces";
import { FlatList } from "react-native";
import CompanyItem from "./CompanyItem";

export const CompanyList = ({ companies }: { companies: Company[] }) => {
  const renderItem = ({ item }: { item: Company }) => {
    return <CompanyItem company={item} />;
  };

  return (
    <FlatList
      data={companies}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      style={{ flex: 1 }}
    />
  );
};
