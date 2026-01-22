"use client";

import ActiveBoard from "@/features/Board/ActiveBoard";
import SwitchModal from "@/features/BoardSwitch/SwitchModal";
import TaskModal from "@/features/Board/Task/TaskModal";
import Modal from "@/components/Modal";
import NavBar from "@/components/NavBar";
import TabComponent from "@/features/BoardSwitch/TabComponent";
import { useSelector } from "react-redux";

function UserBoard() {
  const modal = useSelector((state) => state.board.modal);
  const selectedTask = useSelector((state) => state.board.selectedTask);

  return (
    <>
      <NavBar />
      <ActiveBoard />
      <TabComponent />
      {modal.isOpen && (
        <Modal modaltTitle={modal.type}>
          {modal.type === "task" ? (
            <TaskModal selectedTask={selectedTask} />
          ) : (
            <SwitchModal />
          )}
        </Modal>
      )}
      <div id="modal-root" />
    </>
  );
}

export default UserBoard;
