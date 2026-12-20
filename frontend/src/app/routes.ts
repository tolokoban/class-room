/**
 * build-react-routes
 *
 * WARNING! this file has been generated automatically.
 * Please do not edit it because it will probably be overwritten.
 *
 * If you find a bug or if you need an improvement, please fill an issue:
 * https://github.com/tolokoban/build-react-routes/issues
 */

import React from "react"

import { RoutePath, RouteMatch } from "./types"


export const ROUTES: RoutePath[] = [
    "/",
    "/access",
    "/access/[access]",
    "/help",
    "/help/[page]",
    "/screen",
    "/screen/[room]",
    "/student",
    "/student/[classroom]",
    "/student/[classroom]/activity",
    "/student/[classroom]/activity/AI",
    "/student/[classroom]/activity/AI/CRAFT",
    "/student/[classroom]/activity/AI/GPS",
    "/student/[classroom]/activity/AI/RAG",
    "/student/[classroom]/activity/AI/RAG/embedding",
    "/student/[classroom]/activity/AI/RAG/embedding2",
    "/student/[classroom]/activity/AI/bilan-1",
    "/student/[classroom]/activity/AI/chess",
    "/student/[classroom]/activity/AI/eliza",
    "/student/[classroom]/activity/AI/le-chat-mange-la",
    "/student/[classroom]/activity/AI/mycin",
    "/student/[classroom]/activity/AI/neural-network",
    "/student/[classroom]/activity/AI/perceptron",
    "/student/[classroom]/activity/AI/types-ia-generatives",
    "/student/[classroom]/activity/AI/usage",
    "/student/[classroom]/activity/office",
    "/student/[classroom]/activity/office/markdown",
    "/student/[classroom]/activity/office/selection",
    "/student/[classroom]/activity/office/selection/file-explorer",
    "/student/[classroom]/activity/office/selection/multi",
    "/student/[classroom]/activity/office/selection/multi/[page]",
    "/student/[classroom]/activity/office/selection/text",
    "/student/[classroom]/activity/office/spreadsheet",
    "/student/[classroom]/activity/presentation",
    "/student/[classroom]/activity/presentation/[presentation]",
    "/student/[classroom]/activity/presentation/[presentation]/[page]",
    "/student/[classroom]/activity/security",
    "/student/[classroom]/activity/security/cypher",
    "/student/[classroom]/activity/security/cypher/monoalphabet",
    "/student/[classroom]/activity/security/cypher/monoalphabet/frequencies",
    "/student/[classroom]/activity/security/cypher/pigpen",
    "/student/[classroom]/activity/security/cypher/vigenere",
    "/student/[classroom]/activity/security/detect-dangerous-emails",
    "/student/[classroom]/activity/security/network",
    "/student/[classroom]/activity/security/network/quiz",
    "/student/[classroom]/activity/security/office-day",
    "/student/[classroom]/activity/security/office-day/day-1",
    "/student/[classroom]/activity/security/personal-data",
    "/student/[classroom]/activity/security/personal-data/AI-Act",
    "/student/[classroom]/activity/security/personal-data/RGPD",
    "/student/[classroom]/activity/security/personal-data/anonymous",
    "/student/[classroom]/activity/security/wheel-lock",
    "/student/[classroom]/activity/written",
    "/student/[classroom]/activity/written/[written]",
    "/student/[classroom]/files",
    "/teacher",
    "/teacher/[classroom]",
    "/teacher/[classroom]/activity",
    "/teacher/[classroom]/activity/office",
    "/teacher/[classroom]/activity/office/file-explorer",
    "/teacher/[classroom]/activity/office/markdown",
    "/teacher/[classroom]/activity/office/selection",
    "/teacher/[classroom]/activity/security",
    "/teacher/[classroom]/activity/security/office-day",
    "/teacher/[classroom]/activity/security/office-day/day-1",
    "/teacher/[classroom]/results",
    "/teacher/[classroom]/screen",
    "/teacher/[classroom]/student",
    "/teacher/[classroom]/student/[student]",
    "/teacher/[classroom]/written",
    "/teacher/[classroom]/written/[written]",
    "/teacher/[classroom]/written/[written]/view",
    "/teacher/[classroom]/written/[written]/view/[upload]",
    "/teacher/access",
    "/teacher/classes",
    "/teacher/classes/[classroom]",
    "/teacher/classes/[classroom]/[tab]",
    "/teacher/files",
    "/teacher/presentations",
    "/teacher/presentations/[presentation]",
    "/teacher/presentations/[presentation]/broadcast",
    "/teacher/presentations/[presentation]/broadcast/[classroom]",
    "/teacher/written",
    "/teacher/written/[written]",
]

