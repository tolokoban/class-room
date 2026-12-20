/**
 * build-react-routes
 *
 * WARNING! this file has been generated automatically.
 * Please do not edit it because it will probably be overwritten.
 *
 * If you find a bug or if you need an improvement, please fill an issue:
 * https://github.com/tolokoban/build-react-routes/issues
 */
export type RoutePath =
    | "/"
    | "/access"
    | "/access/[access]"
    | "/help"
    | "/help/[page]"
    | "/screen"
    | "/screen/[room]"
    | "/student"
    | "/student/[classroom]"
    | "/student/[classroom]/activity"
    | "/student/[classroom]/activity/AI"
    | "/student/[classroom]/activity/AI/CRAFT"
    | "/student/[classroom]/activity/AI/GPS"
    | "/student/[classroom]/activity/AI/RAG"
    | "/student/[classroom]/activity/AI/RAG/embedding"
    | "/student/[classroom]/activity/AI/RAG/embedding2"
    | "/student/[classroom]/activity/AI/bilan-1"
    | "/student/[classroom]/activity/AI/chess"
    | "/student/[classroom]/activity/AI/eliza"
    | "/student/[classroom]/activity/AI/le-chat-mange-la"
    | "/student/[classroom]/activity/AI/mycin"
    | "/student/[classroom]/activity/AI/neural-network"
    | "/student/[classroom]/activity/AI/perceptron"
    | "/student/[classroom]/activity/AI/types-ia-generatives"
    | "/student/[classroom]/activity/AI/usage"
    | "/student/[classroom]/activity/office"
    | "/student/[classroom]/activity/office/markdown"
    | "/student/[classroom]/activity/office/selection"
    | "/student/[classroom]/activity/office/selection/file-explorer"
    | "/student/[classroom]/activity/office/selection/multi"
    | "/student/[classroom]/activity/office/selection/multi/[page]"
    | "/student/[classroom]/activity/office/selection/text"
    | "/student/[classroom]/activity/office/spreadsheet"
    | "/student/[classroom]/activity/presentation"
    | "/student/[classroom]/activity/presentation/[presentation]"
    | "/student/[classroom]/activity/presentation/[presentation]/[page]"
    | "/student/[classroom]/activity/security"
    | "/student/[classroom]/activity/security/cypher"
    | "/student/[classroom]/activity/security/cypher/monoalphabet"
    | "/student/[classroom]/activity/security/cypher/monoalphabet/frequencies"
    | "/student/[classroom]/activity/security/cypher/pigpen"
    | "/student/[classroom]/activity/security/cypher/vigenere"
    | "/student/[classroom]/activity/security/detect-dangerous-emails"
    | "/student/[classroom]/activity/security/network"
    | "/student/[classroom]/activity/security/network/quiz"
    | "/student/[classroom]/activity/security/office-day"
    | "/student/[classroom]/activity/security/office-day/day-1"
    | "/student/[classroom]/activity/security/personal-data"
    | "/student/[classroom]/activity/security/personal-data/AI-Act"
    | "/student/[classroom]/activity/security/personal-data/RGPD"
    | "/student/[classroom]/activity/security/personal-data/anonymous"
    | "/student/[classroom]/activity/security/wheel-lock"
    | "/student/[classroom]/activity/written"
    | "/student/[classroom]/activity/written/[written]"
    | "/student/[classroom]/files"
    | "/teacher"
    | "/teacher/[classroom]"
    | "/teacher/[classroom]/activity"
    | "/teacher/[classroom]/activity/office"
    | "/teacher/[classroom]/activity/office/file-explorer"
    | "/teacher/[classroom]/activity/office/markdown"
    | "/teacher/[classroom]/activity/office/selection"
    | "/teacher/[classroom]/activity/security"
    | "/teacher/[classroom]/activity/security/office-day"
    | "/teacher/[classroom]/activity/security/office-day/day-1"
    | "/teacher/[classroom]/results"
    | "/teacher/[classroom]/screen"
    | "/teacher/[classroom]/student"
    | "/teacher/[classroom]/student/[student]"
    | "/teacher/[classroom]/written"
    | "/teacher/[classroom]/written/[written]"
    | "/teacher/[classroom]/written/[written]/view"
    | "/teacher/[classroom]/written/[written]/view/[upload]"
    | "/teacher/access"
    | "/teacher/classes"
    | "/teacher/classes/[classroom]"
    | "/teacher/classes/[classroom]/[tab]"
    | "/teacher/files"
    | "/teacher/presentations"
    | "/teacher/presentations/[presentation]"
    | "/teacher/presentations/[presentation]/broadcast"
    | "/teacher/presentations/[presentation]/broadcast/[classroom]"
    | "/teacher/written"
    | "/teacher/written/[written]"

