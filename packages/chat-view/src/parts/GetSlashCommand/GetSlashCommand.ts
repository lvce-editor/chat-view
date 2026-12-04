import { hasSlashCommand } from '../SlashCommandRegistry/SlashCommandRegistry.ts'

const slashCommandRegex = /^\/([a-z][a-z0-9-]*)(?:\s+.*)?$/i

export const getSlashCommand = async (value: string): Promise<string | undefined> => {
  const trimmed = value.trim()
  const match = slashCommandRegex.exec(trimmed)
  if (!match) {
    return undefined
  }
  const command = match[1].toLowerCase()
  if (!(await hasSlashCommand(command))) {
    return undefined
  }
  return command
}
