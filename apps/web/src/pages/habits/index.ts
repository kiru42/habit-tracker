// Démo CRUD jetable (branche demo/crud-design) : liste, détail, création, modification, suppression.
export { HabitsListPage } from './ui/habits-list-page';
export { HabitDetailPage } from './ui/habit-detail-page';
export { HabitFormPage } from './ui/habit-form-page';
export {
  habitsListLoader,
  habitLoader,
  createHabitAction,
  updateHabitAction,
  deleteHabitAction,
} from './api/habits-api';
