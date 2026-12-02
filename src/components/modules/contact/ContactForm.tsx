"use client";
import { FieldValues, SubmitHandler } from "react-hook-form";
import PPForm from "../../UI/form/PPForm";
import PPInput from "../../UI/form/PPInput";
import PPTextarea from "../../UI/form/PPTextArea";
import PPButton from "../../UI/button/PPButton";
import { sendEmailSchema } from "@/src/schemas/post.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSendContactEmail } from "@/src/hooks/auth.mutate.hook";

const ContactForm = () => {
  const { mutate: handleSendEmail, isLoading } = useSendContactEmail();

  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    // The server always delivers contact messages to its own inbox
    // (CONTACT_US_EMAIL on the server), so no recipient is sent from here.
    handleSendEmail({
      userName: data.name,
      userEmail: data.email,
      message: data.message,
    });
  };
  return (
    <PPForm onSubmit={onSubmit} resolver={zodResolver(sendEmailSchema)}>
      <div className="grid gap-6">
        <PPInput name="name" label="Enter Name" type="text" />
        <PPInput name="email" label="Enter Email" type="email" />
        <PPTextarea name="message" label="Enter Your Message" />
      </div>
      <div>
        <PPButton
          buttonText="Send Email"
          buttonType="submit"
          className="mt-10"
          isLoading={isLoading}
        />
      </div>
    </PPForm>
  );
};

export default ContactForm;
