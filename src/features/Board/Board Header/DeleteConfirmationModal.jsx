"use client";

import { Button } from "@mui/material";
import Portal from "../../../components/Portal";

function DeleteConfirmationModal({ deleteBoard, closeModal, isLoading }) {
  return (
    <Portal>
      <div className="fixed inset-0 z-9999 bg-black/70 flex items-center justify-center">
        <div className="bg-white rounded-lg p-6 w-3/12">
          Are you sure want to permanently delete the board? This action
          can&apos;t be undone.
          <div className="flex items-center justify-between mt-4">
            <Button onClick={closeModal}>Cancel</Button>
            <Button
              variant="contained"
              onClick={deleteBoard}
              disabled={isLoading}
            >
              Delete
            </Button>
          </div>
        </div>
      </div>
    </Portal>
  );
}

export default DeleteConfirmationModal;
