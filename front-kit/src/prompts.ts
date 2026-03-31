import * as p from '@clack/prompts'
import pc from 'picocolors'
import type { CliOptions, RepoType, PackageManager, Framework } from './types.js'

export async function runPrompts(): Promise<CliOptions> {
  console.clear()

  p.intro(pc.bgCyan(pc.black(' create-front-kit ')))

  // 1. 프로젝트명 입력
  const projectName = await p.text({
    message: 'What is your project named?',
    placeholder: 'my-awesome-project',
    validate: (value) => {
      if (!value) return 'Project name is required'
      if (!/^[a-z0-9-]+$/.test(value)) {
        return 'Project name must contain only lowercase letters, numbers, and hyphens'
      }
      return undefined
    },
  })

  if (p.isCancel(projectName)) {
    p.cancel('Operation cancelled')
    process.exit(0)
  }

  // 2. 레포 구조 선택
  const repoType = await p.select({
    message: 'Choose repository structure',
    options: [
      { value: 'monorepo', label: 'Monorepo', hint: 'Multiple apps in one repo' },
      { value: 'multirepo', label: 'Multirepo', hint: 'Single app per repo' },
    ],
  }) as RepoType

  if (p.isCancel(repoType)) {
    p.cancel('Operation cancelled')
    process.exit(0)
  }

  // 3. 패키지 매니저 선택
  const packageManager = await p.select({
    message: 'Choose package manager',
    options: [
      { value: 'pnpm', label: 'pnpm', hint: 'Recommended' },
      { value: 'yarn', label: 'yarn' },
      { value: 'npm', label: 'npm' },
    ],
  }) as PackageManager

  if (p.isCancel(packageManager)) {
    p.cancel('Operation cancelled')
    process.exit(0)
  }

  // 4. 프레임워크 복수 선택
  const frameworks = await p.multiselect({
    message: 'Select frameworks (use space to select, enter to confirm)',
    options: [
      { value: 'react', label: 'React', hint: 'React v19 + Vite' },
      { value: 'next', label: 'Next.js', hint: 'App Router' },
      { value: 'expo', label: 'Expo', hint: 'React Native' },
    ],
    required: true,
  }) as Framework[]

  if (p.isCancel(frameworks)) {
    p.cancel('Operation cancelled')
    process.exit(0)
  }

  // 5. 프레임워크별 추가 라이브러리 선택
  const extras: CliOptions['extras'] = {
    react: [],
    next: [],
    expo: [],
  }

  // React extras
  if (frameworks.includes('react')) {
    const reactExtras = await p.multiselect({
      message: 'React: Select additional libraries',
      options: [
        { value: 'framer-motion', label: 'Framer Motion', hint: 'Animation library' },
      ],
      required: false,
    }) as string[]

    if (!p.isCancel(reactExtras)) {
      extras.react = reactExtras
    }
  }

  // Next.js extras
  if (frameworks.includes('next')) {
    const nextExtras = await p.multiselect({
      message: 'Next.js: Select additional libraries',
      options: [
        { value: 'next-auth', label: 'NextAuth.js v5', hint: 'Authentication' },
        { value: 'next-intl', label: 'next-intl', hint: 'Internationalization' },
      ],
      required: false,
    }) as string[]

    if (!p.isCancel(nextExtras)) {
      extras.next = nextExtras
    }
  }

  // Expo는 기본 스택 전체 포함 (추가 선택 없음)

  const options: CliOptions = {
    projectName: projectName as string,
    repoType,
    packageManager,
    frameworks,
    extras,
  }

  // 선택 결과 요약
  p.note(
    `
Project: ${pc.cyan(options.projectName)}
Structure: ${pc.cyan(options.repoType)}
Package Manager: ${pc.cyan(options.packageManager)}
Frameworks: ${pc.cyan(options.frameworks.join(', '))}
${options.extras.react.length > 0 ? `React extras: ${pc.cyan(options.extras.react.join(', '))}` : ''}
${options.extras.next.length > 0 ? `Next.js extras: ${pc.cyan(options.extras.next.join(', '))}` : ''}
    `.trim(),
    'Configuration Summary'
  )

  const shouldContinue = await p.confirm({
    message: 'Continue with this configuration?',
  })

  if (p.isCancel(shouldContinue) || !shouldContinue) {
    p.cancel('Operation cancelled')
    process.exit(0)
  }

  return options
}
