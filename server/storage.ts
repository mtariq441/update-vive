import { type User, type InsertUser, type Category, type InsertCategory, type Product, type InsertProduct, type Resource, type InsertResource, type RetailSolution, type InsertRetailSolution } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductsByCategory(categoryId: string): Promise<Product[]>;
  getBestSellers(): Promise<Product[]>;
  getNewProducts(): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  getResources(): Promise<Resource[]>;
  getResource(id: string): Promise<Resource | undefined>;
  createResource(resource: InsertResource): Promise<Resource>;
  
  getRetailSolutions(): Promise<RetailSolution[]>;
  getRetailSolution(id: string): Promise<RetailSolution | undefined>;
  createRetailSolution(solution: InsertRetailSolution): Promise<RetailSolution>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private categories: Map<string, Category>;
  private products: Map<string, Product>;
  private resources: Map<string, Resource>;
  private retailSolutions: Map<string, RetailSolution>;

  constructor() {
    this.users = new Map();
    this.categories = new Map();
    this.products = new Map();
    this.resources = new Map();
    this.retailSolutions = new Map();
    
    // Initialize with sample data
    this.initializeData();
  }

  private async initializeData() {
    // Categories
    const categories = [
      { name: "Mobility", description: "Wheelchairs, walkers, scooters", icon: "fas fa-wheelchair", slug: "mobility" },
      { name: "Daily Living", description: "Aids for independence", icon: "fas fa-utensils", slug: "daily-living" },
      { name: "Bathroom Safety", description: "Grab bars, shower seats", icon: "fas fa-bath", slug: "bathroom-safety" },
      { name: "Orthopedics", description: "Braces, supports, therapy", icon: "fas fa-bone", slug: "orthopedics" },
      { name: "Respiratory", description: "CPAP, oxygen, nebulizers", icon: "fas fa-lungs", slug: "respiratory" },
      { name: "Wellness", description: "Monitoring, fitness, health", icon: "fas fa-heart", slug: "wellness" },
    ];
    
    for (const cat of categories) {
      await this.createCategory(cat);
    }
    
    // Products
    const mobilityCategory = Array.from(this.categories.values()).find(c => c.slug === "mobility");
    const respiratoryCategory = Array.from(this.categories.values()).find(c => c.slug === "respiratory");
    const wellnessCategory = Array.from(this.categories.values()).find(c => c.slug === "wellness");
    
    const products = [
      {
        name: "Comfort Pro Wheelchair",
        description: "Lightweight, durable, ergonomic design",
        price: "299.99",
        imageUrl: "luxury_wheelchair_premium",
        categoryId: mobilityCategory?.id,
        isBestSeller: true,
        inStock: true,
        stockQuantity: 25,
      },
      {
        name: "Adjustable Hospital Bed",
        description: "Electric controls, safety rails included",
        price: "1299.99",
        imageUrl: "premium_hospital_bed",
        categoryId: mobilityCategory?.id,
        isBestSeller: true,
        inStock: true,
        stockQuantity: 8,
      },
      {
        name: "Digital BP Monitor",
        description: "Accurate readings, memory storage",
        price: "79.99",
        imageUrl: "premium_blood_pressure_monitor",
        categoryId: wellnessCategory?.id,
        isBestSeller: true,
        inStock: true,
        stockQuantity: 50,
      },
      {
        name: "Deluxe Walker",
        description: "Adjustable height, padded grips",
        price: "149.99",
        imageUrl: "premium_mobility_walker",
        categoryId: mobilityCategory?.id,
        isBestSeller: true,
        inStock: true,
        stockQuantity: 35,
      },
      {
        name: "Smart Health Monitoring System",
        description: "Advanced IoT-enabled monitoring with real-time data tracking and automated alerts for healthcare providers",
        price: "2499.99",
        imageUrl: "smart_health_monitoring_system",
        categoryId: wellnessCategory?.id,
        isNew: true,
        isFeatured: true,
        inStock: true,
        stockQuantity: 5,
      },
      {
        name: "Therapy Pro Kit",
        description: "Complete rehabilitation equipment set",
        price: "399.99",
        imageUrl: "premium_therapy_equipment_kit",
        categoryId: mobilityCategory?.id,
        isNew: true,
        inStock: true,
        stockQuantity: 12,
      },
      {
        name: "Portable O2 Concentrator",
        description: "Compact oxygen therapy solution",
        price: "1899.99",
        imageUrl: "premium_oxygen_concentrator",
        categoryId: respiratoryCategory?.id,
        isNew: true,
        inStock: true,
        stockQuantity: 7,
      },
    ];
    
    for (const prod of products) {
      await this.createProduct(prod);
    }
    
    // Resources
    const resources = [
      {
        title: "Product Guides",
        description: "Comprehensive catalogs and specification sheets",
        type: "guide",
        icon: "fas fa-book-open",
        downloadUrl: "/downloads/product-guides.pdf",
      },
      {
        title: "Training Materials",
        description: "Staff education and certification programs",
        type: "training",
        icon: "fas fa-graduation-cap",
        downloadUrl: "/downloads/training-materials.pdf",
      },
      {
        title: "Marketing Assets",
        description: "Promotional materials and brand resources",
        type: "marketing",
        icon: "fas fa-bullhorn",
        downloadUrl: "/downloads/marketing-assets.zip",
      },
      {
        title: "Compliance Info",
        description: "Regulatory updates and documentation",
        type: "compliance",
        icon: "fas fa-shield-alt",
        downloadUrl: "/downloads/compliance-info.pdf",
      },
    ];
    
    for (const res of resources) {
      await this.createResource(res);
    }
    
    // Retail Solutions
    const solutions = [
      {
        title: "Store Design",
        description: "Professional layout planning and optimization for your DME showroom",
        icon: "fas fa-store",
        ctaText: "Learn More",
      },
      {
        title: "Marketing Support",
        description: "Promotional campaigns and co-marketing opportunities",
        icon: "fas fa-chart-line",
        ctaText: "Get Support",
      },
      {
        title: "Custom Packaging",
        description: "White-label and branded packaging solutions for your business",
        icon: "fas fa-box",
        ctaText: "Explore Options",
      },
    ];
    
    for (const sol of solutions) {
      await this.createRetailSolution(sol);
    }
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategory(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = { 
      ...insertCategory, 
      id,
      description: insertCategory.description ?? null
    };
    this.categories.set(id, category);
    return category;
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(categoryId: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.categoryId === categoryId);
  }

  async getBestSellers(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.isBestSeller);
  }

  async getNewProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.isNew);
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.isFeatured);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { 
      ...insertProduct, 
      id,
      description: insertProduct.description ?? null,
      imageUrl: insertProduct.imageUrl ?? null,
      categoryId: insertProduct.categoryId ?? null,
      isNew: insertProduct.isNew ?? null,
      isBestSeller: insertProduct.isBestSeller ?? null,
      isFeatured: insertProduct.isFeatured ?? null,
      inStock: insertProduct.inStock ?? null,
      stockQuantity: insertProduct.stockQuantity ?? null
    };
    this.products.set(id, product);
    return product;
  }

  async getResources(): Promise<Resource[]> {
    return Array.from(this.resources.values());
  }

  async getResource(id: string): Promise<Resource | undefined> {
    return this.resources.get(id);
  }

  async createResource(insertResource: InsertResource): Promise<Resource> {
    const id = randomUUID();
    const resource: Resource = { 
      ...insertResource, 
      id,
      description: insertResource.description ?? null,
      downloadUrl: insertResource.downloadUrl ?? null
    };
    this.resources.set(id, resource);
    return resource;
  }

  async getRetailSolutions(): Promise<RetailSolution[]> {
    return Array.from(this.retailSolutions.values());
  }

  async getRetailSolution(id: string): Promise<RetailSolution | undefined> {
    return this.retailSolutions.get(id);
  }

  async createRetailSolution(insertSolution: InsertRetailSolution): Promise<RetailSolution> {
    const id = randomUUID();
    const solution: RetailSolution = { 
      ...insertSolution, 
      id,
      description: insertSolution.description ?? null
    };
    this.retailSolutions.set(id, solution);
    return solution;
  }
}

export const storage = new MemStorage();
