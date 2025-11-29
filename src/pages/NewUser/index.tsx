import Button from "@/src/components/Button";
import DropdownList from "@/src/components/DropdowList";
import { Header } from "@/src/components/Header";
import CustomTextInput from "@/src/components/TextInput";
import { roles } from "@/src/data/roles";
import { useCompany } from "@/src/hooks/useCompany";
import { useUsers } from "@/src/hooks/useUsers";
import { router } from "expo-router";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { Alert, StyleSheet, Text, View } from "react-native";

const RolesChoose = roles.map((role) => {
  return {
    label: role.name,
    value: role.id,
  };
});

export const NewUser = () => {
  const { companies, addCompany } = useCompany();
  const { addNewUser } = useUsers();

  const companiesChoose = companies.map((company) => {
    return {
      label: company.name,
      value: company.id,
    };
  });

  const methods = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      roleId: 0,
      companyId: 0,
    },
  });

  const onSubmit = (data) => {
    console.log(data);
    const resp = addNewUser(data);
    if (resp) {
      Alert.alert("", "Usuario creado correctamente", [
        { text: "OK", onPress: () => router.back() },
      ]);
      return;
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Crear Nuevo usuario" onPress={() => router.back()} />
      <FormProvider {...methods}>
        <View style={{ marginHorizontal: 20, marginBottom: "20%" }}>
          <Controller
            control={methods.control}
            name="name"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <Text style={styles.label}>{"Nombres"}</Text>
                <CustomTextInput
                  placeholder="Nombres"
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  keyboardType="ascii-capable"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </>
            )}
          />
          <Controller
            control={methods.control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <Text style={styles.label}>{"Correo electrónico"}</Text>
                <CustomTextInput
                  placeholder="Correo electrónico"
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </>
            )}
          />
          <Controller
            control={methods.control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <Text style={styles.label}>{"Contraseña"}</Text>
                <CustomTextInput
                  placeholder="Contraseña"
                  onChangeText={onChange}
                  value={value}
                  onBlur={onBlur}
                  secureTextEntry={true}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </>
            )}
          />

          <View>
            <Controller
              control={methods.control}
              name="companyId"
              // rules={{ required: true }}
              render={({ field: { onChange, onBlur, value } }) => (
                <>
                  <Text style={styles.label}>{"Empresa"}</Text>
                  <DropdownList
                    data={companiesChoose}
                    placeholder="Selecciona una empresa"
                    searchText="Buscar empresa"
                    onChange={onChange}
                    value={value}
                  />
                </>
              )}
            />
          </View>

          <View style={{ marginTop: 10 }}>
            <Controller
              control={methods.control}
              name="roleId"
              // rules={{ required: true }}
              render={({ field: { onChange, onBlur, value } }) => (
                <>
                  <Text style={styles.label}>{"Rol"}</Text>
                  <DropdownList
                    data={RolesChoose}
                    placeholder="Selecciona una rol"
                    searchText="Buscar rol"
                    onChange={onChange}
                    value={value}
                  />
                </>
              )}
            />
          </View>

          <Button
            title="Guardar"
            onPress={methods.handleSubmit(onSubmit)}
            style={{ marginTop: 30 }}
            // loading={isLoading}
          />
        </View>
      </FormProvider>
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
  label: {
    fontSize: 14,
    marginBottom: 5,
    fontWeight: "bold",
    color: "#4c4c4c",
  },
});