/**
 * Using this function prevents dangling routes from being
 * discovered at runtime. If you try to reach a route that
 * does not exist anymore, you will get a compilation error.
 * @param route Canonic name of the target route.
 * @param params If the canonical name has `[name]` parts,
 * they will be hydrated by the `params`.
 * For instance, `goto("/article/[id]/detail", 27)` will lead
 * to `"/article/27/detail"`.
 * @returns `false` if we already are on this page (with the same params).
 */
export function goto(route: RoutePath, ...params: (string | number)[]) {
    const path = hydrateRoute(route, params)
    if (path === getRouteContext().value?.path) return false

    window.location.hash = path
    return true
}

/**
 * Same as `goto()`, but open the URL in another browsing context.
 * @param target Name of the window/tab to open the URL in
 * (`"_blank"` if not defined).
 * @param route Canonic name of the target route.
 * @param params If the canonical name has `[name]` parts,
 * they will be hydrated by the `params`.
 */
export function gotoTarget(
    target: string | null | undefined,
    route: RoutePath,
    ...params: (string | number)[]
) {
    const url = new URL(window.location.href)
    url.hash = hydrateRoute(route, params)
    window.open(url.toString(), target ?? "_blank")
}

/**
 * Syntaxic sugar to return `() => { goto(...) }`.
 */
export function makeGoto(route: RoutePath, ...params: (string | number)[]) {
    return () => { goto(route, ...params) }
}

export function isRouteEqualTo(route: RoutePath, ...params: (string | number)[]) {
    return getRouteContext().value?.path === hydrateRoute(route, params)
}

export function matchRoute(path: string, routes: RoutePath[] = ROUTES): RouteMatch | null {
  const matches: RouteMatch[] = [];
  const pathParts = splitPath(path);
  for (const route of routes) {
    const routeParts = splitPath(route);
    if (routeParts.length < pathParts.length) continue;

    const params: Record<string, string> = {};
    let failure = false;
    for (let i = 0; i < pathParts.length; i++) {
      const pathItem = pathParts[i];
      const routeItem = routeParts[i];
      if (routeItem.charAt(0) === "[") {
        params[routeItem.slice(1, routeItem.length - 1)] = pathItem;
        continue;
      }

      if (pathItem !== routeItem) {
        failure = true;
        break;
      }
    }
    if (failure) continue;

    matches.push({
      full: pathParts.length === routeParts.length,
      params,
      paramsCount: Object.keys(params).length,
      path,
      route,
    });
  }
  if (matches.length === 0) return null;

  let bestIndex = 0;
  let bestScore = computeRouteMatchScore(matches[bestIndex]);
  for (let i = 1; i < matches.length; i++) {
    const score = computeRouteMatchScore(matches[i]);
    if (score > bestScore) {
      bestIndex = i;
      bestScore = score;
    }
  }
  return matches[bestIndex];
}

function computeRouteMatchScore(match: RouteMatch) {
  return (match.full ? 1000 : 0) - match.paramsCount;
}

function splitPath(path: string): string[] {
  const text = path.startsWith("/") ? path.slice(1) : path;
  return text.split("/").filter(item => item.length > 0);
}

function hydrateRoute(route: RoutePath, params: (string | number)[]) {
    const items = splitPath(route)
    let i = 0
    return "/" + items
        .map(item => (item.charAt(0) === "[" ? (params[i++] ?? item) : item))
        .join("/")
}

class RouteContext {
    private readonly listeners = new Set<(context: RouteMatch | null) => void>()
    private _value: RouteMatch | null = null

    constructor() {
        const hash = this.extractHash(window.location.href)
        this.setHash(hash).then(() =>
            window.addEventListener("hashchange", this.handleHashChange)
        ).catch(ex => {
            console.error(`Unable to set hash to "${hash}":`, ex)
        })
    }

