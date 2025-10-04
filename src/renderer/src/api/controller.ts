import openLibraryApiHeaders from '@renderer/constants/ol-api-header'
import { FetchedBookData } from '@renderer/store/slices/search'

export default class ApiController {
  static async openLibraryFetch(searchQuery: string): Promise<Response> {
    const response: Response = await fetch(`https://openlibrary.org/search.json?q=${searchQuery}`, {
      headers: openLibraryApiHeaders
    })
    return response
  }

  static async fetchBookByKey(bookKey: string): Promise<FetchedBookData> {
    // ensure we have a leading slash and use the .json resource
    const keyPath = bookKey.startsWith('/') ? bookKey : `/${bookKey}`
    const url = `https://openlibrary.org${keyPath}.json`
    const response: Response = await fetch(url, { headers: openLibraryApiHeaders })

    if (!response.ok) {
      throw new Error(`OpenLibrary fetch failed: ${response.status} ${response.statusText}`)
    }

    const bookData: FetchedBookData & Record<string, unknown> = await response.json()

    // Normalize / derive a cover edition id (OLID) that your UI expects:
    // 1) prefer cover_edition_key, 2) fall back to edition_key[0], 3) if still missing try the /editions.json list and pick an edition with covers
    if (!bookData.cover_edition_key) {
      if (Array.isArray(bookData.edition_key) && bookData.edition_key.length) {
        bookData.cover_edition_key = bookData.edition_key[0]
      } else {
        try {
          const editionsUrl = `https://openlibrary.org${keyPath}/editions.json`
          const edResp = await fetch(editionsUrl, { headers: openLibraryApiHeaders })
          if (edResp.ok) {
            const edData = await edResp.json()
            interface EditionEntry {
              key: string
              covers?: number[]
            }
            const editionWithCover = Array.isArray(edData.entries)
              ? edData.entries.find(
                  (ed: EditionEntry) => Array.isArray(ed.covers) && ed.covers.length
                )
              : null
            if (editionWithCover && editionWithCover.key) {
              // editionWithCover.key is like "/books/OL123M" — extract the OLID "OL123M"
              const parts = editionWithCover.key.split('/')
              bookData.cover_edition_key = parts[parts.length - 1]
            }
          }
        } catch {
          console.warn('[API]: Failed to fetch book editions')
        }
      }
    }
    return bookData
  }
}
