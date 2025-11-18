import {
  Center,
  Heading,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  Text,
  VStack,
} from "@gluestack-ui/themed";

import BackgroundImg from "@assets/background.png";
import Logo from "@assets/logo.svg";

import { Button } from "@components/Button";
import { Input } from "@components/Input";
import { Platform } from "react-native";

export function SignIn() {
  return (
    <VStack flex={1} bg="$gray700">
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <VStack
            bg="$gray700"
            position="relative"
            top="$0"
            right="$0"
            bottom="$0"
            left="$0"
          >
            <Image
              w="$full"
              h={624}
              source={BackgroundImg}
              defaultSource={BackgroundImg}
              position="absolute"
              alt="Pessoas treinando"
            />

            <VStack flex={1} px="$10" pb="$16">
              <Center py="$24" pt="$32">
                <Logo />

                <Text fontSize="$sm" color="$gray100">
                  Treine sua mente e o seu corpo
                </Text>
              </Center>

              <Center mt="$24" gap="$4">
                <Heading color="$gray100">Acesse sua conta</Heading>

                <Input
                  placeholder="E-mail"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
                <Input placeholder="Senha" secureTextEntry />

                <Button title="Acessar" mt="$4" />
              </Center>

              <Center flex={1} justifyContent="flex-end" gap="$3" mt="$24">
                <Text fontFamily="$body" fontSize="$md" color="$gray100">
                  Ainda não tem acesso?
                </Text>

                <Button title="Criar conta" variant="outline" />
              </Center>
            </VStack>
          </VStack>
        </ScrollView>
      </KeyboardAvoidingView>
    </VStack>
  );
}
