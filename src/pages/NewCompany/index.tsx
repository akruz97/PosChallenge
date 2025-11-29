import Button from "@/src/components/Button";
import { Header } from "@/src/components/Header";
import CustomTextInput from "@/src/components/TextInput";

import { useCompany } from "@/src/hooks/useCompany";
import { router } from "expo-router";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { Alert, StyleSheet, Text, View } from "react-native";

export const NewCompany = () => {
  const { companies, addNewCompany } = useCompany();

  const methods = useForm({
    defaultValues: {
      name: "",
      ruc: "",
    },
  });

  const onSubmit = (data) => {
    console.log(data);
    const resp = addNewCompany(data);
    if (resp) {
      Alert.alert("", "Empresa creada correctamente", [
        { text: "OK", onPress: () => router.back() },
      ]);
      return;
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Crear Nueva Empresa" onPress={() => router.back()} />
      <FormProvider {...methods}>
        <View style={{ marginHorizontal: 20, marginBottom: "20%" }}>
          <Controller
            control={methods.control}
            name="ruc"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <Text style={styles.label}>{"Ruc"}</Text>
                <CustomTextInput
                  placeholder="Ruc"
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  keyboardType="decimal-pad"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </>
            )}
          />
          <Controller
            control={methods.control}
            name="name"
            render={({ field: { onChange, onBlur, value } }) => (
              <>
                <Text style={styles.label}>{"Nombre"}</Text>
                <CustomTextInput
                  placeholder="Nombre"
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
