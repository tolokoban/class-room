import { Theme } from "@tolokoban/ui";

import { EmailAddress } from "../../../../types";
import { useFormatAddress } from "../../../hooks";

import Styles from "./HeaderRow.module.css";

const $ = Theme.classNames;

export interface HeaderRowProps {
  className?: string;
  label: string;
  /** Nothing is rendered if there is no address. */
  addresses?: EmailAddress[];
}

/** A line of recipients in the headers: label, then one pill per address. */
export function HeaderRow({ className, label, addresses = [] }: HeaderRowProps) {
  const formatAddress = useFormatAddress();
  if (addresses.length === 0) return null;

  return (
    <div className={$.join(className, Styles.headerRow)}>
      <span className={Styles.label}>{label}</span>
      <span className={Styles.pills}>
        {addresses.map((address) => (
          <span key={address.address}>{formatAddress(address)}</span>
        ))}
      </span>
    </div>
  );
}
