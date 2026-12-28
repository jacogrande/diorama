import { SeparatorContainer, SeparatorLink, Separator } from '@kit/separator';

export default function ExampleSeparator() {
  return (
    <SeparatorContainer>
      <SeparatorLink href="#">Home</SeparatorLink>
      <SeparatorLink href="#">Pricing</SeparatorLink>
      <SeparatorLink href="#">Blog</SeparatorLink>
      <SeparatorLink href="#">Support</SeparatorLink>

      <Separator orientation="vertical" />

      <SeparatorLink href="#">Log in</SeparatorLink>
      <SeparatorLink href="#">Sign up</SeparatorLink>
    </SeparatorContainer>
  );
}
