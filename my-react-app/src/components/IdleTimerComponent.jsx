import { useIdleTimer } from "react-idle-timer";
import { toast } from "react-toastify";

export default function IdleTimerComponent() {
  const onIdle = () => {
    toast.info("Ви були неактивні 10 секунд.");
  };

  useIdleTimer({
    timeout: 10000,
    onIdle,
  });

  return null;
}
