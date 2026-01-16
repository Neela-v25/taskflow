// export const BOARD_THEMES = [
//   "bg-linear-to-b from-[#0C1D68] to-[#C7408E]",
//   "bg-linear-to-r from-red-500 to-orange-500",
//   "bg-linear-to-r from-cyan-700 via-blue-500 to-indigo-600",
//   "bg-linear-to-r from-cyan-400 via-blue-400 to-indigo-400",
//   "bg-linear-to-r from-rose-400 to-red-500",
//   "bg-linear-to-r from-pink-500 to-rose-500",
//   "bg-linear-to-r from-amber-200 to-yellow-400",
//   "bg-linear-to-r from-amber-500 to-pink-500",
//   "bg-linear-to-r from-violet-200 to-pink-200",
//   "bg-linear-to-r from-blue-200 to-cyan-200",
//   "bg-linear-to-r from-teal-200 to-teal-500",
//   "bg-linear-to-r from-lime-400 to-lime-500",
//   "bg-linear-to-r from-teal-400 to-yellow-200",
//   "bg-linear-to-r from-fuchsia-500 to-cyan-500",
//   "bg-linear-to-r from-emerald-500 to-emerald-900",
//   "bg-linear-to-r from-slate-500 to-slate-800",
//   "bg-linear-to-r from-gray-800 via-blue-700 to-gray-900",
//   "bg-linear-to-r from-purple-500 via-indigo-500 to-blue-500",
// ];

export const LABEL_COLORS = [
  "bg-red-500",
  "bg-orange-500",
  "bg-amber-500",
  "bg-yellow-500",
  "bg-lime-500",
  "bg-green-500",
  "bg-emerald-500",
  "bg-blue-500",
  "bg-indigo-500",
  "bg-purple-500"
]


/**
 * Trello-inspired board themes
 * Background = visual
 * Mode = semantic (drives UI colors)
 */

export const BOARD_THEMES = [
  // 🔵 Trello classics
  {
    id: "trello-blue",
    name: "Trello Blue",
    background: "bg-linear-to-br from-[#0079BF] to-[#026AA7]",
    mode: "dark",
  },
  {
    id: "trello-purple",
    name: "Trello Purple",
    background: "bg-linear-to-br from-[#89609E] to-[#5E4DB2]",
    mode: "dark",
  },
  {
    id: "trello-green",
    name: "Trello Green",
    background: "bg-linear-to-br from-[#519839] to-[#164B35]",
    mode: "dark",
  },
  {
    id: "trello-orange",
    name: "Trello Orange",
    background: "bg-linear-to-br from-[#D29034] to-[#B04632]",
    mode: "dark",
  },

  // ⚪ Light Trello-style
  {
    id: "trello-light-blue",
    name: "Light Blue",
    background: "bg-linear-to-br from-[#E4F0F6] to-[#D6EAF8]",
    mode: "light",
  },
  {
    id: "trello-light-green",
    name: "Light Green",
    background: "bg-linear-to-br from-[#E3FCEF] to-[#C6EBDD]",
    mode: "light",
  },
  {
    id: "trello-light-gray",
    name: "Light Gray",
    background: "bg-linear-to-br from-[#F4F5F7] to-[#EBECF0]",
    mode: "light",
  },

  // 🌈 Modern gradients (extras)
  {
    id: "sunset",
    name: "Sunset",
    background: "bg-linear-to-r from-rose-400 to-orange-400",
    mode: "dark",
  },
  {
    id: "ocean",
    name: "Ocean",
    background: "bg-linear-to-r from-cyan-600 via-blue-600 to-indigo-700",
    mode: "dark",
  },
  {
    id: "aurora",
    name: "Aurora",
    background: "bg-linear-to-r from-teal-200 via-cyan-200 to-blue-200",
    mode: "light",
  },
  {
    id: "mint",
    name: "Mint",
    background: "bg-linear-to-r from-emerald-200 to-teal-300",
    mode: "light",
  },
];
