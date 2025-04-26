const fs = require("fs")
const path = require("path")

// Directory containing the JSON files
const jsonDir = path.join(__dirname, "recipes-json")
// Output JSONL file path
const outputFile = path.join(__dirname, "recipes-combined-clean.jsonl")

// Get list of all JSON files
const jsonFiles = fs.readdirSync(jsonDir).filter((file) => file.endsWith(".json"))

// Create a write stream with UTF-8 encoding for the output file
const outputStream = fs.createWriteStream(outputFile, { encoding: "utf8" })

// Function to recursively replace field names starting with $
function sanitizeObject(obj) {
  if (typeof obj !== "object" || obj === null) {
    return obj
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => sanitizeObject(item))
  }

  const newObj = {}
  for (const [key, value] of Object.entries(obj)) {
    // Replace $ with _$ at the beginning of keys
    const newKey = key.startsWith("$") ? "_" + key.slice(1) : key
    newObj[newKey] = sanitizeObject(value)
  }

  return newObj
}

// Process each JSON file
jsonFiles.forEach((file) => {
  try {
    // Read the JSON file
    const jsonContent = fs.readFileSync(path.join(jsonDir, file), "utf8")

    // Parse the JSON
    const jsonObj = JSON.parse(jsonContent)

    // Sanitize the object
    const sanitizedObj = sanitizeObject(jsonObj)

    // Write the JSON as a line to the output file
    outputStream.write(JSON.stringify(sanitizedObj) + "\n")
  } catch (error) {
    console.error(`Error processing file ${file}:`, error.message)
  }
})

// Close the write stream
outputStream.end()

console.log(`Successfully converted ${jsonFiles.length} JSON files to JSONL format.`)
