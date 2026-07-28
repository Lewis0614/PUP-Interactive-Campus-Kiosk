import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import { execSync } from "child_process";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Let's specify candidates near the Gazebo / Freedom Park / Lagoon area
const candidates = [
  { id: "A", x: 625, y: 234, info: "Pct: x=42.05%, y=28.92%" },
  { id: "B", x: 561, y: 222, info: "Pct: x=37.71%, y=27.48%" },
  { id: "C", x: 554, y: 281, info: "Pct: x=37.28%, y=34.70%" },
  { id: "D", x: 582, y: 309, info: "Pct: x=39.14%, y=38.12%" },
  { id: "E", x: 612, y: 483, info: "Pct: x=41.14%, y=59.62%" },
  { id: "F", x: 647, y: 434, info: "Pct: x=43.49%, y=53.62%" },
  { id: "G", x: 665, y: 178, info: "Pct: x=44.71%, y=21.99%" },
  { id: "H", x: 721, y: 198, info: "Pct: x=48.48%, y=24.50%" },
];

async function main() {
  for (const cand of candidates) {
    // Crop 50x50 around the center
    const cropPath = `/tmp/crop_gazebo_${cand.id}.png`;
    const cropX = Math.round(cand.x - 25);
    const cropY = Math.round(cand.y - 25);
    
    try {
      execSync(`convert public/pup_map.jpg -crop 50x50+${cropX}+${cropY} ${cropPath}`);
      
      const fileData = fs.readFileSync(cropPath);
      const base64Data = fileData.toString("base64");
      
      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: [
          {
            inlineData: {
              data: base64Data,
              mimeType: "image/png",
            },
          },
          "This is a cropped image from a map containing a numbered circle marker (usually black background with white text). What is the number shown inside the circle? Reply with just the number or 'none' if no circle/number is visible.",
        ],
      });
      
      console.log(`Candidate ${cand.id} (x=${cand.x}, y=${cand.y} / ${cand.info}): ${response.text?.trim()}`);
    } catch (err) {
      console.error(`Error processing candidate ${cand.id}:`, err);
    }
  }
}

main();
