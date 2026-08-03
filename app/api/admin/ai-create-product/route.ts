import { GoogleGenAI, Type } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const prompt = body?.prompt;

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json({ error: "Prompt message is required." }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "GEMINI_API_KEY is not configured on the server." }, { status: 500 });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const systemInstruction = `You are an expert AI Ecommerce Manager and Technical SEO Copywriter for "CodeMarket" (WebPanel), a marketplace for digital scripts, SaaS templates, plugins, and developer tools.

Your task is to take the admin's request (e.g. "Create a product named AI Content Generator for $39 in php-scripts category") and generate a complete, high quality, production-ready product listing draft with full SEO settings.

Allowed categories MUST be one of:
- 'php-scripts'
- 'wordpress-plugins'
- 'wordpress-themes'
- 'prestashop-modules'
- 'prestashop-themes'
- 'website-templates'
- 'developer-tools'
- 'maintenance-plans'

Format prices strictly as numbers. Generate engaging titles, detailed descriptions, technical features, system requirements, and comprehensive SEO meta attributes (meta title, meta description, and target focus keywords).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Generate a digital product draft with full SEO configuration for this prompt:\n"${prompt}"`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "Product name/title" },
            slug: { type: Type.STRING, description: "URL-friendly slug (e.g. ai-content-generator-pro)" },
            category: { type: Type.STRING, description: "One of the allowed categories" },
            categoryName: { type: Type.STRING, description: "Uppercase category label" },
            tagline: { type: Type.STRING, description: "Catchy 1-line headline" },
            price: { type: Type.NUMBER, description: "Base USD price" },
            originalPrice: { type: Type.NUMBER, description: "Discount anchor price" },
            shortDescription: { type: Type.STRING, description: "Concise summary" },
            description: { type: Type.STRING, description: "Detailed multi-paragraph description" },
            fullOverview: { type: Type.STRING, description: "Technical architecture overview" },
            features: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "4-6 key features"
            },
            includedFiles: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Included files"
            },
            requirements: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Server requirements"
            },
            tags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "5-8 search tags"
            },
            metaTitle: { type: Type.STRING, description: "SEO Title Tag (max 60 chars)" },
            metaDescription: { type: Type.STRING, description: "SEO Meta Description (max 155 chars)" },
            focusKeywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3-5 primary target SEO keywords"
            },
            imageKeywords: { type: Type.STRING, description: "1-2 English words to generate stock thumbnail seed (e.g. 'analytics', 'bot', 'cloud')" }
          },
          required: [
            "name",
            "slug",
            "category",
            "categoryName",
            "tagline",
            "price",
            "shortDescription",
            "description",
            "fullOverview",
            "features",
            "includedFiles",
            "requirements",
            "tags",
            "metaTitle",
            "metaDescription",
            "focusKeywords",
            "imageKeywords"
          ]
        }
      }
    });

    const text = response.text;
    if (!text) {
      return NextResponse.json({ error: "No text returned from Gemini API." }, { status: 500 });
    }

    const data = JSON.parse(text);

    const imgSeed = data.imageKeywords ? data.imageKeywords.replace(/[^a-z0-9]/gi, '') : 'digital-script';
    const slugClean = (data.slug || data.name).toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const createdProduct = {
      id: 'prod-ai-' + Date.now(),
      slug: slugClean,
      name: data.name,
      category: data.category || 'php-scripts',
      categoryName: data.categoryName || (data.category ? data.category.replace('-', ' ').toUpperCase() : 'PHP SCRIPTS'),
      tagline: data.tagline,
      description: data.shortDescription || data.description,
      fullOverview: data.fullOverview || data.description,
      features: data.features || ['High Performance Code', 'REST API Support', '100% Unencrypted Source Code'],
      includedFiles: data.includedFiles || ['PHP Source Files', 'SQL Database Schema', 'Documentation PDF'],
      requirements: data.requirements || ['PHP 8.2+', 'MySQL 5.7+'],
      compatibility: { php: 'PHP 8.1 - 8.3' },
      price: Number(data.price) || 29,
      originalPrice: data.originalPrice ? Number(data.originalPrice) : Math.round((Number(data.price) || 29) * 1.3),
      rating: 5.0,
      reviewCount: 0,
      salesCount: 0,
      lastUpdated: new Date().toISOString().substring(0, 10),
      currentVersion: '1.0.0',
      thumbnail: `https://picsum.photos/seed/${imgSeed}/800/500`,
      gallery: [`https://picsum.photos/seed/${imgSeed}-1/1200/800`],
      demoUrl: `https://demo.codemarket.io/${slugClean}`,
      tags: data.tags || ['digital', 'script'],
      isNewRelease: true,
      status: 'draft',
      metaTitle: data.metaTitle,
      metaDescription: data.metaDescription,
      focusKeywords: data.focusKeywords,
      licenseOptions: [
        { id: 'single', name: 'Single License', priceMultiplier: 1, basePrice: 0, allowedActivations: 1, supportMonths: 6, updateMonths: -1, commercialUse: true, resaleRights: false, description: '1 domain' },
        { id: 'extended', name: 'Extended License', priceMultiplier: 4.5, basePrice: 0, allowedActivations: 10, supportMonths: 12, updateMonths: -1, commercialUse: true, resaleRights: true, description: '10 domains' }
      ],
      versions: [
        { version: '1.0.0', releaseDate: new Date().toISOString().substring(0, 10), changelog: ['Initial AI Draft Creation'], fileSize: '16.5 MB', downloadFilename: `${slugClean}-v1.0.0.zip` }
      ],
      reviews: []
    };

    return NextResponse.json({ success: true, product: createdProduct });
  } catch (err: any) {
    console.error("AI Creation Error:", err);
    return NextResponse.json({ error: err.message || "Failed to process request." }, { status: 500 });
  }
}
