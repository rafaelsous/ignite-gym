import { Image, VStack } from "@gluestack-ui/themed";

import backgroundImg from "@assets/background.png";

export function SignIn() {
  return (
    <VStack flex={1} bg="$gray700">
      <Image
        w="$full"
        h={624}
        source={backgroundImg}
        defaultSource={backgroundImg}
        position="absolute"
        alt="Pessoas treinando"
      />
    </VStack>
  );
}
