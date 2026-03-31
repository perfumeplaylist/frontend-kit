#!/usr/bin/env node

import { runPrompts } from './prompts.js'
import { generateProject } from './generator.js'
import { installDependencies } from './installer.js'
import * as p from '@clack/prompts'
import pc from 'picocolors'
import * as path from 'path'

async function main() {
  try {
    // Step 1: Collect user input
    const options = await runPrompts()

    // Step 2: Generate project
    const projectSpinner = p.spinner()
    projectSpinner.start('Generating project structure...')

    const projectPath = await generateProject(options)
    projectSpinner.stop('Project structure created!')

    // Step 3: Install dependencies
    const shouldInstall = await p.confirm({
      message: 'Install dependencies now?',
      initialValue: true,
    })

    if (p.isCancel(shouldInstall) || !shouldInstall) {
      p.outro(
        pc.yellow(
          `Project created at ${pc.cyan(projectPath)}\n\n` +
            `To get started:\n` +
            `  ${pc.cyan(`cd ${options.projectName}`)}\n` +
            `  ${pc.cyan(`${options.packageManager} install`)}\n` +
            `  ${pc.cyan(`${options.packageManager} dev`)}`
        )
      )
      process.exit(0)
    }

    await installDependencies(projectPath, options.packageManager)

    // Step 4: Success message
    p.outro(
      pc.green(
        `✨ Success! Created ${pc.bold(options.projectName)}\n\n` +
          `To get started:\n` +
          `  ${pc.cyan(`cd ${options.projectName}`)}\n` +
          `  ${pc.cyan(`${options.packageManager} dev`)}\n\n` +
          `${pc.dim('Happy coding! 🚀')}`
      )
    )
  } catch (error) {
    p.cancel('An error occurred')
    console.error(error)
    process.exit(1)
  }
}

main()
