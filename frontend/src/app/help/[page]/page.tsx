import { HelpView } from "../_/HelpView";
import { useRouteParamAsString } from "../../routes";

/** A page of the help: `#/help/presentation-styles`… */
export default function Page() {
  const page = useRouteParamAsString("page", "index");

  return <HelpView page={page} />;
}
