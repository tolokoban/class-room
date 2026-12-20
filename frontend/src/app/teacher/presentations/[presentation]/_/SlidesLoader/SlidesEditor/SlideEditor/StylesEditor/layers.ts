import {
  getStyleLayerKey,
  HeadingLevel,
  HeadingsStyle,
  SlideStyle,
  SlideStyleLayer,
} from "@/components/ViewSlide";

/**
 * What is edited in the styles of a presentation: the default style (`null`), or a layer,
 * identified by its key (see `getStyleLayerKey()`).
 */
export type EditedLayer = string | null;

/** What is edited in a style: a title, or the container of the slide (`"page"`). */
export type StyleItem = HeadingLevel | "page";

/** @returns The layer of `style` whose key is `key`, or `undefined` (always for `null`). */
export function findLayer(style: SlideStyle, key: EditedLayer): SlideStyleLayer | undefined {
  if (key === null) return undefined;

  return style.layers?.find(({ rules }) => getStyleLayerKey(rules) === key);
}

/** @returns The rules of a layer, as displayed to the user: `+TITLE -DARK`. */
export function formatStyleRules(rules: readonly string[]): string {
  return rules.join(" ");
}

/**
 * @returns `style` where the styles (titles and page) of the default style (`key` is `null`)
 * or of a layer have been changed by `update`. The other layers are kept as they are.
 */
export function changeLayerStyle(
  style: SlideStyle,
  key: EditedLayer,
  update: (content: HeadingsStyle) => HeadingsStyle,
): SlideStyle {
  if (key === null) return withLayers(update(getContent(style)), style.layers);

  return withLayers(
    style,
    (style.layers ?? []).map((layer) => {
      if (getStyleLayerKey(layer.rules) !== key) return layer;

      return { rules: layer.rules, ...getContent(update(getContent(layer))) };
    }),
  );
}

/**
 * @returns `style` with a new layer without any style at the end (it starts with the styles
 * of the default one), or `style` itself if `rules` is empty or if a layer already has them.
 */
export function addLayer(style: SlideStyle, rules: string[]): SlideStyle {
  const key = getStyleLayerKey(rules);
  if (rules.length === 0 || findLayer(style, key)) return style;

  return { ...style, layers: [...(style.layers ?? []), { rules }] };
}

/** @returns `style` without the layer `key`. */
export function removeLayer(style: SlideStyle, key: string): SlideStyle {
  const { layers, ...rest } = style;
  return withLayers(
    rest,
    (layers ?? []).filter(({ rules }) => getStyleLayerKey(rules) !== key),
  );
}

/**
 * @param gap Where to put the layer: before the layer currently at this index (the number of
 * layers to put it at the end). The default style is not counted: it always stays first.
 * @returns `style` itself if the order does not change.
 */
export function moveLayer(style: SlideStyle, key: string, gap: number): SlideStyle {
  const layers = style.layers ?? [];
  const index = layers.findIndex(({ rules }) => getStyleLayerKey(rules) === key);
  if (index < 0 || gap === index || gap === index + 1) return style;

  const others = layers.filter((_, position) => position !== index);
  const target = gap > index ? gap - 1 : gap;
  return { ...style, layers: [...others.slice(0, target), layers[index], ...others.slice(target)] };
}

/**
 * @returns The styles (titles and page) of `style`, with these layers, or without the attribute
 * `layers` if there is none.
 */
function withLayers(style: HeadingsStyle, layers: SlideStyleLayer[] | undefined): SlideStyle {
  const result: SlideStyle = getContent(style);
  if (layers && layers.length > 0) result.layers = layers;
  return result;
}

/** @returns The styles of the titles and of the page of `style` (without the empty ones). */
function getContent({ headings, page }: HeadingsStyle): HeadingsStyle {
  const content: HeadingsStyle = {};
  if (headings) content.headings = headings;
  if (page) content.page = page;
  return content;
}
