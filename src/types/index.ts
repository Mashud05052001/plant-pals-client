export * from "./response.types";
export * from "./responseData.types";

import { ReactNode, SVGProps } from "react";

export type TImagesFile = { file: File; id: number };
export type TImagesPreview = { url: string | ArrayBuffer | null; id: number };

export type TJwtUser = {
  // present in tokens issued after the email-privacy update
  _id?: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
  profilePicture: string;
  iat: number;
  exp: number;
};

export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

export type TChildrenProps = {
  children: ReactNode;
  className?: string;
};
