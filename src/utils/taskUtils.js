import { isPast, isTomorrow } from "date-fns";

export const getTasks = (taskList, listId, filterOptions) => {
  const noDueDates = filterOptions.dueDate[0].checked;
  const dueTomorrow = filterOptions.dueDate[2].checked;
  const overDue = filterOptions.dueDate[1].checked;

  const selectedLabels = filterOptions.label
    .filter((item) => item.checked)
    .map((item) => item.value);

  let overallTasks = listId
    ? taskList
        .filter(
          (item) =>
            item.listId.listName.toUpperCase() === listId.toUpperCase() &&
            !item.archived
        )
        .sort((a, b) => a.order - b.order)
    : taskList.filter(item => !item.archived);

  if (selectedLabels.length > 0) {
    overallTasks = overallTasks.filter((item) =>
      selectedLabels.includes(item.label)
    );
  }

  if (noDueDates && !dueTomorrow && !overDue) {
    return overallTasks.filter((item) => !item.dueDate);
  } else if (dueTomorrow && !noDueDates && !overDue) {
    return overallTasks.filter((item) => isTomorrow(item.dueDate));
  } else if (noDueDates && dueTomorrow && !overDue) {
    return overallTasks.filter(
      (item) => !item.dueDate || isTomorrow(item.dueDate)
    );
  } else if (overDue && !noDueDates && !dueTomorrow) {
    return overallTasks.filter((item) => isPast(item.dueDate));
  } else if (overDue && noDueDates && !dueTomorrow) {
    return overallTasks.filter((item) => !item.dueDate || isPast(item.dueDate));
  } else if (overDue && dueTomorrow && !noDueDates) {
    return overallTasks.filter(
      (item) => isPast(item.dueDate) || isTomorrow(item.dueDate)
    );
  }
  return overallTasks;
};
