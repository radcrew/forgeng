import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AuthShell } from "@features/auth";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

// The email links (reset password, verify email) land here, in the same
// frame as the sign-in screens. The OAuth callback only redirects.
const AuthFlowLayout = ({ children }: { children: ReactNode }) => <AuthShell>{children}</AuthShell>;

export default AuthFlowLayout;
