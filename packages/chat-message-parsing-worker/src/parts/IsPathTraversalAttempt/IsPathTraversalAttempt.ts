const windowsAbsolutePathRegex = /^[a-zA-Z]:[\\/]/
const pathSeparatorRegex = /[\\/]/

export const isPathTraversalAttempt = (path: string): boolean => {
  if (!path) {
    return false
  }
  if (path.startsWith('/') || path.startsWith('\\') || path.startsWith('file://') || windowsAbsolutePathRegex.test(path)) {
    return true
  }
  const segments = path.split(pathSeparatorRegex)
  return segments.includes('..')
}
