const fs = require('fs');
const PNG = require('pngjs').PNG;

// Load the map image
fs.createReadStream('/src/assets/pup_map.png')
  .pipe(new PNG())
  .on('parsed', function() {
    console.log(`Image parsed successfully. Dimensions: ${this.width}x${this.height}`);
    
    const width = this.width;
    const height = this.height;
    
    // Create a 2D grid to track visited pixels
    const visited = Array.from({ length: height }, () => new Array(width).fill(false));
    const centers = [];
    
    // Scan for dark pixels (RGB < 40)
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (visited[y][x]) continue;
        
        const idx = (width * y + x) << 2;
        const r = this.data[idx];
        const g = this.data[idx + 1];
        const b = this.data[idx + 2];
        
        // Threshold for black/dark pixels
        if (r < 50 && g < 50 && b < 50) {
          // BFS to find the connected component (the black circle)
          const queue = [[x, y]];
          visited[y][x] = true;
          let minX = x, maxX = x, minY = y, maxY = y;
          let pixelCount = 0;
          let sumX = 0, sumY = 0;
          
          while (queue.length > 0) {
            const [cx, cy] = queue.shift();
            pixelCount++;
            sumX += cx;
            sumY += cy;
            
            minX = Math.min(minX, cx);
            maxX = Math.max(maxX, cx);
            minY = Math.min(minY, cy);
            maxY = Math.max(maxY, cy);
            
            // Check 4-neighbors
            const neighbors = [
              [cx + 1, cy],
              [cx - 1, cy],
              [cx, cy + 1],
              [cx, cy - 1]
            ];
            
            for (const [nx, ny] of neighbors) {
              if (nx >= 0 && nx < width && ny >= 0 && ny < height && !visited[ny][nx]) {
                const nIdx = (width * ny + nx) << 2;
                const nr = this.data[nIdx];
                const ng = this.data[nIdx + 1];
                const nb = this.data[nIdx + 2];
                
                if (nr < 50 && ng < 50 && nb < 50) {
                  visited[ny][nx] = true;
                  queue.push([nx, ny]);
                }
              }
            }
          }
          
          const componentWidth = maxX - minX + 1;
          const componentHeight = maxY - minY + 1;
          
          // Numbered circles on this map are roughly 14 to 22 pixels in diameter
          if (componentWidth >= 10 && componentWidth <= 26 && 
              componentHeight >= 10 && componentHeight <= 26 && 
              pixelCount >= 50 && pixelCount <= 400) {
            
            const centerX = sumX / pixelCount;
            const centerY = sumY / pixelCount;
            
            centers.push({
              x: parseFloat(centerX.toFixed(2)),
              y: parseFloat(centerY.toFixed(2)),
              pctX: parseFloat(((centerX / width) * 100).toFixed(2)),
              pctY: parseFloat(((centerY / height) * 100).toFixed(2)),
              width: componentWidth,
              height: componentHeight,
              pixels: pixelCount
            });
          }
        }
      }
    }
    
    console.log(`Detected ${centers.length} potential circles:`);
    centers.sort((a, b) => a.y - b.y); // Sort by vertical position
    centers.forEach((c, i) => {
      console.log(`Circle ${i+1}: Center=(${c.x}, ${c.y}), Pct=(${c.pctX}%, ${c.pctY}%), Size=${c.width}x${c.height}, Pixels=${c.pixels}`);
    });
    
    fs.writeFileSync('/detected_circles.json', JSON.stringify(centers, null, 2));
    console.log('Saved detected circles to /detected_circles.json');
  });
