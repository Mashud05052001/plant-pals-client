"use client";
import { useUserPasswordChange } from "@/src/hooks/auth.mutate.hook";
import {
  changePasswordValidationSchema,
  setPasswordValidationSchema,
} from "@/src/schemas/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReactNode, useEffect, useState } from "react";
import { FieldValues, SubmitHandler } from "react-hook-form";
import PPButton from "../../UI/button/PPButton";
import PPForm from "../../UI/form/PPForm";
import PPInput from "../../UI/form/PPInput";
import ModalContainer from "../ModalContainer";

type TProps = {
  children: ReactNode;
  // false = Google/GitHub account without a password: "Set a password"
  hasPassword?: boolean;
};

const ChangePasswordModel = ({ children, hasPassword = true }: TProps) => {
  const [openModal, setOpenModal] = useState(false);
  const {
    mutate: handleChangePassword,
    isLoading,
    isSuccess,
    error,
  } = useUserPasswordChange();

  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    handleChangePassword(
      hasPassword
        ? { oldPassword: data.oldPassword, newPassword: data.newPassword }
        : { newPassword: data.newPassword }
    );
  };
  useEffect(() => {
    if (isSuccess) {
      setOpenModal(false);
    }
  }, [isSuccess]);
  return (
    <div className="relative">
      <ModalContainer
        isOpen={openModal}
        setIsOpen={setOpenModal}
        triggerElement={children}
        title={hasPassword ? "Change Password" : "Set a Password"}
        backdrop="opaque"
        outsideClickToCloseModal={true}
        hideCloseButton={false}
        placement="top"
      >
        <PPForm
          onSubmit={onSubmit}
          resolver={zodResolver(
            hasPassword ? changePasswordValidationSchema : setPasswordValidationSchema
          )}
        >
          {hasPassword ? (
            <div className="space-y-4">
              <PPInput label="Old Password" type="password" name="oldPassword" />
              <PPInput label="New Password" type="password" name="newPassword" />
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                You signed up with Google or GitHub. Set a password to also log in
                with your email.
              </p>
              <PPInput label="New Password" type="password" name="newPassword" />
              <PPInput label="Confirm Password" type="password" name="confirmPassword" />
            </div>
          )}
          <div className="relative">
            {error && (
              <small className="font-medium absolute top-6 text-red-600">
                {error?.message}
              </small>
            )}
          </div>
          <PPButton
            buttonText={hasPassword ? "Change Password" : "Set Password"}
            className="mt-16"
            isLoading={isLoading}
          />
        </PPForm>
      </ModalContainer>
    </div>
  );
};

export default ChangePasswordModel;
