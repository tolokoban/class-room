import { useTranslation } from "./_/translation";
import { WheelLockView } from "./_/WheelLockView";

import Styles from "./page.module.css";

export default function Page() {
  const tr = useTranslation();
  return (
    <div className={Styles.page}>
      <header>
        <h1>{tr.title}</h1>
      </header>
      <WheelLockView className={Styles.view} />
    </div>
  );
}
