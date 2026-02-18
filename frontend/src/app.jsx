import { useEffect, useState } from "react"
import "./App.css"

const API = "http://localhost:5000/api"

function App() {
  // ===============================
  // FLOW STATE
  // ===============================
  const [step, setStep] = useState(1)
  const [searchDone, setSearchDone] = useState(false)

  // ===============================
  // INPUT + SUGGESTIONS
  // ===============================
  const [input, setInput] = useState("")
  const [suggestions, setSuggestions] = useState([])
  const [activeIndex, setActiveIndex] = useState(-1)

  // ===============================
  // SELECTED VALUES
  // ===============================
  const [module, setModule] = useState("")
  const [submodule, setSubmodule] = useState("")
  const [searchValue, setSearchValue] = useState("")

  // ===============================
  // SEARCH RESULT
  // ===============================
  const [results, setResults] = useState([])

  // ===============================
  // FETCH SUGGESTIONS
  // ===============================
  useEffect(() => {
    if (!input || searchDone) {
      setSuggestions([])
      return
    }

    let url = ""

    if (step === 1) {
      url = `${API}/modules`
    } else if (step === 2) {
      url = `${API}/submodules?module=${module}`
    } else if (step === 3) {
      url = `${API}/search-options?module=${module}&submodule=${submodule}`
    }

    if (!url) return

    fetch(url)
      .then(res => res.json())
      .then(data => {
        const filtered = data
          .filter(item =>
            item.toLowerCase().startsWith(input.toLowerCase())
          )
          .sort((a, b) => a.localeCompare(b))

        setSuggestions(filtered)
        setActiveIndex(-1)
      })
      .catch(err => console.error("Suggestion error:", err))

  }, [input, step, module, submodule, searchDone])

  // ===============================
  // SELECT VALUE (CLICK / ENTER)
  // ===============================
  const selectValue = (value) => {
    setInput("")
    setSuggestions([])
    setActiveIndex(-1)

    if (step === 1) {
      setModule(value)
      setStep(2)
    }
    else if (step === 2) {
      setSubmodule(value)
      setStep(3)
    }
    else if (step === 3) {
      setSearchValue(value)
      setSearchDone(true)        // 🔒 STOP UI
      doSearch(value)            // 🚀 SEND BACKEND
    }
  }

  // ===============================
  // FINAL SEARCH
  // ===============================
  // const doSearch = (value) => {
  //   fetch(`${API}/search`, {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({
  //       module,
  //       submodule,
  //       search_value: value
  //     })
  //   })
  //     .then(res => res.json())
  //     .then(data => {
  //       setResults(data)
  //     })
  //     .catch(err => console.error("Search error:", err))
  // }
const doSearch = (value) => {
  fetch(`${API}/search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      module,
      submodule,
      search_value: value
    })
  })
    .then(res => res.json())
    .then(data => {
      console.log("BACKEND RESPONSE:", data)

      let normalized = []

      if (Array.isArray(data)) {
        normalized = data
      }
      else if (typeof data === "object" && data !== null) {
        normalized = Object.keys(data).map(table => ({
          table: table,
          data: data[table]
        }))
      }

      setResults(normalized)
    })
    .catch(err => console.error("Search error:", err))
}
  // ===============================
  // KEYBOARD NAVIGATION
  // ===============================
  const handleKeyDown = (e) => {
    if (!suggestions.length || searchDone) return

    if (e.key === "ArrowDown") {
      setActiveIndex(prev =>
        prev < suggestions.length - 1 ? prev + 1 : prev
      )
    }

    if (e.key === "ArrowUp") {
      setActiveIndex(prev =>
        prev > 0 ? prev - 1 : -1
      )
    }

    if (e.key === "Enter" && activeIndex >= 0) {
      selectValue(suggestions[activeIndex])
    }
  }

  // ===============================
  // RESET (OPTIONAL)
  // ===============================
  const reset = () => {
    setStep(1)
    setSearchDone(false)
    setInput("")
    setSuggestions([])
    setModule("")
    setSubmodule("")
    setSearchValue("")
    setResults([])
  }

  return (
    <div className="container">
      <h2>VPS Smart Search</h2>

      {/* ===============================
          SELECTED VALUES DISPLAY
         =============================== */}
      <div className="selected-info">
        <p><b>Module:</b> {module || "-"}</p>
        <p><b>Submodule:</b> {submodule || "-"}</p>
        <p><b>Search:</b> {searchValue || "-"}</p>
      </div>

      {/* ===============================
          STEP LABEL
         =============================== */}
      <h4>
        {!searchDone && step === 1 && "Step 1: Select Module"}
        {!searchDone && step === 2 && "Step 2: Select Submodule"}
        {!searchDone && step === 3 && "Step 3: Select Search Value"}
        {searchDone && "Search Results"}
      </h4>

      {/* ===============================
          INPUT (HIDDEN AFTER SEARCH)
         =============================== */}
      {!searchDone && (
        <div className="search-box">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type here..."
          />

          {suggestions.length > 0 && (
            <ul className="suggestions">
              {suggestions.map((item, index) => (
                <li
                  key={index}
                  className={index === activeIndex ? "active" : ""}
                  onClick={() => selectValue(item)}
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* ===============================
          RESULTS
         =============================== */}
      {results.length > 0 && (
        <div className="result">
          <h3>Search Results</h3>

          {results.map((item, index) => (
            <div key={index} className="result-block">
              <h4>Table: {item.table}</h4>

              {item.data?.length > 0 && (
                <table>
                  <thead>
                    <tr>
                      {Object.keys(item.data[0]).map((col, i) => (
                        <th key={i}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {item.data.map((row, rIndex) => (
                      <tr key={rIndex}>
                        {Object.values(row).map((val, cIndex) => (
                          <td key={cIndex}>{String(val)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ===============================
          RESET BUTTON (OPTIONAL)
         =============================== */}
      {searchDone && (
        <button onClick={reset} style={{ marginTop: "15px" }}>
          New Search
        </button>
      )}
    </div>
  )
}

export default App