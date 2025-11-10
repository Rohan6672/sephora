from __future__ import annotations

import random
from datetime import datetime, timezone
from textwrap import dedent
from typing import Any, Dict, List

import streamlit as st


Trend = Dict[str, Any]

BASE_TRENDS: List[Trend] = [
    {
        "id": "1",
        "name": "Glass Skin",
        "summary": "A dewy, luminous, and ultra-hydrated skincare aesthetic originating from Korean beauty, emphasizing translucent, poreless skin.",
        "viralityScore": 91,
        "world": "Skincare",
        "categories": ["Serums", "Primers", "Moisturizers"],
        "sentiment": "Positive",
        "sources": ["TikTok", "Vogue Beauty", "Allure"],
        "views": "57M",
        "engagement": "4.2M",
        "insights": "Glass skin continues to dominate K-beauty trends with 300% growth in searches. Consumers are seeking products with hyaluronic acid, niacinamide, and glycerin.",
        "socialMedia": {
            "tiktok": "26M posts",
            "instagram": "18M posts",
            "youtube": "13M views",
            "trending_hashtags": ["#GlassSkin", "#KBeauty", "#DewySkin"]
        },
        "imageBank": [
            "https://example.com/glass-skin-1.jpg",
            "https://example.com/glass-skin-2.jpg",
            "https://example.com/glass-skin-routine.jpg"
        ],
        "expertNotes": "Dermatologists recommend layering lightweight hydrating products and emphasizing sun protection to maintain the glass skin effect. Key ingredients: hyaluronic acid, ceramides, and snail mucin.",
        "performance": {
            "revenue_impact": "+45% in serums category",
            "conversion_rate": "8.2%",
            "top_products": ["Glow Recipe Plum Plump Serum", "COSRX Snail Mucin", "Laneige Water Bank"],
            "demographic": "Women 18-34, urban markets"
        }
    },
    {
        "id": "2",
        "name": "Barrier Repair",
        "summary": "Focus on strengthening skin's natural protective barrier using ceramides, niacinamide, and gentle formulations.",
        "viralityScore": 87,
        "world": "Skincare",
        "categories": ["Moisturizers", "Serums", "Cleansers"],
        "sentiment": "Positive",
        "sources": ["Dermstore", "TikTok", "Into The Gloss"],
        "views": "42M",
        "engagement": "3.1M",
        "insights": "Rising awareness of barrier damage from over-exfoliation and harsh products. Searches for ceramides up 250%, with consumers prioritizing gentle, repairing formulations.",
        "socialMedia": {
            "tiktok": "19M posts",
            "instagram": "14M posts",
            "youtube": "9M views",
            "trending_hashtags": ["#BarrierRepair", "#SkinBarrier", "#GentleSkincare"]
        },
        "imageBank": [
            "https://example.com/barrier-repair-1.jpg",
            "https://example.com/barrier-repair-products.jpg"
        ],
        "expertNotes": "Barrier repair focuses on restoring the skin's lipid layer. Essential ingredients include ceramides, cholesterol, and fatty acids in a 3:1:1 ratio for optimal repair.",
        "performance": {
            "revenue_impact": "+38% in moisturizers",
            "conversion_rate": "7.5%",
            "top_products": ["CeraVe Moisturizing Cream", "La Roche-Posay Cicaplast", "Dr. Jart+ Ceramidin"],
            "demographic": "Women 25-45, sensitive skin concerns"
        }
    },
    {
        "id": "3",
        "name": "Latte Makeup",
        "summary": "Warm, creamy neutral tones inspired by coffee drinks, creating a soft and natural monochromatic look.",
        "viralityScore": 84,
        "world": "Makeup",
        "categories": ["Eyeshadow", "Lipstick", "Blush"],
        "sentiment": "Positive",
        "sources": ["TikTok", "Elle Beauty", "Instagram"],
        "views": "38M",
        "engagement": "2.8M",
        "insights": "Latte makeup represents the shift towards soft, wearable neutrals. Brown-toned makeup products saw 180% increase, appealing to minimalist aesthetic and everyday wearability.",
        "socialMedia": {
            "tiktok": "22M posts",
            "instagram": "11M posts",
            "youtube": "5M views",
            "trending_hashtags": ["#LatteMakeup", "#BrownMakeup", "#NeutralMakeup"]
        },
        "imageBank": [
            "https://example.com/latte-makeup-1.jpg",
            "https://example.com/latte-look.jpg",
            "https://example.com/neutral-tones.jpg"
        ],
        "expertNotes": "Makeup artists recommend cream formulas for a cohesive latte look. Focus on warm browns, taupes, and caramels across eyes, cheeks, and lips for monochromatic harmony.",
        "performance": {
            "revenue_impact": "+42% in neutral palettes",
            "conversion_rate": "9.1%",
            "top_products": ["Charlotte Tilbury Pillow Talk", "Huda Beauty Nude Palette", "MAC Taupe"],
            "demographic": "Women 22-40, all skin tones"
        }
    },
    {
        "id": "4",
        "name": "Blush Hacking",
        "summary": "Strategic placement of blush extending to temples and nose bridge for a lifted, youthful appearance.",
        "viralityScore": 79,
        "world": "Makeup",
        "categories": ["Blush", "Bronzer"],
        "sentiment": "Positive",
        "sources": ["TikTok", "YouTube", "Refinery29"],
        "views": "31M",
        "engagement": "2.3M",
        "insights": "Blush hacking techniques gained traction as users seek non-surgical ways to achieve lifted, sculpted looks. Cream blush sales up 165%.",
        "socialMedia": {
            "tiktok": "17M posts",
            "instagram": "9M posts",
            "youtube": "5M views",
            "trending_hashtags": ["#BlushHacking", "#BlushPlacement", "#MakeupHacks"]
        },
        "imageBank": [
            "https://example.com/blush-hacking-1.jpg",
            "https://example.com/blush-placement-guide.jpg"
        ],
        "expertNotes": "Strategic blush placement creates an instant lifting effect. Apply from apples of cheeks up to temples in a C-shape. Cream formulas blend best for natural finish.",
        "performance": {
            "revenue_impact": "+35% in blush category",
            "conversion_rate": "8.8%",
            "top_products": ["Rare Beauty Soft Pinch Blush", "NARS Orgasm", "Glossier Cloud Paint"],
            "demographic": "Women 18-35, makeup enthusiasts"
        }
    },
    {
        "id": "5",
        "name": "Scalp Care",
        "summary": "Treating the scalp as skincare, using exfoliants, serums, and treatments for optimal hair health.",
        "viralityScore": 76,
        "world": "Hair",
        "categories": ["Scalp Treatments", "Shampoos", "Serums"],
        "sentiment": "Positive",
        "sources": ["TikTok", "Byrdie", "Who What Wear"],
        "views": "28M",
        "engagement": "2.1M",
        "insights": "Scalp care emerges as the 'skinification of hair'. Scalp treatment products grew 220%, driven by awareness of scalp health's impact on hair quality and growth.",
        "socialMedia": {
            "tiktok": "15M posts",
            "instagram": "8M posts",
            "youtube": "5M views",
            "trending_hashtags": ["#ScalpCare", "#HealthyScalp", "#HairCareRoutine"]
        },
        "imageBank": [
            "https://example.com/scalp-care-1.jpg",
            "https://example.com/scalp-treatment.jpg",
            "https://example.com/scalp-massage.jpg"
        ],
        "expertNotes": "Trichologists emphasize that healthy hair starts with a healthy scalp. Regular exfoliation, hydration, and targeted treatments address issues like dandruff, oiliness, and hair thinning.",
        "performance": {
            "revenue_impact": "+52% in scalp care category",
            "conversion_rate": "7.9%",
            "top_products": ["Briogeo Scalp Revival", "The Ordinary Multi-Peptide Serum", "Olaplex No.0"],
            "demographic": "Women & Men 25-45, hair health conscious"
        }
    },
    {
        "id": "6",
        "name": "Sunset Eyes",
        "summary": "Gradient eye makeup mimicking sunset colors—warm oranges, pinks, and purples blended seamlessly.",
        "viralityScore": 73,
        "world": "Makeup",
        "categories": ["Eyeshadow", "Eyeliner"],
        "sentiment": "Positive",
        "sources": ["Instagram", "Pinterest", "TikTok"],
        "views": "25M",
        "engagement": "1.9M",
        "insights": "Sunset eyes trend driven by bold, artistic makeup looks on social media. Warm-toned eyeshadow palettes sales increased 95%, particularly sunset and warm spectrum shades.",
        "socialMedia": {
            "tiktok": "13M posts",
            "instagram": "8M posts",
            "youtube": "4M views",
            "trending_hashtags": ["#SunsetEyes", "#ColorfulMakeup", "#EyeshadowLooks"]
        },
        "imageBank": [
            "https://example.com/sunset-eyes-1.jpg",
            "https://example.com/gradient-eyeshadow.jpg",
            "https://example.com/warm-eye-look.jpg"
        ],
        "expertNotes": "Achieve sunset eyes by blending warm oranges in the crease, pinks on the lid, and purple in the outer corner. Use a fluffy brush for seamless gradients and primer for vibrancy.",
        "performance": {
            "revenue_impact": "+28% in colorful palettes",
            "conversion_rate": "6.5%",
            "top_products": ["Urban Decay Naked Heat", "Huda Beauty Obsessions Warm", "Natasha Denona Sunset"],
            "demographic": "Women 18-30, creative makeup users"
        }
    },
    {
        "id": "7",
        "name": "Clean Fragrance",
        "summary": "Transparent ingredient lists, sustainable sourcing, and allergen-free formulas in perfumes and body care.",
        "viralityScore": 71,
        "world": "Fragrance",
        "categories": ["Perfume", "Body Mist"],
        "sentiment": "Positive",
        "sources": ["The Zoe Report", "Goop", "TikTok"],
        "views": "22M",
        "engagement": "1.6M",
        "insights": "Clean fragrance movement aligns with consumer demand for transparency and sustainability. Clean perfume sales grew 140%, with younger demographics prioritizing ethical sourcing.",
        "socialMedia": {
            "tiktok": "11M posts",
            "instagram": "7M posts",
            "youtube": "4M views",
            "trending_hashtags": ["#CleanFragrance", "#NonToxicBeauty", "#SustainablePerfume"]
        },
        "imageBank": [
            "https://example.com/clean-fragrance-1.jpg",
            "https://example.com/sustainable-perfume.jpg"
        ],
        "expertNotes": "Clean fragrances avoid synthetic chemicals and prioritize natural, sustainably-sourced ingredients. Look for certifications and transparent ingredient disclosure.",
        "performance": {
            "revenue_impact": "+40% in clean fragrance",
            "conversion_rate": "8.0%",
            "top_products": ["Clean Reserve", "Phlur", "Skylar"],
            "demographic": "Women 25-40, eco-conscious consumers"
        }
    },
    {
        "id": "8",
        "name": "Skin Cycling",
        "summary": "Rotating active ingredients (retinoids, acids, recovery nights) to maximize efficacy while minimizing irritation.",
        "viralityScore": 88,
        "world": "Skincare",
        "categories": ["Serums", "Night Creams", "Exfoliants"],
        "sentiment": "Positive",
        "sources": ["TikTok", "Dermstore", "Harper's Bazaar"],
        "views": "45M",
        "engagement": "3.4M",
        "insights": "Skin cycling became viral through dermatologist Dr. Whitney Bowe. Method reduces irritation while maximizing results. Retinoid and exfoliant product bundles increased 190%.",
        "socialMedia": {
            "tiktok": "24M posts",
            "instagram": "13M posts",
            "youtube": "8M views",
            "trending_hashtags": ["#SkinCycling", "#SkincareRoutine", "#RetinolRoutine"]
        },
        "imageBank": [
            "https://example.com/skin-cycling-1.jpg",
            "https://example.com/cycling-schedule.jpg",
            "https://example.com/nighttime-routine.jpg"
        ],
        "expertNotes": "Dr. Bowe's 4-night cycle: Night 1 - Exfoliation, Night 2 - Retinoid, Nights 3 & 4 - Recovery with hydration. This method prevents over-exfoliation while building tolerance.",
        "performance": {
            "revenue_impact": "+48% in night treatments",
            "conversion_rate": "8.7%",
            "top_products": ["Paula's Choice BHA", "The Ordinary Retinol", "CeraVe Skin Renewing"],
            "demographic": "Women 25-50, active skincare users"
        }
    },
    {
        "id": "9",
        "name": "Soap Brows",
        "summary": "Using brow soap or gel to create feathery, laminated eyebrows with strong hold and natural texture.",
        "viralityScore": 68,
        "world": "Makeup",
        "categories": ["Brow Gel", "Brow Soap"],
        "sentiment": "Positive",
        "sources": ["YouTube", "TikTok", "Cosmopolitan"],
        "views": "19M",
        "engagement": "1.4M",
        "insights": "Soap brows offer DIY alternative to professional brow lamination. Brow gel sales increased 125% as consumers seek fuller, feathered brow aesthetics at home.",
        "socialMedia": {
            "tiktok": "10M posts",
            "instagram": "6M posts",
            "youtube": "3M views",
            "trending_hashtags": ["#SoapBrows", "#BrowLamination", "#FluffyBrows"]
        },
        "imageBank": [
            "https://example.com/soap-brows-1.jpg",
            "https://example.com/brow-technique.jpg"
        ],
        "expertNotes": "Use a spoolie dampened with setting spray or water, swipe across brow soap, then brush upward and outward for lifted, feathered effect. Set with clear gel for all-day hold.",
        "performance": {
            "revenue_impact": "+32% in brow products",
            "conversion_rate": "7.2%",
            "top_products": ["Anastasia Brow Freeze", "Soap Brows Kit", "NYX Lift & Snatch"],
            "demographic": "Women 18-32, beauty DIY enthusiasts"
        }
    },
    {
        "id": "10",
        "name": "Hair Slugging",
        "summary": "Applying rich oils or masks to hair overnight, inspired by skincare 'slugging', for deep hydration and shine.",
        "viralityScore": 65,
        "world": "Hair",
        "categories": ["Hair Masks", "Hair Oils"],
        "sentiment": "Positive",
        "sources": ["TikTok", "Allure", "Byrdie"],
        "views": "17M",
        "engagement": "1.2M",
        "insights": "Hair slugging adapts viral skincare trend to haircare. Rich oil and mask sales grew 110% as consumers combat dryness and damage with intensive overnight treatments.",
        "socialMedia": {
            "tiktok": "9M posts",
            "instagram": "5M posts",
            "youtube": "3M views",
            "trending_hashtags": ["#HairSlugging", "#HairMask", "#HairOil"]
        },
        "imageBank": [
            "https://example.com/hair-slugging-1.jpg",
            "https://example.com/overnight-treatment.jpg"
        ],
        "expertNotes": "Apply rich oil or mask to damp hair, focusing on mid-lengths to ends. Cover with silk cap or towel overnight. Shampoo thoroughly in morning. Best for dry, damaged, or coarse hair types.",
        "performance": {
            "revenue_impact": "+38% in hair oils/masks",
            "conversion_rate": "6.8%",
            "top_products": ["Olaplex No.3", "Moroccanoil Treatment", "K18 Mask"],
            "demographic": "Women 22-45, dry/damaged hair concerns"
        }
    },
    {
        "id": "11",
        "name": "Shower Steamers",
        "summary": "Aromatherapy tablets that dissolve in the shower, offering spa-like experiences with essential oils.",
        "viralityScore": 62,
        "world": "Bath & Body",
        "categories": ["Aromatherapy", "Shower Products"],
        "sentiment": "Positive",
        "sources": ["Amazon", "TikTok", "Target"],
        "views": "15M",
        "engagement": "1.1M",
        "insights": "Shower steamers emerged as shower-friendly alternative to bath bombs. Sales increased 175% driven by self-care trend and aromatherapy benefits without requiring bathtub.",
        "socialMedia": {
            "tiktok": "8M posts",
            "instagram": "4M posts",
            "youtube": "3M views",
            "trending_hashtags": ["#ShowerSteamers", "#SelfCare", "#Aromatherapy"]
        },
        "imageBank": [
            "https://example.com/shower-steamers-1.jpg",
            "https://example.com/spa-shower.jpg"
        ],
        "expertNotes": "Place steamer on shower floor away from direct water stream. Steam activates essential oils for aromatherapy benefits. Popular scents: eucalyptus for energy, lavender for relaxation.",
        "performance": {
            "revenue_impact": "+55% in bath accessories",
            "conversion_rate": "9.3%",
            "top_products": ["BodyRestore Shower Steamers", "Cleverfy Aromatherapy", "Pure Daily Care"],
            "demographic": "Women & Men 25-55, wellness-focused"
        }
    },
    {
        "id": "12",
        "name": "Retinol Alternatives",
        "summary": "Gentler options like bakuchiol and peptides providing anti-aging benefits without retinol sensitivity.",
        "viralityScore": 82,
        "world": "Skincare",
        "categories": ["Serums", "Night Creams"],
        "sentiment": "Positive",
        "sources": ["Sephora", "Dermstore", "Vogue Beauty"],
        "views": "35M",
        "engagement": "2.6M",
        "insights": "Retinol alternatives gained traction among sensitive skin types and those seeking gentler anti-aging options. Bakuchiol product sales increased 280% year-over-year.",
        "socialMedia": {
            "tiktok": "18M posts",
            "instagram": "11M posts",
            "youtube": "6M views",
            "trending_hashtags": ["#Bakuchiol", "#RetinolAlternative", "#GentleSkincare"]
        },
        "imageBank": [
            "https://example.com/retinol-alternatives-1.jpg",
            "https://example.com/bakuchiol-serum.jpg"
        ],
        "expertNotes": "Bakuchiol offers retinol-like benefits (anti-aging, skin renewal) without irritation, suitable for sensitive skin and pregnancy. Can be used morning and night, unlike traditional retinol.",
        "performance": {
            "revenue_impact": "+62% in gentle anti-aging",
            "conversion_rate": "8.9%",
            "top_products": ["Biossance Bakuchiol Serum", "Herbivore Bakuchiol", "The Inkey List Retinol Alternative"],
            "demographic": "Women 30-55, sensitive skin types"
        }
    },
]

