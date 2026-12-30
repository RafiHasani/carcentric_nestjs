export class BrandModel {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
  isActive: boolean;
  createdAt: Date;

  constructor(partial: Partial<BrandModel>) {
    Object.assign(this, partial);
  }

  static fromEntity(brand: any): BrandModel {
    return new BrandModel({
      id: brand.id,
      name: brand.name,
      slug: brand.slug,
      logoUrl: brand.logoUrl,
      isActive: brand.isActive,
      createdAt: brand.createdAt,
    });
  }

  static fromEntities(brands: any[]): BrandModel[] {
    return brands.map((brand) => BrandModel.fromEntity(brand));
  }
}
