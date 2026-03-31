export type RepoType = 'monorepo' | 'multirepo'
export type PackageManager = 'pnpm' | 'yarn' | 'npm'
export type Framework = 'react' | 'next' | 'expo'

export interface CliOptions {
  projectName: string
  repoType: RepoType
  packageManager: PackageManager
  frameworks: Framework[]
  extras: {
    react: string[]
    next: string[]
    expo: string[]
  }
}
