import { Theme } from "@tolokoban/ui";
import React from "react";

import { useTranslation } from "../../../../../translation";

import Site from "../../site.module.css";
import Styles from "./ReviewForm.module.css";

const $ = Theme.classNames;

export interface ReviewFormProps {
  className?: string;
}

/**
 * The page where the customers leave a review (harmless: nothing is recorded).
 */
export function ReviewForm({ className }: ReviewFormProps) {
  const tr = useTranslation();
  const [sent, setSent] = React.useState(false);

  return (
    <section className={$.join(className, Styles.reviewForm)}>
      <h2>{tr.shopReviewTitle}</h2>
      {sent ? (
        <p>{tr.shopReviewThanks}</p>
      ) : (
        <>
          <div className={Styles.stars}>★★★★★</div>
          <textarea placeholder={tr.shopReviewText} />
          <button type="button" className={Site.action} onClick={() => setSent(true)}>
            {tr.shopReviewSend}
          </button>
        </>
      )}
    </section>
  );
}
