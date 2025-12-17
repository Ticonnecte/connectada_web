import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

// Registra os plugins uma única vez
dayjs.extend(utc);
dayjs.extend(timezone);

export default dayjs;
