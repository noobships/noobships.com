import "server-only"

import fs from "node:fs"
import path from "node:path"

export interface RegistryFileEntry {
  path: string
  type: string
  content: string
}

export interface RegistryItemEntry {
  name: string
  type: string
  title: string
  description: string
  categories: string[]
  dependencies: string[]
  files: RegistryFileEntry[]
}

const REGISTRY_DIR = path.join(process.cwd(), "public", "r")

export function getRegistryItems(): RegistryItemEntry[] {
  const indexPath = path.join(REGISTRY_DIR, "registry.json")
  if (!fs.existsSync(indexPath)) {
    return []
  }

  const indexRaw = JSON.parse(fs.readFileSync(indexPath, "utf8")) as {
    items?: Array<{
      name: string
      type: string
      title?: string
      description?: string
      categories?: string[]
      dependencies?: string[]
    }>
  }

  const items = indexRaw.items ?? []

  return items.map((item) => {
    const itemPath = path.join(REGISTRY_DIR, `${item.name}.json`)
    let files: RegistryFileEntry[] = []

    if (fs.existsSync(itemPath)) {
      const detail = JSON.parse(fs.readFileSync(itemPath, "utf8")) as {
        files?: RegistryFileEntry[]
      }
      files = detail.files ?? []
    }

    return {
      name: item.name,
      type: item.type,
      title: item.title ?? item.name,
      description: item.description ?? "",
      categories: item.categories ?? [],
      dependencies: item.dependencies ?? [],
      files,
    }
  })
}
