import AddCardButton from "../../components/AddCardButton";
import { getTasks } from "../../utils/taskUtils";
import { format } from "date-fns";

function TableView({ allTasks, handleTaskSelect, filterOptions }) {
  const tasks = getTasks(allTasks || [], "", filterOptions);
  return (
    <div className="flex flex-col h-full justify-between">
      <div className="bg-white rounded h-10/12 overflow-y-auto p-4">
        <table className="w-full">
          <thead className="border-b-2 border-b-gray-200 text-left">
            <tr>
              <th>Card</th>
              <th>List</th>
              <th>Label</th>
              <th>Due Date</th>
            </tr>
          </thead>
          <tbody>
            {tasks?.map((item) => (
              <tr
                key={item._id}
                className="border-b-2 cursor-pointer border-b-gray-200"
                onClick={() => handleTaskSelect(item)}
              >
                <td>{item.taskName}</td>
                <td>{item.listId.listName}</td>
                <td><div className={`${item.label ?? ""} h-4 w-10 rounded-md`}></div></td>
                <td>{item.dueDate && format(item.dueDate, "MMM dd")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AddCardButton />
    </div>
  );
}

export default TableView;
