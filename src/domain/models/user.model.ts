export class UserModel {
  id: string;
  name: string;
  username: string;
  role: string;
  avatar?: string;
  address?: unknown;
  phone?: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<UserModel>) {
    Object.assign(this, partial);
  }

  static fromEntity(user: any): UserModel {
    return new UserModel({
      id: user.id,
      name: user.name,
      username: user.username,
      role: user.role,
      avatar: user.avatar,
      address: user.address,
      phone: user.phone,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  }

  static fromEntities(users: any[]): UserModel[] {
    return users.map((user) => this.fromEntity(user));
  }
}
