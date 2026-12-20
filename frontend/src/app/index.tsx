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
import Layout10 from "./student/[classroom]/layout"
import Layout84 from "./teacher/classes/layout"
import Loading0 from "./loading"
import NotFound0 from "./404"
const Page0 = React.lazy(() => import("./page"))
const Page2 = React.lazy(() => import("./access/[access]/page"))
const Page4 = React.lazy(() => import("./help/page"))
const Page5 = React.lazy(() => import("./help/[page]/page"))
const Page7 = React.lazy(() => import("./screen/[room]/page"))
const Page13 = React.lazy(() => import("./student/[classroom]/activity/AI/CRAFT/page"))
const Page14 = React.lazy(() => import("./student/[classroom]/activity/AI/GPS/page"))
const Page16 = React.lazy(() => import("./student/[classroom]/activity/AI/RAG/embedding/page"))
const Page17 = React.lazy(() => import("./student/[classroom]/activity/AI/RAG/embedding2/page"))
const Page18 = React.lazy(() => import("./student/[classroom]/activity/AI/bilan-1/page"))
const Page19 = React.lazy(() => import("./student/[classroom]/activity/AI/chess/page"))
const Page20 = React.lazy(() => import("./student/[classroom]/activity/AI/eliza/page"))
const Page21 = React.lazy(() => import("./student/[classroom]/activity/AI/le-chat-mange-la/page"))
const Page22 = React.lazy(() => import("./student/[classroom]/activity/AI/mycin/page"))
const Page23 = React.lazy(() => import("./student/[classroom]/activity/AI/neural-network/page"))
const Page24 = React.lazy(() => import("./student/[classroom]/activity/AI/perceptron/page"))
const Page25 = React.lazy(() => import("./student/[classroom]/activity/AI/types-ia-generatives/page"))
const Page26 = React.lazy(() => import("./student/[classroom]/activity/AI/usage/page"))
const Page28 = React.lazy(() => import("./student/[classroom]/activity/office/markdown/page"))
const Page30 = React.lazy(() => import("./student/[classroom]/activity/office/selection/file-explorer/page"))
const Page31 = React.lazy(() => import("./student/[classroom]/activity/office/selection/multi/page"))
const Page32 = React.lazy(() => import("./student/[classroom]/activity/office/selection/multi/[page]/page"))
const Page33 = React.lazy(() => import("./student/[classroom]/activity/office/selection/text/page"))
const Page34 = React.lazy(() => import("./student/[classroom]/activity/office/spreadsheet/page"))
const Page37 = React.lazy(() => import("./student/[classroom]/activity/presentation/[presentation]/[page]/page"))
const Page41 = React.lazy(() => import("./student/[classroom]/activity/security/cypher/monoalphabet/frequencies/page"))
const Page42 = React.lazy(() => import("./student/[classroom]/activity/security/cypher/pigpen/page"))
const Page43 = React.lazy(() => import("./student/[classroom]/activity/security/cypher/vigenere/page"))
const Page44 = React.lazy(() => import("./student/[classroom]/activity/security/detect-dangerous-emails/page"))
const Page46 = React.lazy(() => import("./student/[classroom]/activity/security/network/quiz/page"))
const Page48 = React.lazy(() => import("./student/[classroom]/activity/security/office-day/day-1/page"))
const Page50 = React.lazy(() => import("./student/[classroom]/activity/security/personal-data/AI-Act/page"))
const Page51 = React.lazy(() => import("./student/[classroom]/activity/security/personal-data/RGPD/page"))
const Page52 = React.lazy(() => import("./student/[classroom]/activity/security/personal-data/anonymous/page"))
const Page53 = React.lazy(() => import("./student/[classroom]/activity/security/wheel-lock/page"))
const Page55 = React.lazy(() => import("./student/[classroom]/activity/written/[written]/page"))
const Page57 = React.lazy(() => import("./student/[classroom]/files/page"))
const Page63 = React.lazy(() => import("./teacher/[classroom]/activity/office/file-explorer/page"))
const Page64 = React.lazy(() => import("./teacher/[classroom]/activity/office/markdown/page"))
const Page65 = React.lazy(() => import("./teacher/[classroom]/activity/office/selection/page"))
const Page68 = React.lazy(() => import("./teacher/[classroom]/activity/security/office-day/day-1/page"))
const Page69 = React.lazy(() => import("./teacher/[classroom]/results/page"))
const Page71 = React.lazy(() => import("./teacher/[classroom]/screen/page"))
const Page74 = React.lazy(() => import("./teacher/[classroom]/student/[student]/page"))
const Page77 = React.lazy(() => import("./teacher/[classroom]/written/[written]/page"))
const Page80 = React.lazy(() => import("./teacher/[classroom]/written/[written]/view/[upload]/page"))
const Page82 = React.lazy(() => import("./teacher/access/page"))
const Page84 = React.lazy(() => import("./teacher/classes/page"))
const Page85 = React.lazy(() => import("./teacher/classes/[classroom]/page"))
const Page86 = React.lazy(() => import("./teacher/classes/[classroom]/[tab]/page"))
const Page89 = React.lazy(() => import("./teacher/files/page"))
const Page91 = React.lazy(() => import("./teacher/presentations/page"))
const Page92 = React.lazy(() => import("./teacher/presentations/[presentation]/page"))
const Page94 = React.lazy(() => import("./teacher/presentations/[presentation]/broadcast/[classroom]/page"))
const Page96 = React.lazy(() => import("./teacher/written/page"))
const Page97 = React.lazy(() => import("./teacher/written/[written]/page"))

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function App({ lang }: { lang?: string }) {
    const context = useRouteContext()
    const fb0 = Loading0
    const ly0 = Layout0
    const pg0 = Page0
    const pg2 = Page2
    const pg4 = Page4
    const pg5 = Page5
    const pg7 = Page7
    const ly10 = Layout10
    const pg13 = Page13
    const pg14 = Page14
    const pg16 = Page16
    const pg17 = Page17
    const pg18 = Page18
    const pg19 = Page19
    const pg20 = Page20
    const pg21 = Page21
    const pg22 = Page22
    const pg23 = Page23
    const pg24 = Page24
    const pg25 = Page25
    const pg26 = Page26
    const pg28 = Page28
    const pg30 = Page30
    const pg31 = Page31
    const pg32 = Page32
    const pg33 = Page33
    const pg34 = Page34
    const pg37 = Page37
    const pg41 = Page41
    const pg42 = Page42
    const pg43 = Page43
    const pg44 = Page44
    const pg46 = Page46
    const pg48 = Page48
    const pg50 = Page50
    const pg51 = Page51
    const pg52 = Page52
    const pg53 = Page53
    const pg55 = Page55
    const pg57 = Page57
    const pg63 = Page63
    const pg64 = Page64
    const pg65 = Page65
    const pg68 = Page68
    const pg69 = Page69
    const pg71 = Page71
    const pg74 = Page74
    const pg77 = Page77
    const pg80 = Page80
    const pg82 = Page82
    const ly84 = Layout84
    const pg84 = Page84
    const pg85 = Page85
    const pg86 = Page86
    const pg89 = Page89
    const pg91 = Page91
    const pg92 = Page92
    const pg94 = Page94
    const pg96 = Page96
    const pg97 = Page97
    return (
        <Route path="/" def={[pg0, ly0, fb0, , NotFound0]} context={context}>
            <Route path="/access" def={[, , fb0, , NotFound0]} context={context}>
                <Route path="/access/[access]" def={[pg2, , fb0, , NotFound0]} context={context}>
                    <Route path="/access/[access]/translation" def={[, , fb0, , NotFound0]} context={context}/>
                </Route>
            </Route>
            <Route path="/help" def={[pg4, , fb0, , NotFound0]} context={context}>
                <Route path="/help/[page]" def={[pg5, , fb0, , NotFound0]} context={context}/>
            </Route>
            <Route path="/screen" def={[, , fb0, , NotFound0]} context={context}>
                <Route path="/screen/[room]" def={[pg7, , fb0, , NotFound0]} context={context}>
                    <Route path="/screen/[room]/translation" def={[, , fb0, , NotFound0]} context={context}/>
                </Route>
            </Route>
            <Route path="/student" def={[, , fb0, , NotFound0]} context={context}>
                <Route path="/student/[classroom]" def={[, ly10, fb0, , NotFound0]} context={context}>
                    <Route path="/student/[classroom]/activity" def={[, , fb0, , NotFound0]} context={context}>
                        <Route path="/student/[classroom]/activity/AI" def={[, , fb0, , NotFound0]} context={context}>
                            <Route path="/student/[classroom]/activity/AI/CRAFT" def={[pg13, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/GPS" def={[pg14, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/RAG" def={[, , fb0, , NotFound0]} context={context}>
                                <Route path="/student/[classroom]/activity/AI/RAG/embedding" def={[pg16, , fb0, , NotFound0]} context={context}/>
                                <Route path="/student/[classroom]/activity/AI/RAG/embedding2" def={[pg17, , fb0, , NotFound0]} context={context}/>
                            </Route>
                            <Route path="/student/[classroom]/activity/AI/bilan-1" def={[pg18, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/chess" def={[pg19, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/eliza" def={[pg20, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/le-chat-mange-la" def={[pg21, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/mycin" def={[pg22, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/neural-network" def={[pg23, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/perceptron" def={[pg24, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/types-ia-generatives" def={[pg25, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/AI/usage" def={[pg26, , fb0, , NotFound0]} context={context}/>
                        </Route>
                        <Route path="/student/[classroom]/activity/office" def={[, , fb0, , NotFound0]} context={context}>
                            <Route path="/student/[classroom]/activity/office/markdown" def={[pg28, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/office/selection" def={[, , fb0, , NotFound0]} context={context}>
                                <Route path="/student/[classroom]/activity/office/selection/file-explorer" def={[pg30, , fb0, , NotFound0]} context={context}/>
                                <Route path="/student/[classroom]/activity/office/selection/multi" def={[pg31, , fb0, , NotFound0]} context={context}>
                                    <Route path="/student/[classroom]/activity/office/selection/multi/[page]" def={[pg32, , fb0, , NotFound0]} context={context}/>
                                </Route>
                                <Route path="/student/[classroom]/activity/office/selection/text" def={[pg33, , fb0, , NotFound0]} context={context}/>
                            </Route>
                            <Route path="/student/[classroom]/activity/office/spreadsheet" def={[pg34, , fb0, , NotFound0]} context={context}/>
                        </Route>
                        <Route path="/student/[classroom]/activity/presentation" def={[, , fb0, , NotFound0]} context={context}>
                            <Route path="/student/[classroom]/activity/presentation/[presentation]" def={[, , fb0, , NotFound0]} context={context}>
                                <Route path="/student/[classroom]/activity/presentation/[presentation]/[page]" def={[pg37, , fb0, , NotFound0]} context={context}/>
                            </Route>
                        </Route>
                        <Route path="/student/[classroom]/activity/security" def={[, , fb0, , NotFound0]} context={context}>
                            <Route path="/student/[classroom]/activity/security/cypher" def={[, , fb0, , NotFound0]} context={context}>
                                <Route path="/student/[classroom]/activity/security/cypher/monoalphabet" def={[, , fb0, , NotFound0]} context={context}>
                                    <Route path="/student/[classroom]/activity/security/cypher/monoalphabet/frequencies" def={[pg41, , fb0, , NotFound0]} context={context}/>
                                </Route>
                                <Route path="/student/[classroom]/activity/security/cypher/pigpen" def={[pg42, , fb0, , NotFound0]} context={context}/>
                                <Route path="/student/[classroom]/activity/security/cypher/vigenere" def={[pg43, , fb0, , NotFound0]} context={context}/>
                            </Route>
                            <Route path="/student/[classroom]/activity/security/detect-dangerous-emails" def={[pg44, , fb0, , NotFound0]} context={context}/>
                            <Route path="/student/[classroom]/activity/security/network" def={[, , fb0, , NotFound0]} context={context}>
                                <Route path="/student/[classroom]/activity/security/network/quiz" def={[pg46, , fb0, , NotFound0]} context={context}/>
                            </Route>
                            <Route path="/student/[classroom]/activity/security/office-day" def={[, , fb0, , NotFound0]} context={context}>
                                <Route path="/student/[classroom]/activity/security/office-day/day-1" def={[pg48, , fb0, , NotFound0]} context={context}/>
                            </Route>
                            <Route path="/student/[classroom]/activity/security/personal-data" def={[, , fb0, , NotFound0]} context={context}>
                                <Route path="/student/[classroom]/activity/security/personal-data/AI-Act" def={[pg50, , fb0, , NotFound0]} context={context}/>
                                <Route path="/student/[classroom]/activity/security/personal-data/RGPD" def={[pg51, , fb0, , NotFound0]} context={context}/>
                                <Route path="/student/[classroom]/activity/security/personal-data/anonymous" def={[pg52, , fb0, , NotFound0]} context={context}/>
                            </Route>
                            <Route path="/student/[classroom]/activity/security/wheel-lock" def={[pg53, , fb0, , NotFound0]} context={context}/>
                        </Route>
                        <Route path="/student/[classroom]/activity/written" def={[, , fb0, , NotFound0]} context={context}>
                            <Route path="/student/[classroom]/activity/written/[written]" def={[pg55, , fb0, , NotFound0]} context={context}>
                                <Route path="/student/[classroom]/activity/written/[written]/translation" def={[, , fb0, , NotFound0]} context={context}/>
                            </Route>
                        </Route>
                    </Route>
                    <Route path="/student/[classroom]/files" def={[pg57, , fb0, , NotFound0]} context={context}>
                        <Route path="/student/[classroom]/files/translation" def={[, , fb0, , NotFound0]} context={context}/>
                    </Route>
                </Route>
            </Route>
            <Route path="/teacher" def={[, , fb0, , NotFound0]} context={context}>
                <Route path="/teacher/[classroom]" def={[, , fb0, , NotFound0]} context={context}>
                    <Route path="/teacher/[classroom]/activity" def={[, , fb0, , NotFound0]} context={context}>
                        <Route path="/teacher/[classroom]/activity/office" def={[, , fb0, , NotFound0]} context={context}>
                            <Route path="/teacher/[classroom]/activity/office/file-explorer" def={[pg63, , fb0, , NotFound0]} context={context}/>
                            <Route path="/teacher/[classroom]/activity/office/markdown" def={[pg64, , fb0, , NotFound0]} context={context}/>
                            <Route path="/teacher/[classroom]/activity/office/selection" def={[pg65, , fb0, , NotFound0]} context={context}/>
                        </Route>
                        <Route path="/teacher/[classroom]/activity/security" def={[, , fb0, , NotFound0]} context={context}>
                            <Route path="/teacher/[classroom]/activity/security/office-day" def={[, , fb0, , NotFound0]} context={context}>
                                <Route path="/teacher/[classroom]/activity/security/office-day/day-1" def={[pg68, , fb0, , NotFound0]} context={context}/>
                            </Route>
                        </Route>
                    </Route>
                    <Route path="/teacher/[classroom]/results" def={[pg69, , fb0, , NotFound0]} context={context}>
                        <Route path="/teacher/[classroom]/results/translation" def={[, , fb0, , NotFound0]} context={context}/>
                    </Route>
                    <Route path="/teacher/[classroom]/screen" def={[pg71, , fb0, , NotFound0]} context={context}>
                        <Route path="/teacher/[classroom]/screen/translation" def={[, , fb0, , NotFound0]} context={context}/>
                    </Route>
                    <Route path="/teacher/[classroom]/student" def={[, , fb0, , NotFound0]} context={context}>
                        <Route path="/teacher/[classroom]/student/[student]" def={[pg74, , fb0, , NotFound0]} context={context}>
                            <Route path="/teacher/[classroom]/student/[student]/translation" def={[, , fb0, , NotFound0]} context={context}/>
                        </Route>
                    </Route>
                    <Route path="/teacher/[classroom]/written" def={[, , fb0, , NotFound0]} context={context}>
                        <Route path="/teacher/[classroom]/written/[written]" def={[pg77, , fb0, , NotFound0]} context={context}>
                            <Route path="/teacher/[classroom]/written/[written]/translation" def={[, , fb0, , NotFound0]} context={context}/>
                            <Route path="/teacher/[classroom]/written/[written]/view" def={[, , fb0, , NotFound0]} context={context}>
                                <Route path="/teacher/[classroom]/written/[written]/view/[upload]" def={[pg80, , fb0, , NotFound0]} context={context}>
                                    <Route path="/teacher/[classroom]/written/[written]/view/[upload]/translation" def={[, , fb0, , NotFound0]} context={context}/>
                                </Route>
                            </Route>
                        </Route>
                    </Route>
                </Route>
                <Route path="/teacher/access" def={[pg82, , fb0, , NotFound0]} context={context}>
                    <Route path="/teacher/access/translation" def={[, , fb0, , NotFound0]} context={context}/>
                </Route>
                <Route path="/teacher/classes" def={[pg84, ly84, fb0, , NotFound0]} context={context}>
                    <Route path="/teacher/classes/[classroom]" def={[pg85, , fb0, , NotFound0]} context={context}>
                        <Route path="/teacher/classes/[classroom]/[tab]" def={[pg86, , fb0, , NotFound0]} context={context}>
                            <Route path="/teacher/classes/[classroom]/[tab]/translation" def={[, , fb0, , NotFound0]} context={context}/>
                        </Route>
                    </Route>
                    <Route path="/teacher/classes/translation" def={[, , fb0, , NotFound0]} context={context}/>
                </Route>
                <Route path="/teacher/files" def={[pg89, , fb0, , NotFound0]} context={context}>
                    <Route path="/teacher/files/translation" def={[, , fb0, , NotFound0]} context={context}/>
                </Route>
                <Route path="/teacher/presentations" def={[pg91, , fb0, , NotFound0]} context={context}>
                    <Route path="/teacher/presentations/[presentation]" def={[pg92, , fb0, , NotFound0]} context={context}>
                        <Route path="/teacher/presentations/[presentation]/broadcast" def={[, , fb0, , NotFound0]} context={context}>
                            <Route path="/teacher/presentations/[presentation]/broadcast/[classroom]" def={[pg94, , fb0, , NotFound0]} context={context}/>
                        </Route>
                    </Route>
                    <Route path="/teacher/presentations/translation" def={[, , fb0, , NotFound0]} context={context}/>
                </Route>
                <Route path="/teacher/written" def={[pg96, , fb0, , NotFound0]} context={context}>
                    <Route path="/teacher/written/[written]" def={[pg97, , fb0, , NotFound0]} context={context}/>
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
