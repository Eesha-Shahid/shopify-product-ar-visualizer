import { ToneValue } from "app/constants/enums";
import { Typography } from "..";
import { useEffect, useState } from "react";

interface PricingCardProps {
  title: string;
  price: number;
  features: string[];
  period: string;
  featuredText: string | undefined;
  isCurrent: boolean;
  fetcherState: "idle" | "loading" | "submitting";
  confirmationUrl: string | null
  onClick: () => void;
  resetTrigger?: boolean;
}

const PricingCard = ({
  title,
  price,
  features,
  period,
  featuredText,
  isCurrent,
  fetcherState,
  confirmationUrl,
  onClick,
  resetTrigger
}: PricingCardProps) => {
  const [isClicked, setIsClicked] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const isHighlighted = !!confirmationUrl
  const isDisabled = isCurrent;

  useEffect(() => {
    if (fetcherState != 'idle' && isClicked) setIsLoading(true)
  }, [fetcherState, isClicked])

  useEffect(() => {
    if (!confirmationUrl) {
      setIsClicked(false);
      setIsLoading(false);
    }
  }, [confirmationUrl])

  useEffect(() => {
    if (resetTrigger) {
      setIsClicked(false);
      setIsLoading(false);
    }
  }, [resetTrigger])

  return (
    <div
      style={{
        boxShadow: featuredText ? "0px 0px 15px 4px #CDFEE1" : "none",
        borderRadius: ".75rem",
        position: "relative",
        zIndex: "0",
      }}
    >
      {featuredText && (
        <div
          style={{
            position: "absolute",
            top: "-10px",
            right: "20px",
            zIndex: "100",
          }}
        >
          <s-badge tone={ToneValue.Success} color="strong">
            {featuredText}
          </s-badge>
        </div>
      )}
      <s-box
        padding="large-300"
        border="base"
        borderRadius="large-200"
        background="base"
      >
        <s-stack direction="block" gap="large-200">
          <s-stack gap="large-500">
            <Typography type="paragraph" size="xl" text={title} />
            <s-stack gap="large">
              <s-stack direction="inline" gap="small" alignItems="center">
                <Typography type="heading" size="2xl" text={`$${price}`} />
                <s-stack>
                  <Typography
                    type="paragraph"
                    size="xs"
                    tone="subdued"
                    text="USD"
                  />
                  <Typography
                    type="paragraph"
                    size="xs"
                    tone="subdued"
                    text={`/${period}`}
                  />
                </s-stack>
              </s-stack>

              {confirmationUrl ? (
                <button
                  onClick={() => window.open(confirmationUrl, "_blank")}
                  className="plan-btn trigger"
                  style={{
                    border: "none",
                    boxShadow:
                      "0px -1px 0px 1px rgba(12, 81, 50, 0.8) inset, 0px 0px 0px 1px rgba(19, 111, 69, 0.8) inset, 0px 0.5px 0px 1.5px rgba(255, 255, 255, 0.251) inset",
                    width: "100%",
                    padding: "0.55rem",
                    borderRadius: "0.58rem",
                    cursor: "pointer",
                    backgroundColor: "rgba(4, 123, 93, 1)",
                    color: "white",
                    transition:
                      "background-color 150ms ease, box-shadow 150ms ease, transform 120ms ease",
                  }}
                  type="button"
                >
                  Confirm Payment
                </button>
              ) : (
                <button
                  disabled={isDisabled}
                  onClick={() => {
                    if (isDisabled) return;
                    setIsClicked(true);
                    onClick();
                  }}
                  className={`plan-btn ${isDisabled || isHighlighted ? "secondary" : "primary"}`}
                  style={{
                    border: isDisabled
                      ? "rgb(48, 48, 48)"
                      : isLoading
                        ? "none"
                        : !isHighlighted
                          ? "none"
                          : "rgb(48, 48, 48)",
                    boxShadow: isDisabled
                      ? "0px -1px 0px 0px #b5b5b5 inset, 0px 0px 0px 1px rgba(0, 0, 0, 0.1) inset, 0px 0.5px 0px 1.5px #FFF inset"
                      : !isHighlighted
                        ? "0px -1px 0px 1px rgba(0, 0, 0, 0.8) inset, 0px 0px 0px 1px rgba(48, 48, 48, 1) inset, 0px 0.5px 0px 1.5px rgba(255, 255, 255, 0.25) inset"
                        : "0px -1px 0px 0px #b5b5b5 inset, 0px 0px 0px 1px rgba(0, 0, 0, 0.1) inset, 0px 0.5px 0px 1.5px #FFF inset",
                    width: "100%",
                    padding: "0.55rem",
                    borderRadius: "0.58rem",
                    cursor: isDisabled
                      ? "default"
                      : !isHighlighted
                        ? "pointer"
                        : "default",
                    backgroundColor: isDisabled
                      ? "rgba(0, 0, 0, 0.05)"
                      : isLoading
                        ? "rgba(66, 66, 66, 1)"
                        : !isHighlighted
                          ? "rgb(48, 48, 48)"
                          : "rgba(0, 0, 0, 0.05)",
                    color: isDisabled
                      ? "rgba(121, 121, 121, 1)"
                      : !isHighlighted
                        ? "white"
                        : "rgba(121, 121, 121, 1)",
                    transition:
                      "background-color 150ms ease, box-shadow 150ms ease, transform 120ms ease",
                  }}
                  type="button"
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: "3px",
                    }}
                  >
                    {isLoading && isClicked && (
                      <span className="spinner">
                        <s-icon type="corner-pill" />
                      </span>
                    )}
                    {isHighlighted ? "Current" : `Select`} Plan
                  </div>
                </button>
              )}
              <style>{`
              .plan-btn.trigger:hover {
                background-color: rgba(0, 97, 78, 1) !important;
              }

              .plan-btn.primary:hover {
                background-color: rgba(66, 66, 66, 1) !important;
              }
              .spinner {
                display: inline-block;
                width: 6px;
                height: 6px;
                animation: spin 0.8s linear infinite;
              }

              @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
            `}</style>
            </s-stack>
          </s-stack>

          <s-divider />

          <s-unordered-list>
            {features.map((feature) => (
              <s-list-item key={feature}>{feature}</s-list-item>
            ))}
          </s-unordered-list>
        </s-stack>
      </s-box>
    </div>
  );
};

export default PricingCard;
