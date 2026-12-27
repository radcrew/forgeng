import { AuthShell } from "@features/auth";

const AuthLayout = ({ children }: { children: React.ReactNode }) => <AuthShell>{children}</AuthShell>;

export default AuthLayout;
