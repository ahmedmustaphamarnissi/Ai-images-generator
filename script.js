// Get your free API key from: https://unsplash.com/developers
const api = "-hUU8FqYhkSb2Xrpt73NKuGAoufYtE9ZyqD_3p4EunY"; // Replace with your Unsplash API key
const inp = document.getElementById("inp");
const images = document.querySelector(".images");

const getImage = async () => {
  try {
    if (!inp.value.trim()) {
      alert("Please enter a search term");
      return;
    }

    // Clear previous images
    images.innerHTML = "";

    const query = encodeURIComponent(inp.value);
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=${query}&client_id=${api}&per_page=3`,
    );
    const data = await res.json();

    if (!res.ok) {
      console.error("API Error:", data);
      alert("Error: " + (data.error || "Failed to fetch images"));
      return;
    }

    const listImages = data.results;
    if (!listImages || !Array.isArray(listImages)) {
      console.error("Invalid response format:", data);
      alert("No images found for that search");
      return;
    }

    listImages.map((photo) => {
      const container = document.createElement("div");
      images.append(container);
      const img = document.createElement("img");
      container.append(img);
      img.src = photo.urls.small;
    });
  } catch (error) {
    console.error("Error generating images:", error);
    alert("Error: " + error.message);
  }
};
