import { UiButton } from "@/components/UiButton";

import { useTranslation } from "./_/translation";
import { WheelLockView } from "./_/WheelLockView";

import Styles from "./page.module.css";

export default function Page() {
  const tr = useTranslation();
  return (
    <div className={Styles.page}>
      <header>
        <h1>
          <div>{tr.title}</div>
          <UiButton
            onClick={() => {
              window.location.reload();
            }}
          >
            {tr.reset}
          </UiButton>
        </h1>
      </header>
      <WheelLockView className={Styles.view} />
    </div>
  );
}