    addListener(listener: (value: RouteMatch | null) => void) {
        this.listeners.add(listener)
    }

    removeListener(listener: (value: RouteMatch | null) => void) {
        this.listeners.delete(listener)
    }

    get value() {
        return this._value
    }

    private async setHash(hash: string) {
        let value = matchRoute(hash);
        if (this._value?.path === value?.path) return;

        this._value = value;
        this.listeners.forEach((listener) => listener(value));
    }

    private readonly handleHashChange = (event: HashChangeEvent) => {
        const oldHash = this.extractHash(event.oldURL)
        const newHash = this.extractHash(event.newURL)
        const absHash = this.ensureAbsoluteHash(newHash, oldHash)
        if (absHash !== newHash) {
            globalThis.history.replaceState({}, "", `#${absHash}`)
        }
        void this.setHash(absHash)
    }

    private extractHash(url: string) {
        const hash = new URL(url).hash
        if (!hash) return "/"

        return hash.startsWith("#") ? hash.substring(1) : hash
    }

    private ensureAbsoluteHash(newHash: string, oldHash: string) {
        if (newHash.startsWith("/")) return newHash

        let hash = newHash
        while (hash.startsWith("./")) {
            hash = hash.substring("./".length)
        }
        const path = oldHash.split("/").filter(this.nonEmpty)
        for (const item of newHash.split("/")) {
            if (item === "..") {
                if (path.length > 0) path.pop()
            } else {
                path.push(item)
            }
        }
        return `/${path.filter(this.nonEmpty).join("/")}`
    }

    private readonly nonEmpty = (s: unknown): s is string => {
        return typeof s === "string" && s.trim().length > 0
    }
}

export function useRouteContext(): RouteMatch | null {
    const [params, setParams] = React.useState(getRouteContext().value)
    React.useEffect(() => {
        const update = (value: RouteMatch | null) => {
            setParams(value)
        }
        getRouteContext().addListener(update)
        return () => getRouteContext().removeListener(update)
    }, [])
    return params
}

export function useRouteParams<T extends string>(
    ...names: T[]
): Partial<Record<T, string>> {
    const context = useRouteContext()
    const params: Partial<Record<T, string>> = {}
    if (context) {
        for (const name of names) {
            const value = context.params[name]
            if (typeof value === "string") params[name] = value
        }
    }
    return params
}

/**
 * Read a route param holding a URI-encoded JSON value,
 * and check its type at runtime.
 *
 * For instance, with the route `"/search/[filter]"`:
 * ```
 * const filter = useRouteParam("filter", isFilter) ?? { tags: [] }
 * ```
 * The value must not contain a `/` once encoded (use
 * `encodeURIComponent(JSON.stringify(value))` to build it).
 * @param name Name of the param, without the brackets.
 * @param typeGuard Checks that the parsed JSON is of type `T`.
 * @returns `undefined` if the param is missing, is not
 * valid JSON, or is rejected by `typeGuard`.
 */
export function useRouteParam<T>(
    name: string,
    typeGuard: (data: unknown) => data is T
): T | undefined {
    const params = useRouteParams(name)
    const text = params[name]
    if (text === undefined) return undefined

    try {
        const value: unknown = JSON.parse(decodeURIComponent(text))
        return typeGuard(value) ? value : undefined
    } catch (ex) {
        return undefined
    }
}

export function useRouteParamAsString(name: string, defaultValue = ""): string {
    const params = useRouteParams(name)
    return params[name] ?? defaultValue
}

export function useRouteParamAsInt(name: string, defaultValue = 0): number {
    const params = useRouteParams(name)
    const value = parseInt(params[name] ?? "", 10)
    return Number.isNaN(value) ? defaultValue : value
}

export function useRouteParamAsFloat(name: string, defaultValue = 0): number {
    const params = useRouteParams(name)
    const value = parseFloat(params[name] ?? "")
    return Number.isNaN(value) ? defaultValue : value
}

let currentRouteContext: null | RouteContext = null

function getRouteContext() {
    if (!currentRouteContext) currentRouteContext = new RouteContext()
    return currentRouteContext
}