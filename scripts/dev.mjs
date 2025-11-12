#!/usr/bin/env node
import { spawn } from "node:child_process";

const port = process.env.DEV_PORT || "3003";
const child = spawn("next", ["dev", "-p", port], {
  stdio: "inherit",
  shell: process.platform === "win32",
});

child.on("close", (code) => process.exit(code ?? 0));
