type CtaButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "pill";
  fullWidth?: boolean;
};

export function CtaButton({
  children,
  href = "#contact",
  variant = "primary",
  fullWidth = false
}: CtaButtonProps) {
  const className = `cta-button cta-button--${variant}${fullWidth ? " cta-button--full" : ""}`;

  return (
    <a className={className} href={href}>
      {children}
    </a>
  );
}
