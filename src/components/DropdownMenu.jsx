function DropdownMenu({ menuList, position, onClose = () => {} }) {
  const handleClick = (e, menuItem) => {
    e.stopPropagation();
    onClose();
    menuItem.onClick(menuItem.action);
  };

  return (
    <div
      className={`absolute ${position} bg-white h-fit w-50 p-3 rounded shadow-xl z-40`}
    >
      <menu>
        {menuList.map((item) => {
          
          const { label, icon: Icon } = item
          return(
          <li
            key={label}
            className="hover:bg-gray-100 cursor-pointer p-1 z-40 flex items-center gap-1"
            onClick={(e) => handleClick(e, item)}
          >
            <Icon fontSize="small" /> {item.label}
          </li>
        )})}
      </menu>
    </div>
  );
}

export default DropdownMenu;
