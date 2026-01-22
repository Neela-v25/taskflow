const ClosedBoardBanner = ({ boardId, isOwner, onUpdateBoard }) => {
  const handleClick = () => {
    onUpdateBoard(boardId, { isOpen: true });
  };
  return (
    <div className="text-center bg-gray-300 w-full p-1">
      This board is closed. Reopen the board to make changes.{" "}
      <span
        className={` ${isOwner && "underline cursor-pointer"}`}
        onClick={isOwner ? handleClick : null}
      >
        {isOwner ? "Reopen board" : "Only board owner can reopen the board"}
      </span>
    </div>
  );
};

export default ClosedBoardBanner;
