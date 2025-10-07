// Fetch Public IP
async function fetchIP() {
  const ipElement = document.getElementById('ip');
  ipElement.textContent = 'Fetching...';
  try {
    const res = await fetch('https://api.ipify.org?format=json');
    const data = await res.json();
    ipElement.textContent = data.ip;
  } catch (e) {
    ipElement.textContent = 'Failed to fetch IP 😞';
  }
}
document.getElementById('refresh-ip').addEventListener('click', fetchIP);
fetchIP();

// Simulate speed test using random values (works on GitHub Pages)
async function runSpeedTest() {
  document.getElementById('loader').style.display = 'inline-block';
  document.getElementById('download').textContent = '-';
  document.getElementById('upload').textContent = '-';
  document.getElementById('ping').textContent = '-';

  try {
    // Simulate download, upload, ping
    await new Promise(r => setTimeout(r, 3000)); // 3 sec loading

    const downloadMbps = (Math.random() * 200 + 20).toFixed(2);
    const uploadMbps = (Math.random() * 50 + 5).toFixed(2);
    const pingMs = (Math.random() * 50 + 10).toFixed(0);

    document.getElementById('download').textContent = downloadMbps;
    document.getElementById('upload').textContent = uploadMbps;
    document.getElementById('ping').textContent = pingMs;
  } catch(e){
    alert('Speed test failed, try again!');
  } finally {
    document.getElementById('loader').style.display = 'none';
  }
}

document.getElementById('start-test').addEventListener('click', runSpeedTest);