WORLDS = [
    "All",
    "Skincare",
    "Makeup",
    "Hair",
    "Fragrance",
    "Bath & Body",
    "Tools & Brushes",
    "Men",
    "Gifts",
    "Mini Size",
]


def init_state() -> None:
    if "all_trends" not in st.session_state:
        st.session_state["all_trends"] = list(BASE_TRENDS)
    if "selected_trend" not in st.session_state:
        st.session_state["selected_trend"] = None
    if "pending_query" not in st.session_state:
        st.session_state["pending_query"] = ""
    if "web_search_loading" not in st.session_state:
        st.session_state["web_search_loading"] = False
    if "search_result" not in st.session_state:
        st.session_state["search_result"] = None


def render_header(active_view: str) -> None:
    st.markdown(
        dedent(
            f"""
            <div style="display:flex; flex-wrap:wrap; margin-bottom:1.5rem;">
                <div style="font-size:2rem; font-weight:700; margin-right:1rem;">Sephora Trends Dashboard</div>
                <div style="font-size:1rem; color:#666;">{active_view}</div>
            </div>
            """
        ),
        unsafe_allow_html=True,
    )

    st.caption(
        f"Last updated: {datetime.now(timezone.utc).astimezone().strftime('%b %d, %Y %I:%M %p %Z')}"
    )


