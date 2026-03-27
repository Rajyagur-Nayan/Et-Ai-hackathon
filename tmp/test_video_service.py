import sys
import os
import json

# Add backend to path
sys.path.append(os.path.join(os.getcwd(), 'backend'))

# Mock settings and app structure if needed, but video_service only needs requests/bs4/feedparser
from app.services.video_service import get_videos

def test_categories():
    categories = ["technical", "value", "earnings", "ipo"]
    for cat in categories:
        print(f"Testing category: {cat}")
        videos = get_videos(cat)
        if videos:
            print(f"  Found {len(videos)} videos")
            print(f"  First video: {videos[0]['title']} ({videos[0]['videoId']})")
        else:
            print(f"  No videos found for {cat}")
        print("-" * 20)

if __name__ == "__main__":
    test_categories()
