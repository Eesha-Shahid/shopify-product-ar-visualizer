import { InlineBannerProps } from "./types";

const InlineBanner = ({
  message,
  tone,
  children
}: InlineBannerProps) => {
  return (
    <s-banner tone={tone}>
      {message}
    </s-banner>
  );
};

export default InlineBanner;