export function isRoutePath(path: string): path is RoutePath {
    return ["/","/access","/access/[access]","/help","/help/[page]","/screen","/screen/[room]","/student","/student/[classroom]","/student/[classroom]/activity","/student/[classroom]/activity/AI","/student/[classroom]/activity/AI/CRAFT","/student/[classroom]/activity/AI/GPS","/student/[classroom]/activity/AI/RAG","/student/[classroom]/activity/AI/RAG/embedding","/student/[classroom]/activity/AI/RAG/embedding2","/student/[classroom]/activity/AI/bilan-1","/student/[classroom]/activity/AI/chess","/student/[classroom]/activity/AI/eliza","/student/[classroom]/activity/AI/le-chat-mange-la","/student/[classroom]/activity/AI/mycin","/student/[classroom]/activity/AI/neural-network","/student/[classroom]/activity/AI/perceptron","/student/[classroom]/activity/AI/types-ia-generatives","/student/[classroom]/activity/AI/usage","/student/[classroom]/activity/office","/student/[classroom]/activity/office/markdown","/student/[classroom]/activity/office/selection","/student/[classroom]/activity/office/selection/file-explorer","/student/[classroom]/activity/office/selection/multi","/student/[classroom]/activity/office/selection/multi/[page]","/student/[classroom]/activity/office/selection/text","/student/[classroom]/activity/office/spreadsheet","/student/[classroom]/activity/presentation","/student/[classroom]/activity/presentation/[presentation]","/student/[classroom]/activity/presentation/[presentation]/[page]","/student/[classroom]/activity/security","/student/[classroom]/activity/security/cypher","/student/[classroom]/activity/security/cypher/monoalphabet","/student/[classroom]/activity/security/cypher/monoalphabet/frequencies","/student/[classroom]/activity/security/cypher/pigpen","/student/[classroom]/activity/security/cypher/vigenere","/student/[classroom]/activity/security/detect-dangerous-emails","/student/[classroom]/activity/security/network","/student/[classroom]/activity/security/network/quiz","/student/[classroom]/activity/security/office-day","/student/[classroom]/activity/security/office-day/day-1","/student/[classroom]/activity/security/personal-data","/student/[classroom]/activity/security/personal-data/AI-Act","/student/[classroom]/activity/security/personal-data/RGPD","/student/[classroom]/activity/security/personal-data/anonymous","/student/[classroom]/activity/security/wheel-lock","/student/[classroom]/activity/written","/student/[classroom]/activity/written/[written]","/student/[classroom]/files","/teacher","/teacher/[classroom]","/teacher/[classroom]/activity","/teacher/[classroom]/activity/office","/teacher/[classroom]/activity/office/file-explorer","/teacher/[classroom]/activity/office/markdown","/teacher/[classroom]/activity/office/selection","/teacher/[classroom]/activity/security","/teacher/[classroom]/activity/security/office-day","/teacher/[classroom]/activity/security/office-day/day-1","/teacher/[classroom]/results","/teacher/[classroom]/screen","/teacher/[classroom]/student","/teacher/[classroom]/student/[student]","/teacher/[classroom]/written","/teacher/[classroom]/written/[written]","/teacher/[classroom]/written/[written]/view","/teacher/[classroom]/written/[written]/view/[upload]","/teacher/access","/teacher/classes","/teacher/classes/[classroom]","/teacher/classes/[classroom]/[tab]","/teacher/files","/teacher/presentations","/teacher/presentations/[presentation]","/teacher/presentations/[presentation]/broadcast","/teacher/presentations/[presentation]/broadcast/[classroom]","/teacher/written","/teacher/written/[written]"].includes(path)
}

export interface RouteMatch {
    path: string
    route: RoutePath
    params: Record<string, string>
    /**
     * Does it match the full path?
     */
    full: boolean
    /**
     * Number of params in the route
     */
    paramsCount: number
}
