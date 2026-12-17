import { useTranslation } from "./translation";

import Styles from "./page.module.css";

/**
 * Right column when no class is selected (the list of the classes is in the layout).
 */
export default function Page() {
  const tr = useTranslation();

  return (
    <div className={Styles.page}>
      <em>{tr.select}</em>
    </div>
  );
}
