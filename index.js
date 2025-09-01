import express from 'express';
import qr from 'qr-image';
import fs from 'fs';
import path from 'path';

const app = express();
const PORT = 3000;


app.use(express.json());
app.use(express.static(path.resolve('./')));

// Serve index.html at root
app.get('/', (req, res) => {
  res.sendFile(path.resolve('./index.html'));
});


app.post('/generate-qr', (req, res) => 
  {
  try 
  {
    const { url, size } = req.body;
    if (!url) 
      {
        return res.status(400).send('No URL provided');
      }

    // qr-image size: 1 (smallest) to 40 (largest)
    let qrSize = 10;
    if (size && !isNaN(Number(size))) 
      {
      if (Number(size) <= 200) 
        qrSize = 5;
      else 
        if (Number(size) <= 300) 
        qrSize = 10;
      else 
        qrSize = 15;
       
    }
    const qrImage = qr.image(url, { type: 'png', size: qrSize, margin: 1 });

    qrImage.on('error', err => 
      {
      console.error('QR image stream error:', err);
      res.status(500).send('Error generating QR code');
    });

    qrImage.on('end', () => {
      console.log('QR code generated successfully');
    });
    res.setHeader('Content-Type', 'image/png');
    qrImage.pipe(res);
  } 
  catch (e) {
    console.error('Error in /generate-qr:', e);
    res.status(500).send('Error generating QR code');
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
