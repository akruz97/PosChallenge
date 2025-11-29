import ImgLogin from "@/src/assets/img/bg-login.png";
import Button from "@/src/components/Button";
import CustomTextInput from "@/src/components/TextInput";
import { useAuth } from "@/src/hooks/useAuth";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { ImageBackground, StyleSheet, Text, View } from "react-native";

export const Login = () => {
  const { isLoading, login } = useAuth();

  const methods = useForm({
    defaultValues: {
      email: "admin@example.com",
      password: "admin123",
    },
  });

  const onSubmit = async (data: { email: string; password: string }) => {
    const resp = await login(data.email, data.password);
  };

  return (
    <ImageBackground style={styles.container} source={ImgLogin}>
      <FormProvider {...methods}>
        <View style={{ marginHorizontal: 20, marginBottom: "20%" }}>
          <Text style={styles.title}>{"Iniciar sesión"}</Text>
          <Controller
            control={methods.control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <CustomTextInput
                placeholder="Correo electrónico"
                onChangeText={onChange}
                onBlur={onBlur}
                value={value}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            )}
          />
          <Controller
            control={methods.control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <CustomTextInput
                placeholder="Contraseña"
                onChangeText={onChange}
                value={value}
                onBlur={onBlur}
                secureTextEntry={true}
                autoCapitalize="none"
                autoCorrect={false}
              />
            )}
          />

          <Button
            title="Ingresar"
            onPress={methods.handleSubmit(onSubmit)}
            style={{ marginTop: 30 }}
            loading={isLoading}
          />
        </View>
      </FormProvider>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 40,
  },
});
