"use client";
import { FieldValues, SubmitHandler } from "react-hook-form";
import PPForm from "../../UI/form/PPForm";
import PPInput from "../../UI/form/PPInput";
import PPTextarea from "../../UI/form/PPTextArea";
import PPButton from "../../UI/button/PPButton";
import { sendEmailSchema } from "@/src/schemas/post.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSendContactEmail } from "@/src/hooks/auth.mutate.hook";
import { toast } from "sonner";
import envConfig from "@/src/config/envConfig";

const ContactForm = () => {
  const { mutate: handleSendEmail, isLoading } = useSendContactEmail();

  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    // Messages go to the site's contact inbox (NEXT_PUBLIC_CONTACT_US_EMAIL),
    // so the visitor is no longer asked for a second email address.
    const contactUsEmail = envConfig.contactUsEmail;
    if (!contactUsEmail) {
      toast.error("Contact form is not available right now. Please try later.");
      console.error("NEXT_PUBLIC_CONTACT_US_EMAIL is not set in .env");
      return;
    }
    handleSendEmail({
      userName: data.name,
      userEmail: data.email,
      message: data.message,
      sendToEmail: contactUsEmail,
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
