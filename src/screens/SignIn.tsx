import {
  Center,
  Heading,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  Text,
  VStack,
} from "@gluestack-ui/themed";

import Logo from "@assets/logo.svg";
import BackgroundImg from "@assets/background.png";

import { Input } from "@components/Input";
import { Button } from "@components/Button";

export function SignIn() {
  return (
    <KeyboardAvoidingView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <VStack flex={1} bg="$gray700">
          <Image
            w="$full"
            h={624}
            source={BackgroundImg}
            defaultSource={BackgroundImg}
            position="absolute"
            alt="Pessoas treinando"
          />

          <VStack flex={1} px="$10" pb="$16">
            <Center my="$24" mt="$32">
              <Logo />

              <Text fontSize="$sm" color="$gray100">
                Treine sua mente e o seu corpo
              </Text>
            </Center>

            <Center gap="$4">
              <Heading color="$gray100">Acesse sua conta</Heading>

              <Input
                placeholder="E-mail"
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <Input placeholder="Senha" secureTextEntry />

              <Button title="Acessar" />
            </Center>

            <Center flex={1} justifyContent="flex-end" gap="$3" mb="$4">
              <Text fontFamily="$body" fontSize="$md" color="$gray100">
                Ainda não tem acesso?
              </Text>

              <Button title="Criar conta" variant="outline" />
            </Center>
          </VStack>
        </VStack>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
