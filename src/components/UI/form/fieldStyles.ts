// Shared look for NextUI inputs/textareas in the "Fresh Botanical" theme
export const botanicalFieldClassNames = {
  label: "text-gray-600 dark:text-gray-400 group-data-[filled-within=true]:text-common-700 dark:group-data-[filled-within=true]:text-common-300",
  input: "text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400",
  inputWrapper: [
    "rounded-xl border-1 shadow-none",
    "border-common-200 bg-white",
    "data-[hover=true]:border-common-300",
    "group-data-[focus=true]:border-common-500 group-data-[focus=true]:ring-4 group-data-[focus=true]:ring-common-100",
    "dark:border-gray-700 dark:bg-gray-900 dark:data-[hover=true]:border-gray-600",
    "dark:group-data-[focus=true]:border-common-400 dark:group-data-[focus=true]:ring-common-900/60",
  ].join(" "),
};

export const fieldErrorClass =
  "absolute left-2 bottom-[-1.35rem] overflow-hidden text-ellipsis whitespace-nowrap text-xs font-medium text-danger";
