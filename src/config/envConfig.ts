const envConfig = {
  noProfilePic: process.env.NEXT_PUBLIC_NO_PROFILE_PICTURE,
  superAdminEmail: process.env.NEXT_PUBLIC_SUPER_ADMIN_EMAIL,
  baseAPI: process.env.NEXT_PUBLIC_BASE_API,
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
  // inbox that receives messages from the Contact Us form
  contactUsEmail: process.env.NEXT_PUBLIC_CONTACT_US_EMAIL,
};

export default envConfig;
