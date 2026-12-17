import { ViewSpinner, ViewTab, ViewTabs } from "@tolokoban/ui";

import { ActivityTab } from "./_/ActivityTab";
import { NotesTab } from "./_/NotesTab";
import { OverviewTab } from "./_/OverviewTab";
import { ProductionsTab } from "./_/ProductionsTab";
import { StudentsTab } from "./_/StudentsTab";
import { useClassDetails } from "./hooks";
import { useTranslation } from "./translation";

import Styles from "./page.module.css";

/**
 * Details of a class: its name and the tabs to manage it.
 */
export default function Page() {
  const tr = useTranslation();
  const { classroom, item, tab, setTab, isLoading, error } = useClassDetails();

  if (isLoading) return <ViewSpinner />;
  if (error) return <div className={Styles.error}>{error.message}</div>;
  if (!item) return <div className={Styles.error}>{tr.notFound$(classroom)}</div>;

  return (
    <div className={Styles.page}>
      <header>{item.name}</header>
      {/* <ViewTabs> ignores the changes of `value`: the key is needed to switch from outside. */}
      <ViewTabs key={`${classroom}/${tab}`} className={Styles.tabs} value={tab} onChange={setTab}>
        <ViewTab key="overview" label={tr.overview}>
          <OverviewTab classroom={classroom} onEdit={setTab} />
        </ViewTab>
        <ViewTab key="activity" label={tr.activity}>
          <ActivityTab classroom={classroom} />
        </ViewTab>
        <ViewTab key="productions" label={tr.productions}>
          <ProductionsTab classroom={classroom} />
        </ViewTab>
        <ViewTab key="students" label={tr.students}>
          <StudentsTab classroom={classroom} />
        </ViewTab>
        <ViewTab key="notes" label={tr.notes}>
          <NotesTab classroom={classroom} />
        </ViewTab>
      </ViewTabs>
    </div>
  );
}
