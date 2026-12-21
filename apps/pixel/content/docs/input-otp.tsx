import { InputOtpAlphanumericDemo } from "@/components/docs/examples/input-otp-alphanumeric-demo";
import { InputOtpControlledDemo } from "@/components/docs/examples/input-otp-controlled-demo";
import { InputOtpDisabledDemo } from "@/components/docs/examples/input-otp-disabled-demo";
import { InputOtpFormDemo } from "@/components/docs/examples/input-otp-form-demo";
import { InputOtpFourDigitsDemo } from "@/components/docs/examples/input-otp-four-digits-demo";
import { InputOtpInvalidDemo } from "@/components/docs/examples/input-otp-invalid-demo";
import { InputOtpPatternDemo } from "@/components/docs/examples/input-otp-pattern-demo";
import { InputOtpRtlDemo } from "@/components/docs/examples/input-otp-rtl-demo";
import { InputOtpSeparatorDemo } from "@/components/docs/examples/input-otp-separator-demo";
import { RtlPreview } from "@/components/docs/language-selector";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import type { DocVariant } from "@/content/docs/registry";

export const title = "Input OTP";
export const description =
  "An accessible one-time password input with copy-paste functionality.";

export const links = {
  shadcn: "https://ui.shadcn.com/docs/components/input-otp",
};

export const variants: DocVariant[] = [
  {
    code: `import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

export function InputOTPDemo() {
  return (
    <InputOTP maxLength={6}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
}`,
    description: "A six digit one-time password input split into two groups.",
    id: "default",
    preview: (
      <InputOTP maxLength={6}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
    ),
    title: "Default",
  },
  {
    description:
      "Use the pattern prop to define a custom pattern for the OTP input.",
    id: "pattern",
    preview: <InputOtpPatternDemo />,
    source: "input-otp-pattern-demo",
    title: "Pattern",
  },
  {
    description:
      "Use the <InputOTPSeparator /> component to add a separator between input groups.",
    id: "separator",
    preview: <InputOtpSeparatorDemo />,
    source: "input-otp-separator-demo",
    title: "Separator",
  },
  {
    description: "Use the disabled prop to disable the input.",
    id: "disabled",
    preview: <InputOtpDisabledDemo />,
    source: "input-otp-disabled-demo",
    title: "Disabled",
  },
  {
    description: "Use the value and onChange props to control the input value.",
    id: "controlled",
    preview: <InputOtpControlledDemo />,
    source: "input-otp-controlled-demo",
    title: "Controlled",
  },
  {
    description: "Use aria-invalid on the slots to show an error state.",
    id: "invalid",
    preview: <InputOtpInvalidDemo />,
    source: "input-otp-invalid-demo",
    title: "Invalid",
  },
  {
    description:
      "A common pattern for PIN codes. This uses the pattern={REGEXP_ONLY_DIGITS} prop.",
    id: "four-digits",
    preview: <InputOtpFourDigitsDemo />,
    source: "input-otp-four-digits-demo",
    title: "Four Digits",
  },
  {
    description:
      "Use REGEXP_ONLY_DIGITS_AND_CHARS to accept both letters and numbers.",
    id: "alphanumeric",
    preview: <InputOtpAlphanumericDemo />,
    source: "input-otp-alphanumeric-demo",
    title: "Alphanumeric",
  },
  {
    description:
      "To enable RTL support in shadcn/ui, see the RTL configuration guide.",
    id: "rtl",
    preview: (
      <RtlPreview>
        <InputOtpRtlDemo />
      </RtlPreview>
    ),
    source: "input-otp-rtl-demo",
    title: "RTL",
  },
  {
    description: 'styleName="base-nova"',
    id: "form",
    preview: <InputOtpFormDemo />,
    source: "input-otp-form-demo",
    title: "Form",
  },
];
