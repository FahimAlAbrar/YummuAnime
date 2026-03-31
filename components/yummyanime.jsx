import React, { useState, useEffect } from 'react'

const API_URL = "https://api.yani.tv/search?q=tokyo"

const AnimeSearch = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  async function fetchAnime() {
    try {
      const response = await fetch(API_URL)
      const json = await response.json()
      setData(json.response)       // data is inside json.response array
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAnime()
  }, [])

  if (loading) return <p>Loading...</p>
  if (error)   return <p>Error: {error}</p>

  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h2>Anime Search: Tokyo</h2><br />

      {data.map((anime) => (
        <div key={anime.anime_id} style={{ display: "flex", gap: "16px", marginBottom: "24px", borderBottom: "1px solid #ccc", paddingBottom: "16px" }}>

          <img
            src={"https:" + anime.poster.medium}
            alt={anime.title}
            width={100}
            style={{ borderRadius: "6px" }}
          />

          <div>
            <h3 style={{ margin: "0 0 6px" }}>{anime.title}</h3>
            <p><strong>Year:</strong> {anime.year}</p>
            <p><strong>Type:</strong> {anime.type.name}</p>
            <p><strong>Rating:</strong> {anime.rating.average.toFixed(2)}</p>
            <p><strong>Age:</strong> {anime.min_age.title}</p>
            <p style={{ color: "#555" }}>{anime.description.slice(0, 150)}...</p>
          </div>

        </div>
      ))}
    </div>
  )
}

export default AnimeSearch