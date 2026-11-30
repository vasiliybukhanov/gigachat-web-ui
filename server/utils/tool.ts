import { getCurrentDatetime } from './tools/currentDatetime'
import { searchDocs } from './tools/searchDocs'
import type { Tool } from './tools/types'

export const TOOLS: Record<string, Tool> = {
  get_current_datetime: getCurrentDatetime,
  search_docs: searchDocs,
}

export const TOOL_DEFINITIONS = Object.values(TOOLS).map((t) => t.definition)
