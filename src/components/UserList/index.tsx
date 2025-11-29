import { User } from "@/src/interfaces";
import { FlatList } from "react-native";
import UserItem from "./UserItem";

export const UserList = ({ users }: { users: User[] }) => {
  const renderItem = ({ item }: { item: User }) => {
    return <UserItem user={item} />;
  };

  return (
    <FlatList
      data={users}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      style={{ flex: 1 }}
    />
  );
};
