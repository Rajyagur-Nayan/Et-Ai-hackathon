import sys
import os

# Add the current directory to sys.path to import from backend
sys.path.append(os.getcwd())

from app.services.video_service import rss_fallback, scrape_youtube

with open("scraping_results.txt", "w", encoding="utf-8") as f:
    f.write("\n--- Testing RSS Fallback ---\n")
    videos = rss_fallback()
    if videos:
        f.write(f"Success! Found {len(videos)} videos via RSS.\n")
    else:
        f.write("Failed to find any videos via RSS.\n")

    f.write("\n--- Testing Direct Scraping (Value) ---\n")
    videos = scrape_youtube("value investing stocks")
    if videos:
        f.write(f"Success! Found {len(videos)} videos via scraping.\n")
    else:
        f.write("Failed to find any videos via scraping.\n")
