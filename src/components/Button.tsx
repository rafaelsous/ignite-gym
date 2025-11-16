import {
  ButtonSpinner,
  Button as GluestackButton,
  Text,
} from "@gluestack-ui/themed";
import { ComponentProps } from "react";

type Props = ComponentProps<typeof GluestackButton> & {
  title: string;
  variant?: "solid" | "outline";
  isLoading?: boolean;
};

export function Button({
  title,
  variant = "solid",
  isLoading = false,
  ...rest
}: Readonly<Props>) {
  return (
    <GluestackButton
      w="$full"
      h="$14"
      bg={variant === "solid" ? "$green700" : "transparent"}
      borderWidth={variant === "solid" ? "$0" : "$1"}
      borderColor="$green500"
      rounded="$sm"
      $active-bg={variant === "solid" ? "$green500" : "$gray500"}
      disabled={isLoading}
      variant={variant}
      {...rest}
    >
      {isLoading ? (
        <ButtonSpinner />
      ) : (
        <Text
          fontFamily="$heading"
          fontSize="$md"
          color={variant === "solid" ? "$white" : "$green500"}
        >
          {title}
        </Text>
      )}
    </GluestackButton>
  );
}
