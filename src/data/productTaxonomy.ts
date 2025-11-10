export interface TaxonomyFeature {
  type: string;
  values: string[];
}

export interface TaxonomyData {
  [world: string]: {
    [category: string]: {
      [subcategory: string]: TaxonomyFeature[];
    };
  };
}

export const productTaxonomy: TaxonomyData = {
  "Makeup": {
    "Foundation": {
      "default": [
        { type: "Finish Type", values: ["Matte", "Satin", "Natural", "Dewy", "Radiant"] },
        { type: "Coverage", values: ["Sheer", "Light", "Medium", "Full", "Buildable"] },
        { type: "Skin Type", values: ["All Skin Types", "Dry", "Oily", "Combination", "Sensitive"] },
        { type: "Key Ingredients", values: ["Hyaluronic Acid", "Niacinamide", "SPF", "Vitamin E", "Peptides"] }
      ]
    },
    "Concealer": {
      "default": [
        { type: "Finish Type", values: ["Matte", "Radiant", "Natural", "Luminous"] },
        { type: "Coverage", values: ["Medium", "Full", "Buildable"] },
        { type: "Skin Type", values: ["All Skin Types", "Dry", "Oily", "Mature"] },
        { type: "Key Benefits", values: ["Anti-Aging", "Color Correcting", "Brightening", "Long-Wear"] }
      ]
    },
    "Lipstick": {
      "default": [
        { type: "Finish Type", values: ["Matte", "Satin", "Glossy", "Cream", "Metallic", "Sheer"] },
        { type: "Color Family", values: ["Red", "Pink", "Nude", "Berry", "Coral", "Plum", "Brown"] },
        { type: "Formula Type", values: ["Moisturizing", "Long-Wear", "Transfer-Proof", "Plumping"] },
        { type: "Key Ingredients", values: ["Hyaluronic Acid", "Vitamin E", "Peptides", "Shea Butter"] }
      ]
    },
    "Blush": {
      "default": [
        { type: "Finish Type", values: ["Matte", "Satin", "Shimmer", "Radiant", "Cream"] },
        { type: "Color Family", values: ["Pink", "Coral", "Peach", "Berry", "Mauve", "Bronze"] },
        { type: "Formula Type", values: ["Powder", "Cream", "Liquid", "Stick"] },
        { type: "Skin Type", values: ["All Skin Types", "Dry", "Oily", "Combination"] }
      ]
    },
    "Eyeshadow": {
      "default": [
        { type: "Finish Type", values: ["Matte", "Shimmer", "Metallic", "Satin", "Glitter"] },
        { type: "Color Family", values: ["Neutral", "Warm", "Cool", "Smokey", "Colorful"] },
        { type: "Formula Type", values: ["Powder", "Cream", "Liquid", "Stick"] },
        { type: "Performance", values: ["Long-Wear", "Blendable", "Pigmented", "Crease-Resistant"] }
      ]
    },
    "Mascara": {
      "default": [
        { type: "Effect", values: ["Volumizing", "Lengthening", "Curling", "Defining", "Dramatic"] },
        { type: "Formula Type", values: ["Regular", "Waterproof", "Tubing", "Conditioning"] },
        { type: "Brush Type", values: ["Full", "Curved", "Precision", "Tapered"] },
        { type: "Key Benefits", values: ["Smudge-Proof", "Flake-Free", "All-Day Wear", "Buildable"] }
      ]
    },
    "Eyeliner": {
      "default": [
        { type: "Formula Type", values: ["Pencil", "Liquid", "Gel", "Pen"] },
        { type: "Finish Type", values: ["Matte", "Glossy", "Metallic", "Shimmer"] },
        { type: "Color Family", values: ["Black", "Brown", "Navy", "Colored", "Metallic"] },
        { type: "Performance", values: ["Waterproof", "Long-Wear", "Smudge-Proof", "Quick-Dry"] }
      ]
    }
  },
  "Skincare": {
    "Moisturizers": {
      "default": [
        { type: "Skin Type", values: ["All Skin Types", "Dry", "Oily", "Combination", "Sensitive", "Mature"] },
        { type: "Key Ingredients", values: ["Hyaluronic Acid", "Ceramides", "Niacinamide", "Peptides", "Vitamin C"] },
        { type: "Concerns", values: ["Hydration", "Anti-Aging", "Brightening", "Firming", "Soothing"] },
        { type: "Texture", values: ["Lightweight", "Rich", "Gel", "Cream", "Lotion"] }
      ]
    },
    "Face Serums": {
      "default": [
        { type: "Skin Type", values: ["All Skin Types", "Dry", "Oily", "Combination", "Sensitive"] },
        { type: "Key Ingredients", values: ["Vitamin C", "Retinol", "Hyaluronic Acid", "Niacinamide", "Peptides", "AHA/BHA"] },
        { type: "Concerns", values: ["Anti-Aging", "Brightening", "Acne", "Hyperpigmentation", "Texture"] },
        { type: "Texture", values: ["Lightweight", "Gel", "Oil", "Water-Based"] }
      ]
    },
    "Cleansers": {
      "default": [
        { type: "Skin Type", values: ["All Skin Types", "Dry", "Oily", "Combination", "Sensitive", "Acne-Prone"] },
        { type: "Formula Type", values: ["Gel", "Foam", "Cream", "Oil", "Balm", "Micellar"] },
        { type: "Key Ingredients", values: ["Salicylic Acid", "Glycolic Acid", "Hyaluronic Acid", "Ceramides"] },
        { type: "Benefits", values: ["Deep Cleansing", "Gentle", "Exfoliating", "Hydrating", "Makeup Removal"] }
      ]
    },
    "Eye Care": {
      "default": [
        { type: "Skin Type", values: ["All Skin Types", "Dry", "Sensitive", "Mature"] },
        { type: "Key Ingredients", values: ["Caffeine", "Peptides", "Hyaluronic Acid", "Vitamin C", "Retinol"] },
        { type: "Concerns", values: ["Dark Circles", "Puffiness", "Fine Lines", "Wrinkles", "Firming"] },
        { type: "Formula Type", values: ["Cream", "Gel", "Serum", "Balm"] }
      ]
    },
    "Sunscreen": {
      "default": [
        { type: "Skin Type", values: ["All Skin Types", "Sensitive", "Oily", "Dry"] },
        { type: "SPF Level", values: ["SPF 30", "SPF 40", "SPF 50", "SPF 50+"] },
        { type: "Formula Type", values: ["Chemical", "Mineral", "Hybrid"] },
        { type: "Finish", values: ["Invisible", "Tinted", "Matte", "Dewy", "Glowy"] }
      ]
    },
    "Masks": {
      "default": [
        { type: "Skin Type", values: ["All Skin Types", "Dry", "Oily", "Combination", "Sensitive"] },
        { type: "Formula Type", values: ["Sheet", "Clay", "Cream", "Gel", "Peel-Off"] },
        { type: "Key Ingredients", values: ["Hyaluronic Acid", "Vitamin C", "Clay", "Charcoal", "Aloe"] },
        { type: "Concerns", values: ["Hydration", "Brightening", "Purifying", "Soothing", "Anti-Aging"] }
      ]
    }
  },
  "Hair": {
    "Shampoo": {
      "default": [
        { type: "Hair Type", values: ["All Hair Types", "Fine", "Thick", "Curly", "Straight", "Color-Treated"] },
        { type: "Key Ingredients", values: ["Argan Oil", "Keratin", "Biotin", "Tea Tree", "Coconut Oil"] },
        { type: "Concerns", values: ["Hydration", "Volume", "Repair", "Color Protection", "Scalp Care"] },
        { type: "Formula Type", values: ["Sulfate-Free", "Clarifying", "Moisturizing", "Volumizing"] }
      ]
    },
    "Conditioner": {
      "default": [
        { type: "Hair Type", values: ["All Hair Types", "Fine", "Thick", "Curly", "Dry", "Damaged"] },
        { type: "Key Ingredients", values: ["Argan Oil", "Keratin", "Shea Butter", "Protein", "Vitamins"] },
        { type: "Concerns", values: ["Hydration", "Repair", "Detangling", "Smoothing", "Shine"] },
        { type: "Formula Type", values: ["Lightweight", "Deep Conditioning", "Leave-In", "Rinse-Out"] }
      ]
    },
    "Hair Styling Products": {
      "default": [
        { type: "Hair Type", values: ["All Hair Types", "Fine", "Thick", "Curly", "Straight"] },
        { type: "Product Type", values: ["Spray", "Gel", "Mousse", "Cream", "Wax", "Oil"] },
        { type: "Hold Level", values: ["Light", "Medium", "Strong", "Flexible"] },
        { type: "Finish", values: ["Matte", "Shine", "Natural", "Wet Look"] }
      ]
    },
    "Hair Masks": {
      "default": [
        { type: "Hair Type", values: ["All Hair Types", "Dry", "Damaged", "Color-Treated", "Curly"] },
        { type: "Key Ingredients", values: ["Keratin", "Argan Oil", "Protein", "Shea Butter", "Biotin"] },
        { type: "Concerns", values: ["Deep Repair", "Hydration", "Strengthening", "Color Protection"] },
        { type: "Usage", values: ["Weekly", "Daily", "Overnight", "Quick Treatment"] }
      ]
    }
  },
  "Fragrance": {
    "Perfume": {
      "default": [
        { type: "Fragrance Family", values: ["Floral", "Fresh", "Oriental", "Woody", "Fruity", "Spicy"] },
        { type: "Top Notes", values: ["Citrus", "Fruity", "Green", "Aquatic", "Spicy"] },
        { type: "Heart Notes", values: ["Floral", "Fruity", "Spicy", "Herbal", "Green"] },
        { type: "Base Notes", values: ["Woody", "Musky", "Amber", "Vanilla", "Patchouli"] }
      ]
    },
    "Cologne": {
      "default": [
        { type: "Fragrance Family", values: ["Fresh", "Woody", "Spicy", "Aromatic", "Citrus"] },
        { type: "Intensity", values: ["Light", "Moderate", "Strong"] },
        { type: "Occasion", values: ["Everyday", "Evening", "Sport", "Office"] },
        { type: "Season", values: ["Spring", "Summer", "Fall", "Winter", "All Season"] }
      ]
    },
    "Candles": {
      "default": [
        { type: "Fragrance Family", values: ["Floral", "Fresh", "Woody", "Citrus", "Spicy", "Gourmand"] },
        { type: "Scent Strength", values: ["Light", "Medium", "Strong"] },
        { type: "Burn Time", values: ["20-30 hours", "40-50 hours", "60+ hours"] },
        { type: "Wax Type", values: ["Soy", "Beeswax", "Coconut", "Blend"] }
      ]
    }
  },
  "Bath & Body": {
    "Body Lotions & Body Oils": {
      "default": [
        { type: "Skin Type", values: ["All Skin Types", "Dry", "Sensitive", "Normal"] },
        { type: "Key Ingredients", values: ["Shea Butter", "Coconut Oil", "Vitamin E", "Aloe", "Hyaluronic Acid"] },
        { type: "Concerns", values: ["Hydration", "Firming", "Smoothing", "Nourishing"] },
        { type: "Texture", values: ["Rich", "Lightweight", "Fast-Absorbing", "Non-Greasy"] }
      ]
    },
    "Body Wash": {
      "default": [
        { type: "Skin Type", values: ["All Skin Types", "Dry", "Sensitive", "Oily"] },
        { type: "Formula Type", values: ["Gel", "Cream", "Oil", "Foam"] },
        { type: "Key Ingredients", values: ["Shea Butter", "Glycerin", "Coconut Oil", "Aloe"] },
        { type: "Benefits", values: ["Hydrating", "Exfoliating", "Cleansing", "Nourishing", "Soothing"] }
      ]
    },
    "Scrub & Exfoliants": {
      "default": [
        { type: "Skin Type", values: ["All Skin Types", "Dry", "Sensitive", "Normal"] },
        { type: "Exfoliant Type", values: ["Sugar", "Salt", "Coffee", "Chemical", "Enzyme"] },
        { type: "Key Ingredients", values: ["Sugar", "Salt", "Coconut Oil", "Vitamin E", "AHA/BHA"] },
        { type: "Texture", values: ["Fine", "Coarse", "Gentle", "Buffing"] }
      ]
    },
    "Sunscreen": {
      "default": [
        { type: "Skin Type", values: ["All Skin Types", "Sensitive", "Oily"] },
        { type: "SPF Level", values: ["SPF 30", "SPF 40", "SPF 50", "SPF 50+"] },
        { type: "Formula Type", values: ["Spray", "Lotion", "Stick", "Gel"] },
        { type: "Properties", values: ["Water-Resistant", "Reef-Safe", "Non-Greasy", "Quick-Absorbing"] }
      ]
    }
  }
};

// Helper function to get taxonomy features for a trend
export const getTaxonomyFeatures = (world: string, categories: string[], limit: number = 4): TaxonomyFeature[] => {
  const features: TaxonomyFeature[] = [];
  const worldData = productTaxonomy[world];
  
  if (!worldData) return [];
  
  // Get features from the first matching category
  for (const category of categories) {
    const categoryData = worldData[category];
    if (categoryData && categoryData.default) {
      features.push(...categoryData.default);
      break;
    }
  }
  
  // If no category matched, try to get features from the first available category in the world
  if (features.length === 0) {
    const firstCategory = Object.keys(worldData)[0];
    if (firstCategory && worldData[firstCategory]?.default) {
      features.push(...worldData[firstCategory].default);
    }
  }
  
  return features.slice(0, limit);
};
