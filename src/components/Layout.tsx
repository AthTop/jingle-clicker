import type { ReactNode } from "react";

interface LayoutProps {
  children?: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return <div className="flex min-h-screen flex-col">{children}</div>;
};

export default Layout;
