import { useSearch } from 'src/composables/search'
export function useData() {

	const {
		search,
		debounce
	} = useSearch()

	const url = 'services'

  const debounceSearch = debounce(async (val, update) => {
    update(() => {
      return fetch(val, url)
    })
  }, 500)
  
  const fetch = async (filter, ____url = 'services') => {
    return search({
      page: 1,
      per_row: 20,
      filter
    }, ____url)
      .then((r) => {
        return r.data.map((v) => {
          v.label = v.name
          v.value = v.id
          return v
        })
      })
  }

  return {
		debounceSearch,
		url
  }
}
