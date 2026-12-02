"use client";
import { Textarea } from "@nextui-org/input";
import { Controller } from "react-hook-form";
import { botanicalFieldClassNames, fieldErrorClass } from "./fieldStyles";

type TProps = {
  name: string;
  label: string;
  variant?: "flat" | "bordered" | "underlined" | "faded";
  size?: "sm" | "md" | "lg";
};

export default function PPTextarea({
  name,
  label,
  variant = "bordered",
  size = "md",
}: TProps) {
  return (
    <Controller
      name={name}
      render={({
        field: { value, onChange, onBlur },
        fieldState: { error },
      }) => (
        <div className="relative">
          <Textarea
            value={value || ""}
            onChange={onChange}
            onBlur={onBlur}
            size={size}
            label={label}
            variant={variant}
            minRows={4}
            isInvalid={!!error}
            classNames={botanicalFieldClassNames}
          />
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
