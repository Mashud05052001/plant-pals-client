import RegisterPage from "@/src/components/modules/register/RegisterPage";
import { getOAuthProviders } from "@/src/utils/oauth";

export default async function Page() {
  // Google / GitHub buttons appear only when they're set up on the server
  const socialProviders = await getOAuthProviders();
  return (
    <div>
      <RegisterPage socialProviders={socialProviders} />
    </div>
  );
}
