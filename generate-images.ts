import { GoogleGenAI } from '@google/genai';
import fs from 'fs';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generateAndSave(prompt: string, filename: string) {
  console.log(`Generating image for: ${filename}...`);
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: prompt,
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });
    
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64Data = part.inlineData.data;
        fs.writeFileSync(`./public/${filename}`, Buffer.from(base64Data, 'base64'));
        console.log(`Saved ${filename}`);
        return;
      }
    }
  } catch (error) {
    console.error(`Failed to generate ${filename}:`, error);
  }
}

async function main() {
  if (!fs.existsSync('./public')) {
    fs.mkdirSync('./public');
  }
  await generateAndSave('A dark-themed modern UI dashboard for an AI search engine named "PERPETUITY AI". It shows a multi-source search interface with a trust meter, verified facts, and video intelligence features on the left sidebar. The main content shows search results for a political figure with high reliability scores.', 'perpetuity-1.jpg');
  await generateAndSave('A dark-themed modern UI dashboard for an AI search engine showing video intelligence results. The screen displays video thumbnails of political speeches with "Watch on YouTube" links. The sidebar has features like Trust Meter and Source Citations.', 'perpetuity-2.jpg');
  await generateAndSave('A dark-themed modern UI dashboard for an AI search engine showing video intelligence results. The screen displays video thumbnails of political speeches with "Watch on YouTube" links. The sidebar has features like Trust Meter and Source Citations.', 'perpetuity-3.jpg');
  await generateAndSave('A dark-themed modern UI dashboard for an AI search engine showing video intelligence results. The screen displays video thumbnails of political speeches with "Watch on YouTube" links. The sidebar has features like Trust Meter and Source Citations.', 'perpetuity-4.jpg');
  await generateAndSave('A mobile-friendly news website article titled "Bitcoin Falls by Over 5 Percent After Setting New All-Time High". The website is named "FenFy Media". The article features a high-quality image of physical Bitcoin coins.', 'fenfy-1.jpg');
}

main().catch(console.error);
