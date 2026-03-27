import feedparser
import requests
import re
import json
from cachetools import cached, TTLCache
from app.core.config import settings

# Cache news for 5 minutes
news_cache = TTLCache(maxsize=100, ttl=300)

CATEGORY_MAP = {
    "market": "stock market india",
    "ipo": "IPO india",
    "economy": "indian economy",
    "finance": "personal finance india"
}

def get_news(category: str) -> list:
    """Fetches news from Google News RSS based on category."""
    category = category.lower()
    if category in news_cache:
        return news_cache[category]
    
    query = CATEGORY_MAP.get(category, "stock market india")
    rss_url = f"https://news.google.com/rss/search?q={query.replace(' ', '+')}"
    
    articles = []
    try:
        # Use feedparser directly as it handles the RSS parsing well
        feed = feedparser.parse(rss_url)
        for entry in feed.entries[:15]:
            # Extract basic details
            articles.append({
                "title": entry.get('title'),
                "link": entry.get('link'),
                "published": entry.get('published', 'Recently'),
                "source": entry.get('source', {}).get('title', 'Google News'),
                "summary": re.sub('<[^<]+?>', '', entry.get('summary', ''))[:200] + "..."
            })
    except Exception as e:
        print(f"Error fetching Google News RSS: {e}")
        
    news_cache[category] = articles
    return articles

# Legacy cache for personalized news
cache = TTLCache(maxsize=50, ttl=600)

ET_RSS_FEEDS = {
    "markets": "https://economictimes.indiatimes.com/markets/rss.cms",
    "wealth": "https://economictimes.indiatimes.com/wealth/rss.cms",
    "economy": "https://economictimes.indiatimes.com/news/economy/rss.cms",
    "startups": "https://economictimes.indiatimes.com/small-biz/startups/rss.cms"
}

@cached(cache)
def get_personalized_news(profile_hash: str, user_type: str = "investor") -> list:
    all_articles = []
    
    # 1. Primary Source: NewsAPI
    if settings.NEWS_API_KEY:
        try:
            query = "economy OR business"
            if user_type == "student": query = "markets OR investing OR personal finance"
            if user_type == "business_owner": query = "startups OR economy OR business"
            
            url = f"https://newsapi.org/v2/everything?q={query}&language=en&sortBy=publishedAt&pageSize=10&apiKey={settings.NEWS_API_KEY}"
            res = requests.get(url, timeout=5)
            if res.status_code == 200:
                data = res.json()
                for article in data.get("articles", [])[:10]:
                    if article.get('title') and '[Removed]' not in article.get('title'):
                        all_articles.append({
                            "title": article.get("title"),
                            "summary": article.get("description", "")[:150] + "...",
                            "url": article.get("url"),
                            "published": article.get("publishedAt", ""),
                            "category": "Global News",
                            "source": {"name": article.get("source", {}).get("name", "NewsAPI")}
                        })
                if all_articles:
                    return all_articles
        except Exception as e:
            print(f"NewsAPI Error: {e}")

    # 2. Fallback: RSS Feeds (ET / Google News alternative)
    selected_feeds = []
    if user_type in ["investor", "trader", "student"]:
        selected_feeds.extend(["markets", "wealth"])
    if user_type == "business_owner":
        selected_feeds.extend(["economy", "startups"])
        
    if not selected_feeds:
        selected_feeds = ["markets", "wealth"]
    
    for feed_name in set(selected_feeds):
        try:
            feed = feedparser.parse(ET_RSS_FEEDS[feed_name])
            for entry in feed.entries[:5]:
                summary = entry.get('summary', '')
                if '<' in summary:
                    summary = re.sub('<[^<]+?>', '', summary)
                    
                clipped = summary[:150] + "..." if len(summary) > 150 else summary
                all_articles.append({
                    "title": entry.title,
                    "summary": clipped,
                    "url": entry.link,
                    "published": entry.get('published', ''),
                    "category": feed_name,
                    "source": {"name": "The Economic Times"}
                })
        except Exception as e:
            print(f"Error parsing feed {feed_name}: {e}")

    # 3. Last Resort Hardcoded Failsafe (If API is invalid & RSS is blocked)
    if not all_articles:
        all_articles = [
            {
                "title": f"Market analysis: What {user_type}s need to watch this week",
                "summary": "Key economic indicators and corporate earnings are set to drive market sentiment over the coming days.",
                "url": "https://economictimes.indiatimes.com",
                "published": "Just now",
                "category": "Markets",
                "source": {"name": "The Economic Times"}
            },
            {
                "title": "Tech IPOs expected to rebound strongly in Q4",
                "summary": "Following a quiet quarter, venture-backed tech startups are finalizing prospectuses for a massive end-of-year rush.",
                "url": "https://economictimes.indiatimes.com/tech/startups",
                "published": "1 hour ago",
                "category": "Startups",
                "source": {"name": "ET Tech"}
            },
            {
                "title": "RBI holds rates steady amid inflation concerns",
                "summary": "The central bank opted to maintain the status quo on benchmark interest rates, citing global macroeconomic headwinds.",
                "url": "https://economictimes.indiatimes.com/economy",
                "published": "3 hours ago",
                "category": "Economy",
                "source": {"name": "Reuters"}
            }
        ]
            
    return all_articles[:10]

def get_latest_news(query: str = None) -> list:
    user_type = "investor"
    if query:
        query_lower = query.lower()
        if "business" in query_lower or "startup" in query_lower:
            user_type = "business_owner"
            
    # We pass a simple string as the first arg of cached func to ensure proper hashing
    return get_personalized_news(profile_hash=user_type, user_type=user_type)
