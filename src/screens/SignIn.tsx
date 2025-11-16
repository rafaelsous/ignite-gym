import { Center, Image, Text, VStack } from "@gluestack-ui/themed";

import Logo from "@assets/logo.svg";
import BackgroundImg from "@assets/background.png";

export function SignIn() {
  return (
    <VStack flex={1} bg="$gray700">
      <Image
        w="$full"
        h={624}
        source={BackgroundImg}
        defaultSource={BackgroundImg}
        position="absolute"
        alt="Pessoas treinando"
      />

      <Center my="$24">
        <Logo />

        <Text fontSize="$sm" color="$gray100">
          Treine sua mente e o seu corpo
        </Text>
      </Center>
    </VStack>
  );
}