def render_trend_card_compact(trend: Trend) -> None:
    """Render a compact card matching the screenshot design"""
    # Card container with custom styling
    card_html = f"""
    <div style="
        background: white;
        border: 1px solid #e0e0e0;
        border-radius: 12px;
        padding: 20px;
        height: 280px;
        position: relative;
        box-shadow: 0 1px 3px rgba(0,0,0,0.08);
        transition: box-shadow 0.3s;
    ">
        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 12px;">
            <h3 style="margin: 0; font-size: 18px; font-weight: 600; color: #1a1a1a; flex: 1;">{trend['name']}</h3>
            <div style="display: flex; align-items: center; gap: 4px; margin-left: 12px;">
                <span style="color: #ff69b4; font-size: 14px;">📈</span>
                <span style="color: #ff69b4; font-size: 24px; font-weight: 700;">{trend['viralityScore']}</span>
            </div>
        </div>
        <p style="color: #666; font-size: 13px; line-height: 1.5; margin: 0 0 12px 0; height: 60px; overflow: hidden;">
            {trend['summary'][:120]}...
        </p>
    </div>
    """
    st.markdown(card_html, unsafe_allow_html=True)

    # Category tags
    if trend.get("categories"):
        tags_html = '<div style="margin: 8px 0; display: flex; flex-wrap: wrap; gap: 6px;">'
        for cat in trend["categories"][:4]:
            tags_html += f'<span style="background: #f0f0f0; padding: 4px 10px; border-radius: 12px; font-size: 11px; color: #555;">{cat}</span>'
        tags_html += '</div>'
        st.markdown(tags_html, unsafe_allow_html=True)

    # Bottom section: views, engagement, sources
    col1, col2 = st.columns([1, 1])
    with col1:
        st.markdown(f"<small style='color: #888;'>👁 {trend.get('views', 'N/A')} &nbsp;&nbsp; ❤️ {trend.get('engagement', 'N/A')}</small>", unsafe_allow_html=True)
    with col2:
        sources = trend.get("sources") or []
        if sources:
            sources_text = " ".join(sources[:2])
            st.markdown(f"<small style='color: #888; text-align: right; display: block;'>{sources_text}</small>", unsafe_allow_html=True)

    # Expandable details
    with st.expander("View Full Details"):
        st.markdown("---")

        # Insights
        if trend.get("insights"):
            st.markdown("**📊 Insights**")
            st.write(trend["insights"])
            st.markdown("")

        # Social Media
        if trend.get("socialMedia"):
            st.markdown("**📱 Social Media**")
            social = trend["socialMedia"]
            col1, col2, col3 = st.columns(3)
            with col1:
                st.metric("TikTok", social.get("tiktok", "N/A"))
            with col2:
                st.metric("Instagram", social.get("instagram", "N/A"))
            with col3:
                st.metric("YouTube", social.get("youtube", "N/A"))

            if social.get("trending_hashtags"):
                st.write("**Hashtags:**", " ".join(f"`{tag}`" for tag in social["trending_hashtags"]))
            st.markdown("")

        # Expert Notes
        if trend.get("expertNotes"):
            st.markdown("**👨‍⚕️ Expert Notes**")
            st.write(trend["expertNotes"])
            st.markdown("")

        # Performance
        if trend.get("performance"):
            st.markdown("**📈 Performance**")
            perf = trend["performance"]
            col1, col2 = st.columns(2)
            with col1:
                st.metric("Revenue Impact", perf.get("revenue_impact", "N/A"))
                st.metric("Conversion Rate", perf.get("conversion_rate", "N/A"))
            with col2:
                st.write("**Demographic:**", perf.get("demographic", "N/A"))

            if perf.get("top_products"):
                st.write("**Top Products:**")
                for product in perf["top_products"]:
                    st.write(f"- {product}")


