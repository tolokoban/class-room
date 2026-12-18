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

import { matchRoute, useRouteContext } from "./routes"
import { RouteMatch } from "./types"

export * from "./routes"
export * from "./types"


import Layout0 from "./layout"
import Layout8 from "./student/[classroom]/layout"
import Layout83 from "./teacher/classes/layout"
import Loading0 from "./loading"
import NotFound0 from "./404"
const Page0 = React.lazy(() => import("./page"))
const Page2 = React.lazy(() => import("./access/[access]/page"))
const Page5 = React.lazy(() => import("./screen/[room]/page"))
const Page11 = React.lazy(() => import("./student/[classroom]/activity/AI/CRAFT/page"))
const Page12 = React.lazy(() => import("./student/[classroom]/activity/AI/GPS/page"))
const Page14 = React.lazy(() => import("./student/[classroom]/activity/AI/RAG/embedding/page"))
const Page15 = React.lazy(() => import("./student/[classroom]/activity/AI/RAG/embedding2/page"))
const Page16 = React.lazy(() => import("./student/[classroom]/activity/AI/bilan-1/page"))
const Page17 = React.lazy(() => import("./student/[classroom]/activity/AI/chess/page"))
const Page18 = React.lazy(() => import("./student/[classroom]/activity/AI/eliza/page"))
const Page19 = React.lazy(() => import("./student/[classroom]/activity/AI/le-chat-mange-la/page"))
const Page20 = React.lazy(() => import("./student/[classroom]/activity/AI/mycin/page"))
const Page21 = React.lazy(() => import("./student/[classroom]/activity/AI/neural-network/page"))
const Page22 = React.lazy(() => import("./student/[classroom]/activity/AI/perceptron/page"))
const Page23 = React.lazy(() => import("./student/[classroom]/activity/AI/types-ia-generatives/page"))
const Page24 = React.lazy(() => import("./student/[classroom]/activity/AI/usage/page"))
const Page26 = React.lazy(() => import("./student/[classroom]/activity/office/markdown/page"))
const Page28 = React.lazy(() => import("./student/[classroom]/activity/office/selection/file-explorer/page"))
const Page29 = React.lazy(() => import("./student/[classroom]/activity/office/selection/multi/page"))
const Page30 = React.lazy(() => import("./student/[classroom]/activity/office/selection/multi/[page]/page"))
const Page31 = React.lazy(() => import("./student/[classroom]/activity/office/selection/text/page"))
const Page32 = React.lazy(() => import("./student/[classroom]/activity/office/spreadsheet/page"))
const Page36 = React.lazy(() => import("./student/[classroom]/activity/presentation/[presentation]/[page]/page"))
const Page40 = React.lazy(() => import("./student/[classroom]/activity/security/cypher/monoalphabet/frequencies/page"))
const Page41 = React.lazy(() => import("./student/[classroom]/activity/security/cypher/pigpen/page"))
const Page42 = React.lazy(() => import("./student/[classroom]/activity/security/cypher/vigenere/page"))
const Page43 = React.lazy(() => import("./student/[classroom]/activity/security/detect-dangerous-emails/page"))
const Page45 = React.lazy(() => import("./student/[classroom]/activity/security/network/quiz/page"))
const Page47 = React.lazy(() => import("./student/[classroom]/activity/security/office-day/day-1/page"))
const Page49 = React.lazy(() => import("./student/[classroom]/activity/security/personal-data/AI-Act/page"))
const Page50 = React.lazy(() => import("./student/[classroom]/activity/security/personal-data/RGPD/page"))
const Page51 = React.lazy(() => import("./student/[classroom]/activity/security/personal-data/anonymous/page"))
const Page52 = React.lazy(() => import("./student/[classroom]/activity/security/wheel-lock/page"))
const Page54 = React.lazy(() => import("./student/[classroom]/activity/written/[written]/page"))
const Page56 = React.lazy(() => import("./student/[classroom]/files/page"))
const Page62 = React.lazy(() => import("./teacher/[classroom]/activity/office/file-explorer/page"))
const Page63 = React.lazy(() => import("./teacher/[classroom]/activity/office/markdown/page"))
const Page64 = React.lazy(() => import("./teacher/[classroom]/activity/office/selection/page"))
const Page67 = React.lazy(() => import("./teacher/[classroom]/activity/security/office-day/day-1/page"))
const Page68 = React.lazy(() => import("./teacher/[classroom]/results/page"))
const Page70 = React.lazy(() => import("./teacher/[classroom]/screen/page"))
const Page73 = React.lazy(() => import("./teacher/[classroom]/student/[student]/page"))
const Page76 = React.lazy(() => import("./teacher/[classroom]/written/[written]/page"))
const Page79 = React.lazy(() => import("./teacher/[classroom]/written/[written]/view/[upload]/page"))
const Page81 = React.lazy(() => import("./teacher/access/page"))
const Page83 = React.lazy(() => import("./teacher/classes/page"))
const Page84 = React.lazy(() => import("./teacher/classes/[classroom]/page"))
const Page85 = React.lazy(() => import("./teacher/classes/[classroom]/[tab]/page"))
const Page88 = React.lazy(() => import("./teacher/files/page"))
const Page90 = React.lazy(() => import("./teacher/presentations/page"))
const Page91 = React.lazy(() => import("./teacher/presentations/[presentation]/page"))
const Page93 = React.lazy(() => import("./teacher/presentations/[presentation]/broadcast/[classroom]/page"))
const Page95 = React.lazy(() => import("./teacher/written/page"))
const Page96 = React.lazy(() => import("./teacher/written/[written]/page"))

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function App({ lang }: { lang?: string }) {
    const context = useRouteContext()
    const fb0 = Loading0
    const ly0 = Layout0
    const pg0 = Page0
    const pg2 = Page2
    const pg5 = Page5
    const ly8 = Layout8
    const pg11 = Page11
    const pg12 = Page12
    const pg14 = Page14
    const pg15 = Page15
    const pg16 = Page16
    const pg17 = Page17
    const pg18 = Page18
    const pg19 = Page19
    const pg20 = Page20
    const pg21 = Page21
    const pg22 = Page22
    const pg23 = Page23
    const pg24 = Page24
    const pg26 = Page26
    const pg28 = Page28
    const pg29 = Page29
    const pg30 = Page30
    const pg31 = Page31
    const pg32 = Page32
    const pg36 = Page36
    const pg40 = Page40
    const pg41 = Page41
    const pg42 = Page42
    const pg43 = Page43
    const pg45 = Page45
    const pg47 = Page47
    const pg49 = Page49
    const pg50 = Page50
    const pg51 = Page51
    const pg52 = Page52
    const pg54 = Page54
    const pg56 = Page56
    const pg62 = Page62
    const pg63 = Page63
    const pg64 = Page64
    const pg67 = Page67
    const pg68 = Page68
    const pg70 = Page70
    const pg73 = Page73
    const pg76 = Page76
    const pg79 = Page79
    const pg81 = Page81
    const ly83 = Layout83
    const pg83 = Page83
    const pg84 = Page84
    const pg85 = Page85
    const pg88 = Page88
    const pg90 = Page90
    const pg91 = Page91
    const pg93 = Page93
    const pg95 = Page95
    const pg96 = Page96
    return (
        <Route path="/" def={[pg0, ly0, fb0, , NotFound0]} context={context}>
            <Route path="/access" def={[, , fb0, , NotFound0]} context={context}>
                <Route path="/access/[access]" def={[pg2, , fb0, , NotFound0]} context={context}>
                    <Route path="/access/[access]/translation" def={[, , fb0, , NotFound0]} context={context}/>
                </Route>
            </Route>
            <Route path="/screen" def={[, , fb0, , NotFound0]} context={context}>
                <Route path="/screen/[room]" def={[pg5, , fb0, , NotFound0]} context={context}>
                    <Route path="/screen/[room]/translation" def={[, , fb0, , NotFound0]} context={context}/>
                </Route>
            </Route>
            <Route path="/student" def={[, , fb0, , NotFound0]} context={context}>
                <Route path="/student/[classroom]" def={[, ly8, fb0, , NotFound0]} context={context}>
                    <Route path="/student/[classroom]/activity" def={[, , fb0, , NotFound0]} context={context}>
                        <Route path="/student/[classroom]/activity/AI" def={[, , fb0, , NotFound0]} context={context}>
                            <Route path="/student/[classroom]/activity/AI/CRAFT" def={[pg11, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/GPS" def={[pg12, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/RAG" def={[, , fb0, , NotFound0]} context={context}>
                                <Route path="/student/[classroom]/activity/AI/RAG/embedding" def={[pg14, , fb0, , NotFound0]} context={context}/>
                                <Route path="/student/[classroom]/activity/AI/RAG/embedding2" def={[pg15, , fb0, , NotFound0]} context={context}/>
                            </Route>
                            <Route path="/student/[classroom]/activity/AI/bilan-1" def={[pg16, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/chess" def={[pg17, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/eliza" def={[pg18, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/le-chat-mange-la" def={[pg19, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/mycin" def={[pg20, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/neural-network" def={[pg21, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/perceptron" def={[pg22, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/types-ia-generatives" def={[pg23, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/usage" def={[pg24, , fb0, , NotFound0]} context={context}/>
                        </Route>
                        <Route path="/student/[classroom]/activity/office" def={[, , fb0, , NotFound0]} context={context}>
                            <Route path="/student/[classroom]/activity/office/markdown" def={[pg26, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/office/selection" def={[, , fb0, , NotFound0]} context={context}>
                                <Route path="/student/[classroom]/activity/office/selection/file-explorer" def={[pg28, , fb0, , NotFound0]} context={context}/>
                                <Route path="/student/[classroom]/activity/office/selection/multi" def={[pg29, , fb0, , NotFound0]} context={context}>
                                    <Route path="/student/[classroom]/activity/office/selection/multi/[page]" def={[pg30, , fb0, , NotFound0]} context={context}/>
                                </Route>
                                <Route path="/student/[classroom]/activity/office/selection/text" def={[pg31, , fb0, , NotFound0]} context={context}/>
                            </Route>
                            <Route path="/student/[classroom]/activity/office/spreadsheet" def={[pg32, , fb0, , NotFound0]} context={context}>
                                <Route path="/student/[classroom]/activity/office/spreadsheet/node_modules" def={[, , fb0, , NotFound0]} context={context}/>
                            </Route>
                        </Route>
                        <Route path="/student/[classroom]/activity/presentation" def={[, , fb0, , NotFound0]} context={context}>
                            <Route path="/student/[classroom]/activity/presentation/[presentation]" def={[, , fb0, , NotFound0]} context={context}>
                                <Route path="/student/[classroom]/activity/presentation/[presentation]/[page]" def={[pg36, , fb0, , NotFound0]} context={context}/>
                            </Route>
                        </Route>
                        <Route path="/student/[classroom]/activity/security" def={[, , fb0, , NotFound0]} context={context}>
                            <Route path="/student/[classroom]/activity/security/cypher" def={[, , fb0, , NotFound0]} context={context}>
                                <Route path="/student/[classroom]/activity/security/cypher/monoalphabet" def={[, , fb0, , NotFound0]} context={context}>
                                    <Route path="/student/[classroom]/activity/security/cypher/monoalphabet/frequencies" def={[pg40, , fb0, , NotFound0]} context={context}/>
                                </Route>
                                <Route path="/student/[classroom]/activity/security/cypher/pigpen" def={[pg41, , fb0, , NotFound0]} context={context}/>
                                <Route path="/student/[classroom]/activity/security/cypher/vigenere" def={[pg42, , fb0, , NotFound0]} context={context}/>
                            </Route>
                            <Route path="/student/[classroom]/activity/security/detect-dangerous-emails" def={[pg43, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/security/network" def={[, , fb0, , NotFound0]} context={context}>
                                <Route path="/student/[classroom]/activity/security/network/quiz" def={[pg45, , fb0, , NotFound0]} context={context}/>
                            </Route>
                            <Route path="/student/[classroom]/activity/security/office-day" def={[, , fb0, , NotFound0]} context={context}>
                                <Route path="/student/[classroom]/activity/security/office-day/day-1" def={[pg47, , fb0, , NotFound0]} context={context}/>
                            </Route>
                            <Route path="/student/[classroom]/activity/security/personal-data" def={[, , fb0, , NotFound0]} context={context}>
                                <Route path="/student/[classroom]/activity/security/personal-data/AI-Act" def={[pg49, , fb0, , NotFound0]} context={context}/>
                                <Route path="/student/[classroom]/activity/security/personal-data/RGPD" def={[pg50, , fb0, , NotFound0]} context={context}/>
                                <Route path="/student/[classroom]/activity/security/personal-data/anonymous" def={[pg51, , fb0, , NotFound0]} context={context}/>
                            </Route>
                            <Route path="/student/[classroom]/activity/security/wheel-lock" def={[pg52, , fb0, , NotFound0]} context={context}/>
                        </Route>
                        <Route path="/student/[classroom]/activity/written" def={[, , fb0, , NotFound0]} context={context}>
                            <Route path="/student/[classroom]/activity/written/[written]" def={[pg54, , fb0, , NotFound0]} context={context}>
                                <Route path="/student/[classroom]/activity/written/[written]/translation" def={[, , fb0, , NotFound0]} context={context}/>
                            </Route>
                        </Route>
                    </Route>
                    <Route path="/student/[classroom]/files" def={[pg56, , fb0, , NotFound0]} context={context}>
                        <Route path="/student/[classroom]/files/translation" def={[, , fb0, , NotFound0]} context={context}/>
                    </Route>
                </Route>
            </Route>
            <Route path="/teacher" def={[, , fb0, , NotFound0]} context={context}>
                <Route path="/teacher/[classroom]" def={[, , fb0, , NotFound0]} context={context}>
                    <Route path="/teacher/[classroom]/activity" def={[, , fb0, , NotFound0]} context={context}>
                        <Route path="/teacher/[classroom]/activity/office" def={[, , fb0, , NotFound0]} context={context}>
                            <Route path="/teacher/[classroom]/activity/office/file-explorer" def={[pg62, , fb0, , NotFound0]} context={context}/>
                            <Route path="/teacher/[classroom]/activity/office/markdown" def={[pg63, , fb0, , NotFound0]} context={context}/>
                            <Route path="/teacher/[classroom]/activity/office/selection" def={[pg64, , fb0, , NotFound0]} context={context}/>
                        </Route>
                        <Route path="/teacher/[classroom]/activity/security" def={[, , fb0, , NotFound0]} context={context}>
                            <Route path="/teacher/[classroom]/activity/security/office-day" def={[, , fb0, , NotFound0]} context={context}>
                                <Route path="/teacher/[classroom]/activity/security/office-day/day-1" def={[pg67, , fb0, , NotFound0]} context={context}/>
                            </Route>
                        </Route>
                    </Route>
                    <Route path="/teacher/[classroom]/results" def={[pg68, , fb0, , NotFound0]} context={context}>
                        <Route path="/teacher/[classroom]/results/translation" def={[, , fb0, , NotFound0]} context={context}/>
                    </Route>
                    <Route path="/teacher/[classroom]/screen" def={[pg70, , fb0, , NotFound0]} context={context}>
                        <Route path="/teacher/[classroom]/screen/translation" def={[, , fb0, , NotFound0]} context={context}/>
                    </Route>
                    <Route path="/teacher/[classroom]/student" def={[, , fb0, , NotFound0]} context={context}>
                        <Route path="/teacher/[classroom]/student/[student]" def={[pg73, , fb0, , NotFound0]} context={context}>
                            <Route path="/teacher/[classroom]/student/[student]/translation" def={[, , fb0, , NotFound0]} context={context}/>
                        </Route>
                    </Route>
                    <Route path="/teacher/[classroom]/written" def={[, , fb0, , NotFound0]} context={context}>
                        <Route path="/teacher/[classroom]/written/[written]" def={[pg76, , fb0, , NotFound0]} context={context}>
                            <Route path="/teacher/[classroom]/written/[written]/translation" def={[, , fb0, , NotFound0]} context={context}/>
                            <Route path="/teacher/[classroom]/written/[written]/view" def={[, , fb0, , NotFound0]} context={context}>
                                <Route path="/teacher/[classroom]/written/[written]/view/[upload]" def={[pg79, , fb0, , NotFound0]} context={context}>
                                    <Route path="/teacher/[classroom]/written/[written]/view/[upload]/translation" def={[, , fb0, , NotFound0]} context={context}/>
                                </Route>
                            </Route>
                        </Route>
                    </Route>
                </Route>
                <Route path="/teacher/access" def={[pg81, , fb0, , NotFound0]} context={context}>
                    <Route path="/teacher/access/translation" def={[, , fb0, , NotFound0]} context={context}/>
                </Route>
                <Route path="/teacher/classes" def={[pg83, ly83, fb0, , NotFound0]} context={context}>
                    <Route path="/teacher/classes/[classroom]" def={[pg84, , fb0, , NotFound0]} context={context}>
                        <Route path="/teacher/classes/[classroom]/[tab]" def={[pg85, , fb0, , NotFound0]} context={context}>
                            <Route path="/teacher/classes/[classroom]/[tab]/translation" def={[, , fb0, , NotFound0]} context={context}/>
                        </Route>
                    </Route>
                    <Route path="/teacher/classes/translation" def={[, , fb0, , NotFound0]} context={context}/>
                </Route>
                <Route path="/teacher/files" def={[pg88, , fb0, , NotFound0]} context={context}>
                    <Route path="/teacher/files/translation" def={[, , fb0, , NotFound0]} context={context}/>
                </Route>
                <Route path="/teacher/presentations" def={[pg90, , fb0, , NotFound0]} context={context}>
                    <Route path="/teacher/presentations/[presentation]" def={[pg91, , fb0, , NotFound0]} context={context}>
                        <Route path="/teacher/presentations/[presentation]/broadcast" def={[, , fb0, , NotFound0]} context={context}>
                            <Route path="/teacher/presentations/[presentation]/broadcast/[classroom]" def={[pg93, , fb0, , NotFound0]} context={context}/>
                        </Route>
                    </Route>
                    <Route path="/teacher/presentations/translation" def={[, , fb0, , NotFound0]} context={context}/>
                </Route>
                <Route path="/teacher/written" def={[pg95, , fb0, , NotFound0]} context={context}>
                    <Route path="/teacher/written/[written]" def={[pg96, , fb0, , NotFound0]} context={context}/>
                </Route>
            </Route>
        </Route>
    )
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function intl<T extends PageComponent | ContainerComponent | React.ReactNode>(
    page: T,
    translations: Record<string, T>,
    lang = ""
): T {
    const candidate1 = translations[lang]
    if (candidate1) return candidate1

    const [prefix] = lang.split("-")
    const candidate2 = translations[prefix]
    if (candidate2) return candidate2

    return page
}

type PageComponent = React.FC<{ params: Record<string, string> }>;
type ContainerComponent = React.FC<{
  children: React.ReactNode;
  params: Record<string, string>;
}>;

interface RouteProps {
  path: string;
  def: [
    Page?: PageComponent,
    Layout?: ContainerComponent,
    Loading?: React.FC,
    Access?: React.FC<{ children: React.ReactNode }>,
    NotFound?: React.FC,
  ];
  children?: RouteChild | RouteChild[];
  context: RouteMatch | null;
}

type RouteChild = React.ReactElement<{
  path: string;
  def: [
    Page?: PageComponent,
    Layout?: ContainerComponent,
    Loading?: React.FC,
    Access?: React.FC<{ children: React.ReactNode }>,
    NotFound?: React.FC,
  ];
}>;

/**
 * If we reach this component, that means that the component's "path"
 * already matches the beginning of the browser path.
 * We have now to check if any child matches the next part of the path.
 * If not, we display the "NotFound".
 */
function Route(props: RouteProps) {
  const { def, children, context } = props;
  if (!context) return null;

  const [Page, Layout, Loading, Access, NotFound] = def;
  const notFound = NotFound ? <NotFound /> : null;
  if (context.path === "/") {
    // Special case of root path
    if (!Page) return notFound;

    let root = <Page params={{}} />;
    if (Loading) root = <React.Suspense fallback={<Loading />}>{root}</React.Suspense>;
    if (Layout) root = <Layout params={{}}>{root}</Layout>;
    if (Access) root = <Access>{root}</Access>;
    return root;
  }
  const array = ensureArray(children)
    .map((r) => [matchRoute(r.props.path, [context.route]), r])
    .filter(([match]) => match !== null) as Array<[RouteMatch, RouteChild]>;
  const [best] = array.sort(sortRouteMatchArray);

  if (!best) return notFound;

  const [match, routeChild] = best;
  if (!match.full) {
    let full = routeChild
    if (Layout) full = <Layout params={context.params}>{full}</Layout>
    return full;
  }

  if (!routeChild) return notFound;
    
  const [PageChild, LayoutChild, LoadingChild, AccessChild] = routeChild.props.def;
  if (!PageChild) return notFound;

  let element = <PageChild params={context.params} />;
  if (LoadingChild) element = <React.Suspense fallback={<LoadingChild />}>{element}</React.Suspense>;
  if (LayoutChild) element = <LayoutChild params={context.params}>{element}</LayoutChild>;
  if (AccessChild) element = <AccessChild>{element}</AccessChild>;
  if (Layout) element = <Layout params={context.params}>{element}</Layout>;
  return element;
}

function ensureArray<T>(children: T | T[] | undefined): T[] {
  if (!children) return [];
  if (Array.isArray(children)) return children;
  return [children];
}

/**
 * The fist element of the array will be the one
 * that matches the best.
 */
function sortRouteMatchArray([a]: [RouteMatch, RouteChild], [b]: [RouteMatch, RouteChild]): number {
  const scoreA = (a.full ? 1000 : 0) - a.paramsCount;
  const scoreB = (b.full ? 1000 : 0) - b.paramsCount;
  return scoreB - scoreA;
}
