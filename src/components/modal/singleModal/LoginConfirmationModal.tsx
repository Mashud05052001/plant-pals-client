"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ModalContainer from "../ModalContainer";

type TProps = {
  children: React.ReactNode;
  // where to come back to after logging in (defaults to the current page)
  redirect?: string;
};

const LoginConfirmationModal = ({ children, redirect }: TProps) => {
  const [openModal, setOpenModal] = useState(false);
  const pathname = usePathname();
  const backTo = encodeURIComponent(redirect || pathname || "/");

  return (
    <div className="relative">
      <ModalContainer
        isOpen={openModal}
        setIsOpen={setOpenModal}
        triggerElement={children}
        title={"Log in to continue"}
        outsideClickToCloseModal={true}
        hideCloseButton={false}
        placement="center"
        size="md"
      >
        <div className="text-left">
          <p className="text-gray-600 dark:text-gray-300">
            Voting, saving favourites, commenting and following are for Plant Pals
            members. Log in, or create a free account, and you&apos;ll come right
            back to this page.
          </p>

          <div className="mt-8 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={() => setOpenModal(false)}
              className="rounded-full px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Not now
            </button>
            <Link
              href={`/register?redirect=${backTo}`}
              className="rounded-full border border-common-200 px-5 py-2.5 text-sm font-semibold text-common-800 transition hover:bg-common-50 dark:border-gray-700 dark:text-common-200 dark:hover:bg-gray-800"
            >
              Create account
            </Link>
            <Link
              href={`/login?redirect=${backTo}`}
              className="rounded-full bg-common-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-common-600/20 transition hover:bg-common-700 dark:bg-common-500 dark:text-common-950"
            >
              Log in
            </Link>
          </div>
        </div>
      </ModalContainer>
    </div>
  );
};

export default LoginConfirmationModal;
