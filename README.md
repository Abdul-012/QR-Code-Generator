# QR Code Generator

A simple web application to generate QR codes from URLs using Node.js, Express, and qr-image.

## Features
- Generate QR codes for any URL
- Choose QR code size (Small, Medium, Large)
- Download or scan the generated QR code
- Clean and modern UI

## How to Use
1. Clone the repository:
   ```sh
   git clone https://github.com/yourusername/qr-code-generator.git
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the server:
   ```sh
   node index.js
   ```
4. Open your browser and go to [http://localhost:3000](http://localhost:3000)
5. Enter a URL, select the size, and click "Generate QR" to get your QR code.

## Project Structure
- `index.js` - Express server and QR code generation logic
- `index.html` - Frontend UI
- `package.json` - Project metadata and dependencies

## Dependencies
- express
- qr-image

## License
MIT
