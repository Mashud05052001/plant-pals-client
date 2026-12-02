"use server";
import Footer from "@/src/components/shared/Footer";
import { Navbar } from "@/src/components/shared/navbar/Navbar";
import CommonContainer from "@/src/components/UI/container/CommonContainer";
import { getCurrentUserFromDB } from "@/src/services/auth.mutate.service";
import { ReactNode } from "react";

type TProps = {
  children: ReactNode;
};
export default async function Layout({ children }: TProps) {
  const userData = await getCurrentUserFromDB();
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar userInfo={userData?.data || null} />
      <CommonContainer className="mt-6 flex-grow px-4 pb-8 sm:mt-8 sm:px-6">
        {children}
      </CommonContainer>
      <Footer />
    </div>
  );
}
