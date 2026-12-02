"use client";
import adminLogo from "@/src/assets/verified.png";
import TableSkeleton from "@/src/components/shekeleton/TableSkeleton";
import envConfig from "@/src/config/envConfig";
import { useUserProvider } from "@/src/context/user.provider";
import {
  ADMIN_USERS_PAGE_SIZE,
  useChangeUserRole,
  useGetAllUsersForAdmin,
} from "@/src/hooks/user.mutate.hook";
import useDebounce from "@/src/hooks/debounce.hook";
import { TAllUser } from "@/src/types";
import {
  Button,
  Chip,
  Input,
  Pagination,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  Tooltip,
  User,
} from "@nextui-org/react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { FaLongArrowAltDown, FaLongArrowAltUp } from "react-icons/fa";
import { LuSearch } from "react-icons/lu";

const columns = [
  { name: "NAME", uid: "name" },
  { name: "EMAIL", uid: "email" },
  { name: "ROLE", uid: "role" },
  { name: "IS VERIFIED", uid: "verified" },
  { name: "ACTIONS", uid: "actions" },
];

type ColumnKey = keyof TAllUser | "actions" | "role" | "verified";

const ManageUsers = () => {
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const searchTerm = useDebounce(searchInput).trim();
  const { data: allUsersData, isLoading: alluserdataLoading } =
    useGetAllUsersForAdmin(page, searchTerm);
  const totalUsers = allUsersData?.meta?.totalData ?? 0;
  const totalPages = Math.max(
    1,
    Math.ceil(totalUsers / ADMIN_USERS_PAGE_SIZE)
  );
  // back to page 1 whenever the search changes
  useEffect(() => setPage(1), [searchTerm]);
  const { user: currentloginUser } = useUserProvider();
  const isMe = (userEmail: string) => userEmail === currentloginUser?.email;

  const {
    mutate: handleChangeUserRole,
    isLoading: isChangingRoleLoading,
    isSuccess,
  } = useChangeUserRole();
  const superAdminEmail = envConfig.superAdminEmail;

  const handleChangeRole = (userId: string, name: string) => {
    const confirm = window.confirm(
      `Are you sure to change ${name}'s person user role?`
    );
    if (confirm) {
      handleChangeUserRole(userId);
    }
  };

  const renderCell = useCallback(
    (user: TAllUser, columnKey: ColumnKey) => {
      switch (columnKey) {
        case "name":
          return (
            <Link
              href={`${isMe(user?.email) ? "/profile" : `/users/${user._id}`}`}
            >
              <div className="hover:bg-gray-100 duration-150 rounded-md">
                <User
                  avatarProps={{
                    radius: "lg",
                    src: user.profilePicture,
                  }}
                  name={<strong className="ml-2">{user?.name}</strong>}
                />
              </div>
            </Link>
          );
        case "email":
          return <p className="ml-2 text-sm">{user?.email}</p>;
        case "role":
          return (
            <Chip
              className="capitalize"
              color={user.role === "ADMIN" ? "success" : "warning"}
              size="sm"
              variant="flat"
            >
              {user?.role}
            </Chip>
          );
        case "verified":
          return (
            <Chip
              className="capitalize"
              color={user?.isVerified ? "success" : "warning"}
              size="sm"
              variant="flat"
            >
              {user?.isVerified ? "Verified" : "Not-Verified"}
            </Chip>
          );
        case "actions":
          // First check if the user is the super admin
          if (user?.email === superAdminEmail) {
            return (
              <div className="flex justify-center">
                <Tooltip
                  color="success"
                  content={`Super Admin`}
                  className="text-white"
                  closeDelay={50}
                >
                  <Image
                    src={adminLogo}
                    alt="Admin Logo"
                    width={28}
                    height={28}
                  />
                </Tooltip>
              </div>
            );
          }
          // Then check if the current user is trying to modify their own role
          if (user?.email === currentloginUser?.email) {
            return (
              <div className="flex justify-center">
                <Tooltip
                  color="danger"
                  content={`Cannot modify your own role`}
                  className="text-white"
                  closeDelay={50}
                >
                  <Image
                    src={adminLogo}
                    alt="Admin Logo"
                    width={28}
                    height={28}
                  />
                </Tooltip>
              </div>
            );
          } else {
            return (
              <div className="relative flex items-center gap-2 w-fit mx-auto">
                <Tooltip
                  color="danger"
                  content={`Change to ${
                    user.role === "ADMIN" ? "User" : "Admin"
                  }`}
                  className="text-white"
                  closeDelay={50}
                >
                  <Button
                    size="sm"
                    className="bg-gray-200 px-3 py-1 rounded-lg font-semibold cursor-pointer text-xs h-7"
                    isLoading={isChangingRoleLoading}
                    onClick={() => handleChangeRole(user?._id, user?.name)}
                  >
                    {user?.role === "ADMIN" ? (
                      <div className="flex ">
                        <FaLongArrowAltDown className="size-4" />
                        <p>Demote</p>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center">
                        <FaLongArrowAltUp className="size-4 " />
                        <p>Promote</p>
                      </div>
                    )}
                  </Button>
                </Tooltip>
              </div>
            );
          }
        default:
          return null;
      }
    },
    [
      handleChangeUserRole,
      isChangingRoleLoading,
      superAdminEmail,
      currentloginUser,
      isSuccess,
    ]
  );
  if (alluserdataLoading && !allUsersData) {
    return <TableSkeleton />;
  }
  const firstShown = totalUsers === 0 ? 0 : (page - 1) * ADMIN_USERS_PAGE_SIZE + 1;
  const lastShown = Math.min(page * ADMIN_USERS_PAGE_SIZE, totalUsers);
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Input
          aria-label="Search users by name or email"
          placeholder="Search by name or email…"
          value={searchInput}
          onValueChange={setSearchInput}
          isClearable
          onClear={() => setSearchInput("")}
          startContent={<LuSearch className="size-4 text-common-600" />}
          className="sm:max-w-xs"
          classNames={{ inputWrapper: "rounded-xl border border-common-100 bg-white shadow-none dark:border-gray-800 dark:bg-gray-900" }}
        />
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {totalUsers === 0
            ? "No users found"
            : `Showing ${firstShown}–${lastShown} of ${totalUsers} users`}
        </p>
      </div>

      <Table aria-label="Manage users table" className={isChangingRoleLoading ? "opacity-60" : ""}>
        <TableHeader columns={columns}>
          {(column) => (
            <TableColumn
              key={column.uid}
              align={column.uid === "actions" ? "center" : "start"}
            >
              {column?.name}
            </TableColumn>
          )}
        </TableHeader>
        <TableBody
          items={allUsersData?.data || []}
          emptyContent={searchTerm ? "No users match your search." : "No users yet."}
        >
          {(user) => (
            <TableRow key={user._id}>
              {(columnKey) => (
                <TableCell>{renderCell(user, columnKey as ColumnKey)}</TableCell>
              )}
            </TableRow>
          )}
        </TableBody>
      </Table>

      {totalPages > 1 && (
        <div className="flex justify-center">
          <Pagination
            aria-label="User list pages"
            total={totalPages}
            page={page}
            onChange={setPage}
            showControls
            color="success"
          />
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
