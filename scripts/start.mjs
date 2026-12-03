/**
 * Development environment: run in parallel
 *
 * - the backend in Docker (`scripts/backend.mjs`: Apache + PHP, MariaDB, phpMyAdmin),
 * - the frontend compilation in watch mode (`npm start` in `frontend/`), which writes
 *   the build into `backend/www`, served by the Apache container.
 *
 * Every line of their logs is prefixed with the name of its task, in its own color.
 * When one task stops, the other one is stopped too. Ctrl+C stops both.
 *
 * Usage: `node scripts/start.mjs [task...]`, where `task` is `docker` or `front`
 * (all the tasks by default).
 */
import { spawn } from "node:child_process"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..")

const TASKS = [
    {
        name: "docker",
        color: 36, // cyan
        command: "node",
        args: ["scripts/backend.mjs"],
        cwd: ROOT,
    },
    {
        name: "front",
        color: 35, // magenta
        command: "npm",
        args: ["start"],
        cwd: resolve(ROOT, "frontend"),
    },
]

const selected = process.argv.slice(2)
const tasks = selected.length > 0 ? TASKS.filter(({ name }) => selected.includes(name)) : TASKS
if (tasks.length === 0) {
    console.error(`Unknown task(s): ${selected.join(", ")}. Available: ${TASKS.map(({ name }) => name).join(", ")}`)
    process.exit(1)
}
const width = Math.max(...tasks.map(({ name }) => name.length))
const children = tasks.map(startTask)
let exitCode = 0
let stopping = false

// Ctrl+C is also received by the children (same process group): they stop by themselves.
process.on("SIGINT", () => {
    stopping = true
})

/**
 * Start a task, prefix its logs, and stop the other tasks when it exits.
 *
 * Caveat: the outputs are pipes, not terminals, so `FORCE_COLOR` is set to keep
 * the colors of the tools that support it.
 */
function startTask(task) {
    const child = spawn(task.command, task.args, {
        cwd: task.cwd,
        env: { ...process.env, FORCE_COLOR: "1" },
        stdio: ["inherit", "pipe", "pipe"],
    })
    const prefix = `\x1b[${task.color};1m${task.name.padEnd(width)} │\x1b[0m `
    pipeLines(child.stdout, process.stdout, prefix)
    pipeLines(child.stderr, process.stderr, prefix)
    child.on("error", (error) => {
        process.stderr.write(`${prefix}${error.message}\n`)
    })
    child.on("exit", (code, signal) => {
        process.stdout.write(`${prefix}\x1b[2mstopped (${signal ?? `code ${code}`})\x1b[0m\n`)
        if (code) exitCode = code
        child.done = true
        if (!stopping) {
            stopping = true
            for (const other of children) if (!other.done) other.kill("SIGINT")
        }
        if (children.every(({ done }) => done)) process.exit(exitCode)
    })
    return child
}

/**
 * Copy `input` to `output`, line by line, with `prefix` at the start of each line.
 *
 * Caveat: progress bars redraw their line with "\r". Only the last state of such a line
 * is written, when the line ends, to avoid flooding the logs.
 */
function pipeLines(input, output, prefix) {
    let pending = ""
    input.setEncoding("utf8")
    input.on("data", (chunk) => {
        const lines = (pending + chunk).split("\n")
        pending = lines.pop() ?? ""
        for (const line of lines) writeLine(line)
    })
    input.on("end", () => {
        if (pending) writeLine(pending)
    })

    function writeLine(line) {
        const visible = line.replace(/\r$/, "").split("\r").pop() ?? ""
        output.write(`${prefix}${visible}\n`)
    }
}