def render_trends_view() -> None:
    trends = st.session_state["all_trends"]

    # Category tabs using pills layout
    st.markdown("### ")
    tab_cols = st.columns([1, 1, 1, 1, 1, 1, 1, 1, 1, 1])

    categories = ["All", "Skincare", "Makeup", "Hair", "Fragrance", "Bath & Body", "Tools & Brushes", "Men", "Gifts", "Mini Size"]

    if "selected_category" not in st.session_state:
        st.session_state["selected_category"] = "All"

    for idx, cat in enumerate(categories):
        with tab_cols[idx]:
            if st.button(cat, key=f"cat_{cat}", use_container_width=True):
                st.session_state["selected_category"] = cat

    selected_world = st.session_state["selected_category"]

    if selected_world == "All":
        filtered = trends
    else:
        filtered = [trend for trend in trends if trend["world"] == selected_world]

    sorted_trends = sorted(filtered, key=lambda t: t["viralityScore"], reverse=True)

    # Header
    st.markdown(f"### All Trends")
    st.markdown(f"<p style='color: #888; margin-bottom: 20px;'>{len(sorted_trends)} trends found</p>", unsafe_allow_html=True)

    # Render trends in 3-column grid
    num_trends = len(sorted_trends)
    rows = (num_trends + 2) // 3  # Calculate number of rows needed

    idx = 0
    for row in range(rows):
        cols = st.columns(3)
        for col_idx in range(3):
            if idx < num_trends:
                with cols[col_idx]:
                    render_trend_card_compact(sorted_trends[idx])
                idx += 1


