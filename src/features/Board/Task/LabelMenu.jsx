import MenuCard from "../../../components/MenuCard";
import { LABEL_COLORS } from "../../../utils/boardThemes";

export default function LabelMenu({
  position,
  onChangeLabel,
  onClose,
  setLabel = () => {},
  label = "",
  height = "",
}) {
  const handleClick = (item) => {
    onChangeLabel("label", item);
    setLabel(item);
    onClose();
  };
  return (
    <MenuCard
      position={position}
      cardTitle={label ? "Label" : "List theme"}
      onClose={onClose}
      height={height}
    >
      <div className="grid grid-cols-5 gap-2 mt-4 mb-6 m-4">
        {LABEL_COLORS.map((item) => (
          <div
            key={item}
            className={`h-10 w-10 ${item} rounded-full cursor-pointer ${
              label === item && `border border-gray-500`
            }`}
            onClick={() => handleClick(item)}
          ></div>
        ))}
      </div>
      <button
        className="w-fit p-1.5 bg-gray-300 border-none m-4"
        onClick={() => handleClick("")}
      >
        {label ? "Remove Label" : "Remove Theme"}
      </button>
    </MenuCard>
  );
}
