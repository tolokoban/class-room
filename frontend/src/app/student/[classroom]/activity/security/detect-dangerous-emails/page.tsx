import { QuizView } from "@/components/QuizView";
import { QUIZ } from "./quiz";

import Styles from "./page.module.css";

export default function Page() {
  return <QuizView className={Styles.page} quiz={QUIZ} />;
}
