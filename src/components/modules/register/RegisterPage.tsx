"use client";

import PPButton from "@/src/components/UI/button/PPButton";
import PPForm from "@/src/components/UI/form/PPForm";
import PPInput from "@/src/components/UI/form/PPInput";
import { registerValidationSchema } from "@/src/schemas/auth.schema";
import Link from "next/link";
import { FieldValues, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUserRegister } from "@/src/hooks/auth.mutate.hook";
import { useUserProvider } from "@/src/context/user.provider";
import { useSearchParams } from "next/navigation";
import { getSafeRedirect } from "@/src/utils/safeRedirect";
import { useEffect } from "react";
import { FaHome } from "react-icons/fa";

import type { TOAuthProviders } from "@/src/utils/oauth";
import SocialLoginButtons from "../login/SocialLoginButtons";

const RegisterPage = ({ socialProviders }: { socialProviders: TOAuthProviders }) => {
  const { setIsLoading: setUserLoading } = useUserProvider();
  const searchParams = useSearchParams();
  const redirect = getSafeRedirect(searchParams.get("redirect"));
  const {
    mutate: handleRegister,
    isLoading,
    error,
    isSuccess,
  } = useUserRegister();
  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    const registerUserData = {
      name: data.name,
      email: data.email,
      password: data.password,
      // the server action redirects here after setting the cookies
      redirectTo: redirect,
    };
    handleRegister(registerUserData);
  };
  useEffect(() => {
    if (isSuccess) {
      setUserLoading(true);
      // full page load so the navbar and middleware see the new login
      window.location.replace(redirect);
    }
  }, [isSuccess, redirect, isLoading]);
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
        <span className="eyebrow">🌿 Join the community</span>
        <h1 className="mt-4 text-3xl font-semibold text-common-900 sm:text-4xl dark:text-common-50">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Start sharing your plant journey in less than a minute.
        </p>

        <div className="mt-8">
          <SocialLoginButtons
            providers={socialProviders}
            redirect={redirect}
            action="Sign up"
          />
          <PPForm
            onSubmit={onSubmit}
            resolver={zodResolver(registerValidationSchema)}
          >
            <div className="space-y-7">
              <PPInput name="name" label="Full name" type="text" />
              <PPInput name="email" label="Email" type="email" />
              <PPInput name="password" label="Password" type="password" />
              <PPInput
                name="confirmPassword"
                label="Confirm password"
                type="password"
              />

              <div className="min-h-5 pt-1 text-xs">
                {error && (
                  <p role="alert" className="font-medium text-danger">
                    {error?.message}
                  </p>
                )}
              </div>

              <PPButton
                buttonText="Create account"
                buttonType="submit"
                isLoading={isLoading}
                fullWidth
                size="lg"
              />
            </div>
          </PPForm>
        </div>

        <p className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          Already have an account?
          <Link
            href={redirect === "/" ? "/login" : `/login?redirect=${redirect}`}
            className="ml-1 font-semibold text-common-700 underline-offset-4 hover:underline dark:text-common-300"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
