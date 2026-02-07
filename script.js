const btc = document.getElementById("bitcoin");
const eth = document.getElementById("ethereum");
const doge = document.getElementById("dogecoin");

async function fetchCryptoPrices() {
    const url = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=usd";
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        btc.innerHTML = data.bitcoin.usd.toLocaleString();
        eth.innerHTML = data.ethereum.usd.toLocaleString();
        doge.innerHTML = data.dogecoin.usd.toLocaleString();
    } catch (error) {
        console.error("Error fetching crypto data:", error);
    }
}
fetchCryptoPrices();
setInterval(fetchCryptoPrices, 60000);