export const MAX_FILE_SIZE = 10 * 1024 * 1024

export const readTextFile = async (file: File): Promise<string> => {
  if (file.size > MAX_FILE_SIZE) throw new Error('File is larger than 10 MB')
  return file.text()
}

export const downloadTextFile = (filename: string, content: string): void => {
  const url = URL.createObjectURL(new Blob([content], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.append(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
