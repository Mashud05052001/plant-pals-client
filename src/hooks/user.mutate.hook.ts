import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useActionMutation as useMutation } from "../utils/actionMutation";
import { FieldValues } from "react-hook-form";
import { toast } from "sonner";
import {
  changeUserRoleService,
  createPayment,
  deleteUserService,
  followUserService,
  updateMeService,
  updateProfilePicture,
} from "../services/user.mutate.service";
import axiosInstance from "../lib/axiosInstance";
import { TAllUser, TSuccessWithMeta } from "../types";

export const ADMIN_USERS_PAGE_SIZE = 10;

export const useChangeUserRole = () => {
  const queryClient = useQueryClient();
  return useMutation<any, Error, string, unknown>({
    mutationKey: ["CHANGE_USER_ROLE"],
    mutationFn: async (userID: string) => await changeUserRoleService(userID),
    onSuccess: () => {
      toast.success("User role changed successfully");
      // refresh every page of the admin user list
      queryClient.invalidateQueries({ queryKey: ["ADMIN_USERS"] });
    },
    onError: (error) => {
      toast.error(`Failed to change user role. ${error?.message}`);
    },
  });
};

// Admin user list with paging + search (the server sends 10 per page)
export const useGetAllUsersForAdmin = (page = 1, searchTerm = "") => {
  return useQuery({
    queryKey: ["ADMIN_USERS", page, searchTerm],
    keepPreviousData: true,
    queryFn: async () => {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(ADMIN_USERS_PAGE_SIZE),
      });
      if (searchTerm) params.set("searchTerm", searchTerm);
      const response = await axiosInstance.get(`/users/all?${params}`);
      const userData = response?.data as TSuccessWithMeta<TAllUser[]>;
      return userData?.data;
    },
  });
};

export const useUpdateMe = () => {
  return useMutation<any, Error, FieldValues, unknown>({
    mutationKey: ["UPDATE_ME"],
    mutationFn: async (payload: FieldValues) => await updateMeService(payload),
    onSuccess: () => {
      toast.success("User profile updated successfully");
    },
    onError: (error) => {
      toast.error(`Failed to update profile. ${error?.message}`);
    },
  });
};

export const useUpdateProfilePicture = () => {
  return useMutation<any, Error, FormData, unknown>({
    mutationKey: ["UPDATE_PROFILE_PICTURE"],
    mutationFn: async (payload: FormData) =>
      await updateProfilePicture(payload),
    onSuccess: () => {
      toast.success("Profile picture updated successfully");
    },
    onError: (error) => {
      toast.error(`Failed to update profile picture. ${error?.message}`);
    },
  });
};

export const useFollowUser = () => {
  return useMutation<any, Error, string, unknown>({
    mutationKey: ["FOLLOW_USER"],
    mutationFn: async (secondPersonId: string) => {
      return await followUserService(secondPersonId);
    },
    onSuccess: (data) => {
      toast.success(data?.data?.message || "Successfully complete");
    },
    onError: (error) => {
      toast.error(`Failed to follow user. ${error?.message}`);
    },
  });
};

export const useDeleteUser = () => {
  return useMutation<any, Error, string, unknown>({
    mutationKey: ["DELETE_USER"],
    mutationFn: async (userId: string) => await deleteUserService(userId),
    onSuccess: () => {
      toast.success("User deleted successfully");
    },
    onError: (error) => {
      toast.error(`Failed to delete user. ${error?.message}`);
    },
  });
};

export const useCreatePayment = () => {
  return useMutation<
    any,
    Error,
    {
      customerPhone: string;
      cancleUrl: string;
      totalAmount: number;
    },
    unknown
  >({
    mutationKey: ["CREATE_PAYMENT"],
    mutationFn: async (payload) => await createPayment(payload),
    onError: (error) => {
      toast.error(`Payment initiating failed. ${error?.message}`);
    },
  });
};
