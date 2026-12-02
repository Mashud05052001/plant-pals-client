"use client";

import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { getCurrentUser } from "../services/auth.mutate.service";
import { TChildrenProps, TJwtUser } from "../types";

type TUserContextProps = {
  user: TJwtUser | null;
  isLoading: boolean;
  setUser: Dispatch<SetStateAction<TJwtUser | null>>;
  setIsLoading: Dispatch<SetStateAction<boolean>>;
};

const UserContext = createContext<TUserContextProps | undefined>(undefined);

const UserProvider = ({ children }: TChildrenProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<null | TJwtUser>(null);
  const handleUser = async () => {
    const user = await getCurrentUser();
    setUser(user);
    setIsLoading(false);
  };
  // also re-check on every page change, so the navbar updates right after
  // login/logout redirects (which keep this provider mounted)
  const pathname = usePathname();
  useEffect(() => {
    handleUser();
  }, [isLoading, pathname]);

  return (
    <UserContext.Provider value={{ isLoading, user, setUser, setIsLoading }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUserProvider = () => {
  const context = useContext(UserContext);
  if (!context)
    throw new Error(
      "useUserProvider hook must be inside of User Context Provider"
    );
  return context;
};

export default UserProvider;
