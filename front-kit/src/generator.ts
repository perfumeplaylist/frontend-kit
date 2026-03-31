import * as fs from 'fs/promises'
import * as path from 'path'
import type { CliOptions } from './types.js'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

/**
 * Copies a directory recursively
 */
async function copyDir(src: string, dest: string): Promise<void> {
  await fs.mkdir(dest, { recursive: true })
  const entries = await fs.readdir(src, { withFileTypes: true })

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name)
    const destPath = path.join(dest, entry.name)

    if (entry.isDirectory()) {
      await copyDir(srcPath, destPath)
    } else {
      await fs.copyFile(srcPath, destPath)
    }
  }
}

/**
 * Updates package.json with optional dependencies
 */
async function updatePackageJson(
  packageJsonPath: string,
  extras: string[]
): Promise<void> {
  const content = await fs.readFile(packageJsonPath, 'utf-8')
  const packageJson = JSON.parse(content)

  // Move optional dependencies from optionalDependencies to dependencies
  if (packageJson.optionalDependencies) {
    for (const extra of extras) {
      if (packageJson.optionalDependencies[extra]) {
        if (!packageJson.dependencies) {
          packageJson.dependencies = {}
        }
        packageJson.dependencies[extra] =
          packageJson.optionalDependencies[extra]
      }
    }
  }

  await fs.writeFile(
    packageJsonPath,
    JSON.stringify(packageJson, null, 2) + '\n'
  )
}

/**
 * Generates project based on CLI options
 */
export async function generateProject(options: CliOptions): Promise<string> {
  const { projectName, repoType, frameworks, extras } = options
  const templatesDir = path.join(__dirname, '..', 'templates')
  const outputDir = path.join(process.cwd(), projectName)

  // Check if directory already exists
  try {
    await fs.access(outputDir)
    throw new Error(
      `Directory "${projectName}" already exists. Please choose a different name.`
    )
  } catch (error: any) {
    if (error.code !== 'ENOENT') throw error
  }

  if (repoType === 'monorepo') {
    // Copy monorepo base structure
    const monorepoTemplateDir = path.join(templatesDir, 'monorepo')
    await copyDir(monorepoTemplateDir, outputDir)

    // Create apps and packages directories
    const appsDir = path.join(outputDir, 'apps')
    const packagesDir = path.join(outputDir, 'packages')
    await fs.mkdir(appsDir, { recursive: true })
    await fs.mkdir(packagesDir, { recursive: true })

    // Copy selected frameworks to apps/
    for (const framework of frameworks) {
      const frameworkTemplateDir = path.join(templatesDir, framework)
      let appName = framework

      if (framework === 'react') appName = 'web'
      if (framework === 'expo') appName = 'mobile'

      const appDir = path.join(appsDir, appName)
      await copyDir(frameworkTemplateDir, appDir)

      // Update package.json with extras
      if (extras[framework].length > 0) {
        const packageJsonPath = path.join(appDir, 'package.json')
        await updatePackageJson(packageJsonPath, extras[framework])
      }
    }

    // Copy utils package
    const utilsTemplateDir = path.join(__dirname, '..', 'packages', 'utils')
    const utilsDir = path.join(packagesDir, 'utils')
    await copyDir(utilsTemplateDir, utilsDir)
  } else {
    // Multirepo: single framework
    if (frameworks.length !== 1) {
      throw new Error('Multirepo should have exactly one framework selected')
    }

    const framework = frameworks[0]
    const frameworkTemplateDir = path.join(templatesDir, framework)
    await copyDir(frameworkTemplateDir, outputDir)

    // Update package.json with extras
    if (extras[framework].length > 0) {
      const packageJsonPath = path.join(outputDir, 'package.json')
      await updatePackageJson(packageJsonPath, extras[framework])
    }

    // For multirepo, we still need utils but as a local package
    // Option 1: Copy utils as a local package
    // Option 2: Install from npm (when published)
    // For now, we'll include it as a local package
    const utilsTemplateDir = path.join(__dirname, '..', 'packages', 'utils')
    const utilsDir = path.join(outputDir, 'packages', 'utils')
    await fs.mkdir(path.join(outputDir, 'packages'), { recursive: true })
    await copyDir(utilsTemplateDir, utilsDir)
  }

  return outputDir
}
