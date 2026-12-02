"use client";
import { Input } from "@nextui-org/input";
import { useState } from "react";
import {
  Controller,
  ControllerRenderProps,
  FieldValues,
} from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { botanicalFieldClassNames, fieldErrorClass } from "./fieldStyles";

type TProps = {
  name: string;
  label: string;
  type: "email" | "password" | "text";
  variant?: "flat" | "bordered" | "underlined" | "faded";
  size?: "sm" | "md" | "lg";
  className?: string;
};

export default function PPInput({
  name,
  label,
  type,
  variant = "bordered",
  size = "md",
  className,
}: TProps) {
  const [isVisible, setIsVisible] = useState(false);

  const generateInput = (
    field: ControllerRenderProps<FieldValues, string>,
    hasError: boolean
  ) => {
    const { value, ...restField } = field;
    const inputValue = value || "";
    const common = {
      value: inputValue,
      ...restField,
      size,
      label,
      variant,
      isInvalid: hasError,
      className: className || "",
      classNames: botanicalFieldClassNames,
    };
    if (type === "password") {
      return (
        <Input
          {...common}
          type={isVisible ? "text" : "password"}
          endContent={
            <button
              className="rounded-md p-1 text-gray-400 transition-colors hover:text-common-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-common-400"
              type="button"
              onClick={() => setIsVisible(!isVisible)}
              aria-label={isVisible ? "Hide password" : "Show password"}
            >
              {isVisible ? (
                <FaEyeSlash className="pointer-events-none text-lg" />
              ) : (
                <FaEye className="pointer-events-none text-lg" />
              )}
            </button>
          }
        />
      );
    }
    return <Input {...common} type={type} />;
  };
  return (
    <Controller
      name={name}
      render={({ field, fieldState: { error } }) => (
        <div className="relative">
          {generateInput(field, !!error)}
          {error && (
            <div role="alert" className={fieldErrorClass}>
              {error.message}
            </div>
          )}
        </div>
      )}
    />
  );
}
