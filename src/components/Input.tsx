import { Input as GluestackInput, InputField } from "@gluestack-ui/themed";
import { ComponentProps } from "react";

type Props = ComponentProps<typeof InputField>;

export function Input({ ...rest }: Props) {
  return (
    <GluestackInput
      h="$14"
      px="$4"
      borderWidth="$1"
      borderColor="$gray700"
      borderRadius="$md"
      bg="$gray700"
      $focus={{
        borderWidth: "$1",
        borderColor: "$green700",
      }}
    >
      <InputField
        fontFamily="$body"
        color="$white"
        placeholderTextColor="$gray300"
        {...rest}
      />
    </GluestackInput>
  );
}
