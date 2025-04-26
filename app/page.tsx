"use client"

import { useQuery } from "convex/react"
import { api } from "../convex/_generated/api"

export default function Home() {
  const recipes = useQuery(api.recipes.get)
  return (
    <main className="flex min-h-screen flex-col items-center p-8">
      <h1 className="text-3xl font-bold mb-8">Minecraft Recipes</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {recipes?.map((recipe) => {
          const { _id, name, category, pattern, key, result } = recipe
          return (
            <div key={_id} className="border rounded-lg p-4 shadow-md">
              <h2 className="text-xl font-semibold mb-2">
                {name || result?.id || "Unknown Recipe"}
              </h2>
              <p className="text-gray-600 mb-3">Category: {category || "Unknown"}</p>

              <div className="mb-4">
                <h3 className="font-medium mb-2">Crafting Pattern:</h3>
                <div className="grid grid-cols-3 grid-rows-3 gap-1 bg-gray-100 p-2 rounded">
                  {Array.from({ length: 9 }).map((_, index) => {
                    const row = Math.floor(index / 3)
                    const col = index % 3

                    // Get the character from the pattern if it exists
                    const rowPattern =
                      pattern && Array.isArray(pattern) && pattern[row] ? pattern[row] : ""
                    const char = rowPattern.length > col ? rowPattern[col] : ""

                    // Look up what item the character represents
                    const item = char && key && key[char] ? key[char] : ""

                    return (
                      <div
                        key={index}
                        className="aspect-square flex items-center justify-center bg-white border border-gray-300 p-1 text-xs text-center"
                      >
                        {char === " " ? "" : item || char || ""}
                      </div>
                    )
                  })}
                </div>
              </div>

              <div>
                <h3 className="font-medium mb-2">Result:</h3>
                <p className="text-sm">
                  {result ? `${result.count || 1}x ${result.id}` : "Unknown"}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </main>
  )
}
