import { spawn } from 'child_process'
import * as p from '@clack/prompts'
import type { PackageManager } from './types.js'

/**
 * Runs package install command
 */
export async function installDependencies(
  projectPath: string,
  packageManager: PackageManager
): Promise<void> {
  const commands: Record<PackageManager, string> = {
    pnpm: 'pnpm install',
    yarn: 'yarn install',
    npm: 'npm install',
  }

  const command = commands[packageManager]

  const spinner = p.spinner()
  spinner.start(`Installing dependencies with ${packageManager}...`)

  return new Promise((resolve, reject) => {
    const [cmd, ...args] = command.split(' ')
    const proc = spawn(cmd, args, {
      cwd: projectPath,
      stdio: 'pipe',
      shell: true,
    })

    let output = ''
    let errorOutput = ''

    proc.stdout?.on('data', (data) => {
      output += data.toString()
    })

    proc.stderr?.on('data', (data) => {
      errorOutput += data.toString()
    })

    proc.on('close', (code) => {
      if (code === 0) {
        spinner.stop('Dependencies installed successfully!')
        resolve()
      } else {
        spinner.stop('Failed to install dependencies')
        console.error(errorOutput || output)
        reject(new Error(`Installation failed with exit code ${code}`))
      }
    })

    proc.on('error', (error) => {
      spinner.stop('Failed to install dependencies')
      reject(error)
    })
  })
}
