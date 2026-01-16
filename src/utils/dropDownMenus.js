import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import ArchiveOutlinedIcon from "@mui/icons-material/ArchiveOutlined";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";
import ViewKanbanOutlinedIcon from "@mui/icons-material/ViewKanbanOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";

export const SETTINGS_MENU = [
  {
    action: "background",
    label: "Change Background",
    icon: ImageOutlinedIcon,
  },
  {
    action: "about",
    label: "About",
    icon: InfoOutlinedIcon,
  },
  {
    action: "archived",
    label: "Archived Items",
    icon: ArchiveOutlinedIcon,
  },
  {
    action: "activity",
    label: "Activity",
    icon: TimelineOutlinedIcon,
  },
];

export const VIEW_MENU = [
  {
    action: "table",
    label: "Table",
    icon: TableChartOutlinedIcon,
  },
  {
    action: "board",
    label: "Board",
    icon: ViewKanbanOutlinedIcon,
  },
  {
    action: "calendar",
    label: "Calendar",
    icon: CalendarMonthOutlinedIcon,
  },
];

