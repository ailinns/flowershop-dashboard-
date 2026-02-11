import fs from 'fs';
import { FormData, File } from 'formdata-node';
import { fileFromPath } from 'file-from-path';
import fetch from 'node-fetch';

async function testUpload() {
  try {
    // Create a simple test image file
    const testImagePath = './test_image.png';
    const imageBuffer = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
    fs.writeFileSync(testImagePath, imageBuffer);
    console.log('✓ Test image created:', testImagePath);

    // Create FormData with the image and status
    const formData = new FormData();
    const fileContent = fs.readFileSync(testImagePath);
    const file = new File([fileContent], 'test_image.png', { type: 'image/png' });
    formData.append('florist_image', file);
    formData.append('order_status', 'ready');

    console.log('✓ FormData prepared with image and order_status=ready');

    // Send the request
    const response = await fetch('http://localhost:3001/api/orders/1/complete', {
      method: 'POST',
      body: formData
    });

    const responseData = await response.json();
    console.log('Response Status:', response.status);
    console.log('Response Data:', JSON.stringify(responseData, null, 2));

    if (response.ok) {
      console.log('✓ Upload successful!');
    } else {
      console.error('✗ Upload failed:', responseData.message || responseData);
    }

    // Cleanup
    fs.unlinkSync(testImagePath);
  } catch (err) {
    console.error('✗ Error:', err.message);
  }
}

testUpload();
