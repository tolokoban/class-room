import { HeadingsStyle, isStyleClassName, MAX_STYLE_CLASSES } from "@/components/ViewSlide";

import { ClassItem, StyleItem } from "./layers";

/** @returns The `StyleItem` of the class `name`: `.jaune` for `jaune`. */
export function toClassItem(name: string): ClassItem {
  return `.${name}`;
}

/** @returns The name of the class of `item` (without the dot), or `null` if it is not a class. */
export function getClassName(item: StyleItem | null): string | null {
  return typeof item === "string" && item.startsWith(".") ? item.slice(1) : null;
}

/**
 * @returns The name of a class typed by the user, without its leading dots and spaces
 * (in the section "Classes", the names never start with a dot).
 */
export function normalizeClassName(text: string): string {
  return text.trim().replace(/^\.+/, "");
}

/**
 * @returns Why a new class can't be called `name` (already defined, invalid or too many
 * classes), or `null` if it can.
 */
export function checkNewClassName(
  style: HeadingsStyle,
  name: string,
): "empty" | "invalid" | "exists" | "full" | null {
  const classes = style.classes ?? [];
  if (name === "") return "empty";
  if (!isStyleClassName(name)) return "invalid";
  if (classes.some((item) => item.name === name)) return "exists";
  if (classes.length >= MAX_STYLE_CLASSES) return "full";
  return null;
}

/** @returns `style` with a new class without CSS at the end, or `style` if it can't be added. */
export function addStyleClass(style: HeadingsStyle, name: string): HeadingsStyle {
  if (checkNewClassName(style, name) !== null) return style;

  return { ...style, classes: [...(style.classes ?? []), { name, css: "" }] };
}

/** @returns `style` without the class `name` (and without `classes` if it was the last one). */
export function removeStyleClass(style: HeadingsStyle, name: string): HeadingsStyle {
  const { classes, ...rest } = style;
  const kept = (classes ?? []).filter((item) => item.name !== name);
  return kept.length > 0 ? { ...rest, classes: kept } : rest;
}

/** @returns `true` if `style` has a class called `name`. */
export function hasStyleClass(style: HeadingsStyle, name: string): boolean {
  return (style.classes ?? []).some((item) => item.name === name);
}

/**
 * @returns The CSS edited by `PageEditor` in `style`: the one of the page (`name` is `null`)
 * or of the class `name`.
 */
export function getEditedCss(style: HeadingsStyle, name: string | null): string {
  if (name === null) return style.page ?? "";

  return style.classes?.find((item) => item.name === name)?.css ?? "";
}

/**
 * @returns `style` with this CSS for the page (`name` is `null`, and the attribute `page` is
 * removed if it is blank) or for the class `name` (unchanged if there is no such class).
 */
export function setEditedCss(
  style: HeadingsStyle,
  name: string | null,
  css: string,
): HeadingsStyle {
  if (name === null) {
    const { page: _previous, ...rest } = style;
    return css.trim() === "" ? rest : { ...rest, page: css };
  }
  if (!hasStyleClass(style, name)) return style;

  return {
    ...style,
    classes: (style.classes ?? []).map((item) => (item.name === name ? { name, css } : item)),
  };
}
