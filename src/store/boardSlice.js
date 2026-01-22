import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  dropDownAction: "", // 'background' || 'about' || 'addMenu
  view: "board", //'table' || 'board'
  selectedTask: {},
  activeBoard: null,
  loadingBoard: false,
  modal: {
    isOpen: false,
    type: null, // 'task' || 'switch'
  },
  filterOptions: {
    dueDate: [
      { checked: false, value: "No due dates" },
      { checked: false, value: "Overdue" },
      { checked: false, value: "Due tomorrow" },
    ],
    label: [],
  },
  allTasks: [],
};

export const boardSlice = createSlice({
  name: "board",
  initialState,
  reducers: {
    setDropDownAction(state, action) {
      state.dropDownAction = action.payload;
    },
    setView(state, action) {
      state.view = action.payload;
    },
    openDialog(state, action) {
      state.modal = {
        isOpen: true,
        type: action.payload,
      };
    },
    setLoadingBoard(state, action) {
      state.loadingBoard = action.payload;
    },
    closeDialog(state) {
      state.modal = {
        isOpen: false,
        type: null,
      };
    },
    setSelectedTask(state, action) {
      state.selectedTask = action.payload;
    },
    setActiveBoard(state, action) {
      state.activeBoard = action.payload;
    },
    setFilterOptions(state, action){
      if(Array.isArray(action.payload)){
        state.filterOptions.label = action.payload;
        return;
      }
      const {itemKey, index} = action.payload;
      state.filterOptions[itemKey][index].checked = !state.filterOptions[itemKey][index].checked
    },
    setAllTasks(state, action){
      state.allTasks = action.payload
    }
  },
});

export const boardActions = boardSlice.actions;