def handle_search(query: str) -> None:
    query_lower = query.strip().lower()
    if not query_lower:
        st.warning("Please enter a trend name or description.")
        return

    st.session_state["pending_query"] = query
    st.session_state["web_search_loading"] = False

    match = next(
        (trend for trend in st.session_state["all_trends"] if trend["name"].lower() == query_lower),
        None,
    )

    if match:
        st.session_state["search_result"] = match
        st.success(f"Found existing trend: {match['name']}")
    else:
        st.session_state["search_result"] = None
        st.info("Trend not found in local database. You can search the open web for more insights.")


def handle_web_search() -> None:
    query = st.session_state.get("pending_query")
    if not query:
        return

    st.session_state["web_search_loading"] = True

    new_trend = {
        "id": str(datetime.now().timestamp()),
        "name": query,
        "summary": (
            f"Emerging beauty trend discovered through web search. {query} is gaining attention online "
            "across beauty communities."
        ),
        "viralityScore": random.randint(70, 100),
        "world": "Trending",
        "categories": ["New Discovery", "Web Search"],
        "sentiment": random.choice(["Positive", "Neutral"]),
        "sources": ["Web Search", "Social Listening", "Editorial Mentions"],
        "views": "N/A",
        "engagement": "N/A",
    }

    st.session_state["all_trends"].insert(0, new_trend)
    st.session_state["search_result"] = new_trend
    st.session_state["web_search_loading"] = False
    st.success(f"Discovered new trend via web search: {query}")


