import { create } from "zustand";

type TConfirmDialog = {
  title?: string;
  description?: string;
  action: () => void;
};

type TConfirmationStore = TConfirmDialog & {
  isOpen: boolean;
  onOpenChange: (_open: boolean) => void;
  withConfirmation: (dialog: TConfirmDialog) => void;
};

const initialDialogState = {
  title: "Are you absolutely sure?",
  description: "This action cannot be undone.",
  action: () => {},
};

const useConfirmation = create<TConfirmationStore>((set) => ({
  ...initialDialogState,
  isOpen: false,
  onOpenChange: (_open) => {
    if (_open) set({ isOpen: true });
    else set({ isOpen: false, ...initialDialogState });
  },
  withConfirmation: (dialog) =>
    set((state) => ({
      isOpen: true,
      action: dialog.action,
      title: dialog.title || state.title,
      description: dialog.description || state.description,
    })),
}));

export default useConfirmation;
