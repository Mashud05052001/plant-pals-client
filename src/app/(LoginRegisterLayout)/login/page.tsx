import LoginPage from "@/src/components/modules/login/LoginPage";
import { getOAuthProviders } from "@/src/utils/oauth";

export default async function Page() {
  // Google / GitHub buttons appear only when they're set up on the server
  const socialProviders = await getOAuthProviders();
  return (
    <div>
      <LoginPage socialProviders={socialProviders} />
    </div>
  );
}