def render_discover_view() -> None:
    render_header("Trend Discovery")
    st.write(
        "Search for emerging beauty trends or discover what's next in the industry. "
        "If we don't have it locally, we can simulate a broader web discovery."
    )

    query = st.text_input("Enter Trend Name or Description", st.session_state.get("pending_query", ""))
    search_clicked = st.button("Search", use_container_width=True)

    if search_clicked:
        handle_search(query)

    examples = ["Glass Skin", "Blush Hacking", "Latte Makeup", "Sunset Eyes", "Skin Cycling", "Dopamine Makeup"]
    st.caption("Example searches: " + " • ".join(examples))

    if st.session_state.get("web_search_loading"):
        st.info("Searching the web for the latest insights...")

    result = st.session_state.get("search_result")
    if result:
        st.subheader("Search Result")
        render_trend_card_compact(result)
    elif st.session_state.get("pending_query") and result is None:
        if st.button("Search the open web for this trend"):
            handle_web_search()


def main() -> None:
    st.set_page_config(
        page_title="Sephora Trends Dashboard",
        page_icon="✨",
        layout="wide",
        initial_sidebar_state="expanded",
    )
    init_state()

    # Sephora branding in sidebar
    st.sidebar.markdown("""
        <div style="text-align: left; padding: 10px 0 20px 0;">
            <h1 style="font-size: 32px; font-weight: 700; color: #000; margin: 0; font-family: sans-serif;">SEPHORA</h1>
        </div>
    """, unsafe_allow_html=True)

    view = st.sidebar.radio("View", ("Sephora Trend Discovery", "Trend Discovery"), index=0)

    if view == "Sephora Trend Discovery":
        render_trends_view()
    else:
        render_discover_view()


if __name__ == "__main__":
    main()

