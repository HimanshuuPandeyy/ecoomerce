import { useToast} from "@chakra-ui/react";
export const useSafeToast = () => {
  const toast = useToast();

  const safeToast = (options) => {
    // Clear previous toasts before showing new one
    toast.closeAll();
    toast(options);
  };

  return safeToast;
};