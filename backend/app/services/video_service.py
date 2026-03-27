import requests
from bs4 import BeautifulSoup
import feedparser
from cachetools import cached, TTLCache
import re
import json

# Cache for 10 minutes
video_cache = TTLCache(maxsize=100, ttl=600)

CATEGORY_MAP = {
    "technical": "technical analysis stock market",
    "value": "value investing technical analysis",
    "earnings": "stock market quarterly results",
    "ipo": "ipo review",
    "sip": "invest in sip",
    "trading": "option trading technical analysis",
    "investment": "long term investment stocks"
}

RSS_FEEDS = [
    "https://www.youtube.com/feeds/videos.xml?channel_id=UCvX6HAFv99_4C65y5_6_4_g", # ET Markets
    "https://www.youtube.com/feeds/videos.xml?channel_id=UCBR8-60-B28hp2gz_v_7_wg", # CNBC-TV18
    "https://www.youtube.com/feeds/videos.xml?channel_id=UClScS6S7G3vS-Aunp3N-aFw", # Zee Business
]

def scrape_youtube(query: str):
    """Scrapes YouTube search results for videos with multiple extraction fallbacks."""
    videos = []
    try:
        search_url = f"https://www.youtube.com/results?search_query={query.replace(' ', '+')}"
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
            "Accept-Language": "en-US,en;q=0.9"
        }
        response = requests.get(search_url, headers=headers, timeout=10)
        if response.status_code != 200:
            return None
        
        # Fallback 1: JSON extraction from ytInitialData
        soup = BeautifulSoup(response.text, 'html.parser')
        scripts = soup.find_all('script')
        
        json_text = None
        for script in scripts:
            if 'ytInitialData' in script.text:
                json_text = script.text.strip()
                break
        
        if json_text:
            try:
                if 'var ytInitialData = ' in json_text:
                    json_text = json_text.split('var ytInitialData = ')[1]
                elif 'window["ytInitialData"] = ' in json_text:
                    json_text = json_text.split('window["ytInitialData"] = ')[1]
                json_text = json_text.split(';')[0]
                data = json.loads(json_text)
                
                def find_videos(obj):
                    if isinstance(obj, dict):
                        if 'videoRenderer' in obj:
                            vr = obj['videoRenderer']
                            v_id = vr.get('videoId')
                            t_data = vr.get('title', {}).get('runs', [])
                            t = t_data[0].get('text') if t_data else vr.get('title', {}).get('simpleText')
                            # Check if th is a dict before trying to access thumbnails
                            th_obj = vr.get('thumbnail', {})
                            th = th_obj.get('thumbnails', [{}])[-1].get('url') if isinstance(th_obj, dict) else None
                            d = vr.get('lengthText', {}).get('simpleText', 'N/A')
                            if v_id and t:
                                videos.append({"title": t, "videoId": v_id, "thumbnail": th, "link": f"https://www.youtube.com/watch?v={v_id}", "duration": d})
                        else:
                            for v in obj.values(): find_videos(v)
                    elif isinstance(obj, list):
                        for item in obj: find_videos(item)

                find_videos(data)
            except Exception:
                pass

        # Fallback 2: Regex extraction for any videoIds in the page
        if not videos:
            v_ids = list(set(re.findall(r'/watch\?v=([a-zA-Z0-9_-]{11})', response.text)))
            for v_id in v_ids[:16]:
                videos.append({
                    "title": f"Financial Insight: {query.title()}",
                    "videoId": v_id,
                    "thumbnail": f"https://i.ytimg.com/vi/{v_id}/hqdefault.jpg",
                    "link": f"https://www.youtube.com/watch?v={v_id}",
                    "duration": "N/A"
                })

        seen = set()
        unique_videos = []
        for v in videos:
            if v['videoId'] not in seen:
                seen.add(v['videoId'])
                unique_videos.append(v)
                if len(unique_videos) >= 16: break
        return unique_videos if unique_videos else None
    except Exception:
        return None

def rss_fallback():
    """Fetches videos from RSS feeds if scraping fails."""
    videos = []
    try:
        for feed_url in RSS_FEEDS:
            feed = feedparser.parse(feed_url)
            for entry in feed.entries[:10]:
                video_id = entry.get('yt_videoid') or (entry.link.split('v=')[-1].split('&')[0] if 'v=' in entry.link else None)
                if video_id:
                    videos.append({
                        "title": entry.title,
                        "videoId": video_id,
                        "thumbnail": f"https://i.ytimg.com/vi/{video_id}/hqdefault.jpg",
                        "link": entry.link,
                        "duration": "N/A"
                    })
        return videos
    except Exception:
        return []

def get_videos(category: str):
    """Main function to get videos with caching and multiple fallbacks."""
    cached = video_cache.get(category.lower())
    if cached: return cached

    queries = [
        CATEGORY_MAP.get(category.lower(), f"{category} finance"),
        f"{category} stocks",
        f"stock market {category}"
    ]
    
    videos = None
    for query in queries:
        videos = scrape_youtube(query)
        if videos: break
            
    if not videos:
        videos = rss_fallback()
        
    if videos:
        video_cache[category.lower()] = videos
    return videos
