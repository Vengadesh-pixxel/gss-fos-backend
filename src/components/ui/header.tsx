import { Flex, Text } from "@raystack/apsara";

interface Header {
  title: string;
  children?: React.ReactNode;
  headerEl?: React.ReactNode;
}

export const Header = ({ title, children, headerEl }: Header) => {
  return (
    <header
      className="flex w-full items-center justify-between"
      style={{
        padding: `var(--rs-space-4) var(--rs-space-7)`,
        border: `1px solid var(--rs-color-border-base-primary)`,
        backgroundColor: `var(--rs-color-background-base-primary)`,
      }}
    >
      <Flex align="center" gap="medium">
        <Text>{title}</Text>

        {headerEl}
      </Flex>

      <Flex align="center" gap={5} className="w-fit h-fit">
        {children}
      </Flex>
    </header>
  );
};
