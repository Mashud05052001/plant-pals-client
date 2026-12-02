"use client";

import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
} from "@nextui-org/react";
import { Dispatch, ReactNode, SetStateAction } from "react";

type TProps = {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  triggerElement: ReactNode;
  children: ReactNode;
  title: string;
  outsideClickToCloseModal?: boolean;
  hideCloseButton?: boolean;
  placement?: "bottom" | "bottom-center" | "center" | "top" | "top-center";
  backdrop?: "opaque" | "blur" | "transparent";
  size?:
    | "xs"
    | "sm"
    | "md"
    | "lg"
    | "xl"
    | "2xl"
    | "3xl"
    | "4xl"
    | "5xl"
    | "full";
};

const ModalContainer = ({
  isOpen,
  placement = "center",
  setIsOpen,
  triggerElement: openModalDiv = <Button>Open Modal</Button>,
  title,
  outsideClickToCloseModal = true,
  hideCloseButton = false,
  size = "md",
  backdrop = "blur",
  children,
}: TProps) => {
  const handleOpen = () => setIsOpen(true);
  const handleClose = () => {
    if (outsideClickToCloseModal) setIsOpen(false);
  };

  return (
    <div>
      {/* Modal Open Button */}
      <div
        onClick={handleOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            // was `handleOpen;` (never called), so keyboard users could not open modals
            e.preventDefault();
            handleOpen();
          }
        }}
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className="rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-common-400"
      >
        {openModalDiv}
      </div>
      <Modal
        size={size}
        isOpen={isOpen}
        onClose={handleClose}
        backdrop={backdrop}
        hideCloseButton={hideCloseButton}
        placement={placement}
        className="z-50"
        scrollBehavior="inside"
      >
        <ModalContent className="rounded-3xl border border-common-100 px-2 py-3 dark:border-gray-800 dark:bg-gray-900">
          {() => (
            <>
              <ModalHeader className="flex flex-col gap-1 font-display text-2xl font-semibold text-common-900 dark:text-common-50">
                {title}
              </ModalHeader>
              <ModalBody>{children}</ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
};

export default ModalContainer;
