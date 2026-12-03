"use client";
import { useUserProvider } from "@/src/context/user.provider";
import { useUserLogin } from "@/src/hooks/auth.mutate.hook";
import { useSearchParams } from "next/navigation";
import { getSafeRedirect } from "@/src/utils/safeRedirect";

import { loginValidationSchema } from "@/src/schemas/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useEffect } from "react";
import { FieldValues, SubmitHandler } from "react-hook-form";
import ForgetPasswordModal from "../../modal/forgetPasswordModal/ForgetPasswordModal";
import PPButton from "../../UI/button/PPButton";
import PPForm from "../../UI/form/PPForm";
import PPInput from "../../UI/form/PPInput";
import { FaHome } from "react-icons/fa";
import type { TOAuthProviders } from "@/src/utils/oauth";
import SocialLoginButtons from "./SocialLoginButtons";

const LoginPage = ({ socialProviders }: { socialProviders: TOAuthProviders }) => {
  const searchParams = useSearchParams();
  const redirect = getSafeRedirect(searchParams.get("redirect"));
  // set by the Google/GitHub login routes when something went wrong
  const oauthError = searchParams.get("oauthError");
  const { setIsLoading: setUserLoading } = useUserProvider();
  const {
    mutate: handleLogin,
    isLoading: isLoginLoading,
    error,
    isSuccess,
  } = useUserLogin();
  // the server action redirects to `redirectTo` after setting the cookies
  const onSubmit: SubmitHandler<FieldValues> = (data) =>
    handleLogin({ ...data, redirectTo: redirect });

  useEffect(() => {
    if (isSuccess) {
      setUserLoading(true);
      // One full page load of the target page. (Before, router.push was
      // immediately followed by window.location.reload(), which reloaded
      // /login instead, so the user never reached the page they wanted.)
      // A full load also makes the navbar and middleware see the new login.
      window.location.replace(redirect);
    }
  }, [isSuccess, redirect, isLoginLoading]);

  return (
    <div className="animate-fade-up">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-common-700 dark:text-gray-400 dark:hover:text-common-300"
      >
        <FaHome className="size-4" />
        Back to home
      </Link>

      <div className="leaf-card p-7 sm:p-9">
        <span className="eyebrow">🌱 Welcome back</span>
        <h1 className="mt-4 text-3xl font-semibold text-common-900 sm:text-4xl dark:text-common-50">
          Log in to Plant Pals
        </h1>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Your garden friends missed you.
        </p>

        {oauthError && (
          <p
            role="alert"
            className="mt-6 rounded-xl border border-danger-200 bg-danger-50 px-4 py-3 text-sm font-medium text-danger-700 dark:border-danger-900/60 dark:bg-danger-900/20 dark:text-danger-400"
          >
            {oauthError}
          </p>
        )}

        <div className="mt-8">
          <SocialLoginButtons
            providers={socialProviders}
            redirect={redirect}
            action="Log in"
          />
          <PPForm
            onSubmit={onSubmit}
            resolver={zodResolver(loginValidationSchema)}
          >
            <div className="space-y-7">
              <PPInput name="email" label="Email" type="email" />
              <PPInput name="password" label="Password" type="password" />

              <div className="flex min-h-5 items-center justify-between gap-3 pt-1 text-xs">
                {error ? (
                  <p role="alert" className="font-medium text-danger">
                    {error?.message}
                  </p>
                ) : (
                  <span />
                )}
                <ForgetPasswordModal />
              </div>

              <PPButton
                buttonText="Log in"
                buttonType="submit"
                isLoading={isLoginLoading}
                fullWidth
                size="lg"
              />
            </div>
          </PPForm>
        </div>

        <p className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          New to Plant Pals?
          <Link
            href={
              redirect === "/"
                ? "/register"
                : `/register?redirect=${redirect}`
            }
            className="ml-1 font-semibold text-common-700 underline-offset-4 hover:underline dark:text-common-300"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
